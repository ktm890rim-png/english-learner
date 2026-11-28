"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const scope = "https://example.test/english/";
function workerRuntime() {
  const data = new Map();
  const handlers = {};
  let skipped = false;
  let claimed = false;
  let requests = 0;
  const canonical = (request) => typeof request === "string" ? request : request.url;
  const open = async (name) => {
    if (!data.has(name)) data.set(name, new Map());
    const entries = data.get(name);
    return {
      async match(request) { return entries.get(canonical(request))?.clone(); },
      async keys() { return [...entries.keys()].map((url) => ({url})); },
      async put(request, response) { entries.set(canonical(request), response.clone()); },
      async addAll(files) {
        const pending = files.map((file) => [new URL(file, scope).href, new Response(fs.readFileSync(path.join(root, file === "./" ? "index.html" : file)))]);
        for (const [url, response] of pending) entries.set(url, response);
      }
    };
  };
  const caches = { open, keys: async () => [...data.keys()], delete: async (name) => data.delete(name) };
  const context = vm.createContext({
    URL, Response, caches,
    fetch: async () => { requests++; throw new Error("Offline"); },
    self: { registration: {scope}, location: {origin:"https://example.test"}, skipWaiting: async () => { skipped = true; }, clients: {claim: async () => {claimed=true;}}, addEventListener: (name, callback) => {handlers[name] = callback;} }
  });
  vm.runInContext(fs.readFileSync(path.join(root,"sw.js"),"utf8"), context);
  async function lifecycle(name) {
    let pending;
    handlers[name]({waitUntil(value) {pending=value;}});
    await pending;
  }
  async function request(file, mode = "cors", method = "GET") {
    let response;
    handlers.fetch({request: {url:new URL(file,scope).href,method,mode}, respondWith(pending) {response=pending;}});
    return response;
  }
  return { data, open, context, lifecycle, request, get skipped() {return skipped;}, get claimed() {return claimed;}, get requests() {return requests;} };
}
async function main() {
  const r = workerRuntime();
  await r.lifecycle("install");
  assert.equal(r.skipped,true);
  const files = vm.runInContext("APP_FILES",r.context);
  for (const file of files) {
    const response = await r.request(file);
    assert.equal(response.status,200,file);
    assert.ok((await response.arrayBuffer()).byteLength>0,file);
  }
  assert.equal(r.requests,0,"cached content should require no network");
  assert.equal((await r.request("index.html?reload=1","navigate")).status,200);
  assert.equal((await r.request("missing-page","navigate")).status,200);
  assert.equal(await r.request("../sibling/app.js"),undefined);
  assert.equal(await r.request("https://other.test/app.js"),undefined);
  assert.equal(await r.request("app.js","cors","POST"),undefined);
  console.log(`PASS install and ${files.length} offline asset fetches, query variants, navigation fallback and request scoping`);
  const own = await r.open("english-learner-v1.2");
  await own.put(scope+"index.html", new Response("old page"));
  const sibling = await r.open("english-learner-sibling-v9");
  await sibling.put("https://example.test/sibling/index.html",new Response("sibling"));
  const shared = await r.open("english-learner-v1.1");
  await shared.put("https://example.test/sibling/index.html",new Response("older sibling"));
  await r.lifecycle("activate");
  assert.equal(r.claimed,true);
  assert.equal(r.data.has("english-learner-v1.2"),false);
  assert.equal(r.data.has("english-learner-sibling-v9"),true);
  assert.equal(r.data.has("english-learner-v1.1"),true,"a legacy cache containing sibling assets must not be deleted");
  assert.equal(r.data.has("english-learner-v2"),true);
  console.log("PASS activation removes only owned legacy caches and retains sibling deployments");
  r.data.get("english-learner-v2").delete(scope+"content/phrases.js");
  assert.equal((await r.request("content/phrases.js")).status,503);
  console.log("PASS a missing offline asset returns an explicit 503 response");
}
main().catch((error)=> {console.error(error);process.exitCode=1;});
