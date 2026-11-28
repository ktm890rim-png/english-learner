#!/usr/bin/env node
"use strict";

// Small DOM simulator for the existing app: no dependencies and no app edits.
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");

const sourceFiles = ["index.html", "style.css", "app.js", "data.js", "sw.js", "manifest.webmanifest"];
const sourceHashes = Object.fromEntries(sourceFiles.map((name) => [
  name,
  crypto.createHash("sha256").update(fs.readFileSync(path.join(root, name))).digest("hex")
]));

function parseAttributes(source) {
  const attrs = {};
  const re = /([:\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  let match;
  while ((match = re.exec(source))) attrs[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? "";
  return attrs;
}

class FakeElement {
  constructor(tagName = "div", attrs = {}, ownerDocument) {
    this.tagName = tagName.toUpperCase();
    this.ownerDocument = ownerDocument;
    this.attributes = { ...attrs };
    this.id = attrs.id || "";
    this.className = attrs.class || "";
    this.hidden = Object.hasOwn(attrs, "hidden");
    this.disabled = Object.hasOwn(attrs, "disabled");
    this.value = attrs.value || "";
    this.checked = Object.hasOwn(attrs, "checked");
    this.hash = attrs.href?.startsWith("#") ? attrs.href : "";
    this.style = {};
    this.textContent = "";
    this.innerHTML = "";
    this.dataset = {};
    this.listeners = new Map();
    this.tabIndex = attrs.tabindex === undefined ? (this.tagName === "BUTTON" ? 0 : -1) : Number(attrs.tabindex);
    for (const [key, value] of Object.entries(attrs)) {
      if (key.startsWith("data-")) {
        this.dataset[key.slice(5).replace(/-([a-z])/g, (_, char) => char.toUpperCase())] = value;
      }
    }
    this.classList = {
      toggle: (name, force) => {
        const names = new Set(this.className.split(/\s+/).filter(Boolean));
        const shouldHave = force === undefined ? !names.has(name) : Boolean(force);
        if (shouldHave) names.add(name); else names.delete(name);
        this.className = [...names].join(" ");
        return shouldHave;
      },
      contains: (name) => this.className.split(/\s+/).includes(name)
    };
  }

  get textContent() { return this._textContent; }
  set textContent(value) { this._textContent = value == null ? "" : String(value); }
  get innerHTML() { return this._innerHTML; }
  set innerHTML(value) { this._innerHTML = value == null ? "" : String(value); }

  addEventListener(type, listener) {
    const listeners = this.listeners.get(type) || [];
    listeners.push(listener);
    this.listeners.set(type, listeners);
  }

  setAttribute(name, value) { this.attributes[name.toLowerCase()] = String(value); }
  getAttribute(name) { return this.attributes[name.toLowerCase()] ?? null; }
  removeAttribute(name) { delete this.attributes[name.toLowerCase()]; }
  replaceChildren() { this.innerHTML = ""; this.textContent = ""; }
  focus() { this.ownerDocument.activeElement = this; }
  closest(selector) {
    if (selector === "button") return this.tagName === "BUTTON" ? this : null;
    if (selector === "[data-tap-speak]") return this.dataset.tapSpeak ? this : null;
    return null;
  }
  select() { this.selected = true; }
  querySelectorAll(selector) {
    if (selector !== "button") return [];
    return [...this.innerHTML.matchAll(/<button\b([^>]*)>/g)].map((match) => new FakeElement("button", parseAttributes(match[1]), this.ownerDocument));
  }

  dispatch(type, event = {}) {
    const shaped = {
      target: this,
      preventDefault() { this.defaultPrevented = true; },
      ...event
    };
    for (const listener of this.listeners.get(type) || []) listener(shaped);
    return shaped;
  }

  click() {
    this.dispatch("click");
    const event = { target: this };
    for (const listener of this.ownerDocument.listeners.get("click") || []) listener(event);
  }
}

function createDocument(html) {
  const elements = [];
  const byId = new Map();
  const doc = {
    title: "",
    hidden: false,
    activeElement: null,
    listeners: new Map(),
    addEventListener(type, listener) {
      const listeners = this.listeners.get(type) || [];
      listeners.push(listener);
      this.listeners.set(type, listeners);
    },
    getElementById(id) { return byId.get(id) || null; },
    querySelector(selector) {
      if (selector.startsWith(".")) return elements.find((item) => item.classList.contains(selector.slice(1))) || null;
      return null;
    },
    querySelectorAll(selector) {
      if (selector === ".view" || selector === ".nav-item") {
        const className = selector.slice(1);
        return elements.filter((item) => item.classList.contains(className));
      }
      if (selector === "[data-mode]") return elements.filter((item) => item.dataset.mode !== undefined);
      return [];
    }
  };
  const tagPattern = /<([a-z][\w:-]*)\b([^>]*)>/gi;
  let match;
  while ((match = tagPattern.exec(html))) {
    const attrs = parseAttributes(match[2]);
    const element = new FakeElement(match[1], attrs, doc);
    elements.push(element);
    if (element.id) byId.set(element.id, element);
  }
  return { doc, elements, byId };
}

function createRuntime(storage = new Map()) {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const { doc, elements, byId } = createDocument(html);
  byId.get("word-status").value = "all";
  byId.get("practice-scope").value = "learned";
  byId.get("dialogue-select").value = "all";
  const windowListeners = new Map();
  const spoken = [];
  const selectedVoice = { name: "Simulated iOS English", lang: "en-US", localService: false };
  const synthListeners = new Map();
  const speechSynthesis = {
    cancelled: 0,
    getVoices: () => [selectedVoice],
    cancel() { this.cancelled += 1; },
    speak(utterance) { spoken.push(utterance); },
    addEventListener(type, listener) { synthListeners.set(type, listener); },
    removeEventListener(type) { synthListeners.delete(type); }
  };
  class FakeUtterance {
    constructor(text) { this.text = text; }
  }
  const window = {
    speechSynthesis,
    SpeechSynthesisUtterance: FakeUtterance,
    isSecureContext: false,
    scrollTo() {},
    addEventListener(type, listener) {
      const listeners = windowListeners.get(type) || [];
      listeners.push(listener);
      windowListeners.set(type, listeners);
    }
  };
  const context = vm.createContext({
    document: doc,
    window,
    navigator: { onLine: true },
    location: { hash: "#practice", protocol: "file:" },
    localStorage: {
      getItem(key) { return storage.has(key) ? storage.get(key) : null; },
      setItem(key, value) { storage.set(key, String(value)); }
    },
    SpeechSynthesisUtterance: FakeUtterance,
    Intl,
    Date,
    Math: Object.assign(Object.create(Math), { random: () => 0 }),
    setTimeout: () => 1,
    clearTimeout: () => {}
  });
  for (const match of html.matchAll(/<script src="\.\/([^"]+)" defer><\/script>/g)) {
    const file = match[1];
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  }
  return { context, doc, elements, byId, storage, spoken, selectedVoice, windowListeners, speechSynthesis };
}


const runtime = createRuntime();
const { context, byId, speechSynthesis, spoken } = runtime;
const evaluate = (source) => vm.runInContext(source, context);
const tests = [];
function test(name, fn) {
  try { fn(); console.log("PASS", name); }
  catch (error) { console.error("FAIL", name, error.message); process.exitCode = 1; }
  tests.push(name);
}
test("all extra records keep their IDs, groups and lookup entries", () => {
  assert.ok(evaluate("WORDS.length") > 580, "extra words must be loaded");
  assert.ok(evaluate("SENTENCES.length") > 500, "extra sentences must be loaded");
  for (const name of evaluate("Object.keys(CONTENT_SOURCES)")) {
    assert.equal(evaluate(`CONTENT_SOURCES.${name}.every(x => ${name.startsWith("EXTRA_WORDS") ? "wordMap" : "sentenceMap"}.has(x.id))`), true, name);
  }
  assert.equal(evaluate("new Set(WORDS.map(x => x.id)).size === WORDS.length"), true);
  assert.equal(evaluate("new Set(SENTENCES.map(x => x.id)).size === SENTENCES.length"), true);
  assert.equal(evaluate("wordMap.has('w001') && sentenceMap.has('s01')"), true);
});
test("grammar, model dialogues, minimal pairs and extra groups are rendered", () => {
  assert.ok(byId.get("grammar-list")?.innerHTML.includes("am、is、are"));
  assert.ok(byId.get("grammar-list").innerHTML.includes("小数与分数"));
  assert.ok(byId.get("dialogue-list")?.innerHTML.includes("在机场办理值机并通过安检"));
  assert.ok(byId.get("dialogue-list").innerHTML.includes("街上：问路去火车站"));
  assert.ok(byId.get("minimal-pair-list")?.innerHTML.includes("ship"));
  assert.ok(byId.get("sentence-list").innerHTML.includes("自我介绍模板"));
  assert.ok(byId.get("sentence-list").innerHTML.includes("常用短语"));
});
test("new routes are selectable and get Chinese page titles", () => {
  evaluate('location.hash = "#grammar"; goToView(false)');
  assert.equal(byId.get("grammar").hidden, false);
  assert.match(runtime.doc.title, /语法/);
  evaluate('location.hash = "#dialogues"; goToView(false)');
  assert.equal(byId.get("dialogues").hidden, false);
  assert.match(runtime.doc.title, /对话/);
});
test("grammar accepts English without Chinese annotations, punctuation or case", () => {
  for (const [input, answer] of [[" i AM li ming ", "I am Li Ming.（我叫李明。）"], ["She didn’t call me!", "She did not call me. / She didn't call me."], ["Ｉ ａｍ ｒｅａｄｙ", "I am ready."], ["are", "are"]]) {
    assert.equal(evaluate(`matchesLessonAnswer(${JSON.stringify(input)}, ${JSON.stringify(answer)})`), true);
  }
  assert.equal(evaluate('matchesLessonAnswer("", "am")'), false);
  assert.equal(evaluate('matchesLessonAnswer("is", "am")'), false);
});
test("cold-start speech reaches native speak synchronously even with empty voices", () => {
  speechSynthesis.getVoices = () => [];
  const count = spoken.length;
  evaluate('speak("Hello")');
  assert.equal(spoken.length, count + 1);
  assert.equal(spoken.at(-1).lang, "en-US");
  speechSynthesis.getVoices = () => [runtime.selectedVoice];
  evaluate('speak("Good morning")');
  assert.equal(spoken.at(-1).voice, runtime.selectedVoice);
  speechSynthesis.getVoices = () => { throw new Error("voice setup failed"); };
  assert.equal(evaluate('speak("Hello")'), false);
  speechSynthesis.getVoices = () => [runtime.selectedVoice];
});
test("beginner practice stays bounded; studied words and full library are explicit choices", () => {
  evaluate('learned.clear(); mode = "spelling"; newExercise()');
  assert.equal(evaluate('practicePool().length'), 5);
  evaluate('learned.add("w001"); newExercise()');
  assert.equal(evaluate('exercise.id'), "w001");
  byId.get("practice-scope").value = "all";
  assert.equal(evaluate('practicePool().length === WORDS.length'), true);
});
test("worker precaches every content script, loader and HTML dependency", () => {
  const handlers = {};
  const sandbox = vm.createContext({ URL, Response, self: { registration: { scope: "https://example.test/english/" }, location: { origin: "https://example.test" }, addEventListener: (name, fn) => handlers[name] = fn } });
  vm.runInContext(fs.readFileSync(path.join(root, "sw.js"), "utf8"), sandbox);
  const files = vm.runInContext("APP_FILES", sandbox);
  for (const f of fs.readdirSync(path.join(root, "content")).filter(f => f.endsWith(".js"))) assert.ok(files.includes("./content/" + f), f);
  for (const match of fs.readFileSync(path.join(root, "index.html"), "utf8").matchAll(/<script src="([^"]+)"/g)) assert.ok(files.includes(match[1]), match[1]);
  assert.equal(vm.runInContext("CACHE_NAME", sandbox), "english-learner-v2");
  for (const f of files) assert.ok(fs.existsSync(path.join(root, f)), f);
});

test("fill-in checking accepts a missing phrase and the completed sentence", () => {
  for (const [input, question, answer] of [
    ["I am ready.", "填空：I ___ ready.（我准备好了。）", "am"],
    ["am going to", "选择：I have a plan. I ___ stay here.", "I am going to stay here."],
    ["will ask", "用 will 补全：I ___ (ask) the driver.", "I will ask the driver."],
    ["She does not like tea", "填空：She ___ like tea.", "does not"]
  ]) assert.equal(evaluate(`matchesPracticeAnswer(${JSON.stringify(input)}, ${JSON.stringify({q:question, answer})})`), true, input);
  assert.equal(evaluate('matchesPracticeAnswer("are", {q:"填空：I ___ ready.",answer:"am"})'), false);
});
test("grammar submit gives empty, wrong and correct feedback without changing practice totals", () => {
  const input = { value: "", focus() {}, setAttribute(name, value) { this[name] = value; } };
  const feedback = { textContent: "", className: "" };
  const form = { dataset: { lesson: "4", question: "0" }, querySelector: (selector) => selector === "input" ? input : feedback };
  const event = { target: { closest: () => form }, preventDefault() {} };
  const before = evaluate('scores.spelling.attempts + scores.dictation.attempts');
  context.lessonEvent = event;
  evaluate('checkLessonPractice(lessonEvent)');
  assert.match(feedback.textContent, /先输入/);
  input.value = "are";
  evaluate('checkLessonPractice(lessonEvent)');
  assert.equal(feedback.className, "feedback incorrect");
  input.value = "AM";
  evaluate('checkLessonPractice(lessonEvent)');
  assert.equal(feedback.className, "feedback correct");
  assert.equal(evaluate('scores.spelling.attempts + scores.dictation.attempts'), before);
});
test("dialogue selection and delegated per-line playback use the selected line", () => {
  byId.get("dialogue-select").value = "20";
  byId.get("dialogue-select").dispatch("change");
  const html = byId.get("dialogue-list").innerHTML;
  assert.equal((html.match(/data-speak-text=/g) || []).length, 16);
  assert.ok(!html.includes("医院：寻求帮助"));
  const button = new FakeElement("button", {"data-speak-text":"Hello. I want to check in."}, runtime.doc);
  button.click();
  assert.equal(spoken.at(-1).text, "Hello. I want to check in.");
});
test("old learned IDs survive reload and help/retry remains unscored", () => {
  const saved = new Map([["english-learner-learned-v1", JSON.stringify(["w001", "w240"])]]);
  const r = createRuntime(saved);
  assert.equal(vm.runInContext('learned.has("w001") && learned.has("w240")', r.context), true);
  r.byId.get("learn-answer").click();
  assert.equal(r.byId.get("answer-reveal").hidden, false);
  assert.equal(r.byId.get("score-answered").textContent, "0");
  const id = vm.runInContext('exercise.id', r.context);
  r.byId.get("retry-answer").click();
  assert.equal(r.byId.get("answer-input").disabled, false);
  assert.equal(r.byId.get("answer-reveal").hidden, true);
  assert.equal(vm.runInContext('exercise.id', r.context), id);
});

test("sentence support labels specialist phrases and introduces communication repair early", () => {
  assert.equal(evaluate('sentenceMap.get("s34").group'), "健康安全（选学）");
  assert.match(evaluate('sentenceMap.get("s20").note || ""'), /进阶/);
  assert.equal(evaluate('SENTENCES.filter(x=>x.group==="购物")[0].id'), "s26");
  assert.equal(evaluate('SENTENCES.filter(x=>x.group==="礼貌与沟通").length'), 4);
});

test("filters, English tap playback, pronunciation pairs and intro inputs remain usable", () => {
  const r=createRuntime();
  const clickData=(attrs,tag="button")=>new FakeElement(tag,attrs,r.doc).click();
  clickData({"data-word-group":"旅行"});
  assert.ok(r.byId.get("word-list").innerHTML.includes("airport"));
  assert.ok(!r.byId.get("word-list").innerHTML.includes('data-learn="w001"'));
  clickData({"data-tap-speak":"x1001","data-tap-type":"word"},"h3");
  assert.equal(r.spoken.at(-1).text,"airport");
  clickData({"data-tap-speak":"x1001","data-tap-type":"example"},"p");
  assert.equal(r.spoken.at(-1).text,"The airport is big.");
  clickData({"data-sentence-group":"自我介绍模板"});
  assert.ok(r.byId.get("sentence-list").innerHTML.includes('id="intro-1-slot-0"'));
  const slot=new FakeElement("input",{id:"intro-1-slot-0"},r.doc);
  r.byId.set(slot.id,slot);
  const before=r.spoken.length;
  clickData({"data-intro-speak":"intro-1"});
  assert.equal(r.spoken.length,before);
  slot.value="Li Ming";
  clickData({"data-intro-speak":"intro-1"});
  assert.equal(r.spoken.at(-1).text,"My name is Li Ming.");
  clickData({"data-speak-text":"ship"});
  assert.equal(r.spoken.at(-1).text,"ship");
  clickData({"data-grammar-group":"数字与生活"});
  assert.ok(r.byId.get("grammar-list").innerHTML.includes("小数与分数"));
  assert.ok(!r.byId.get("grammar-list").innerHTML.includes("人称代词：谁在做事"));
});
test("backup merges valid v1 progress and rejects malformed input", () => {
  const r=createRuntime(new Map([["english-learner-learned-v1",JSON.stringify(["w001"])]]));
  r.byId.get("export-progress").click();
  assert.deepEqual(JSON.parse(r.byId.get("progress-backup").value).learned,["w001"]);
  r.byId.get("progress-backup").value=JSON.stringify({learned:["w002","missing"],practice:{spelling:{attempts:2,correct:99},shadowing:3,daily:{"2026-11-29":4}}});
  r.byId.get("import-progress").click();
  assert.deepEqual(JSON.parse(r.storage.get("english-learner-learned-v1")),["w001","w002"]);
  assert.equal(JSON.parse(r.storage.get("english-learner-practice-v1")).spelling.correct,2);
  const before=r.storage.get("english-learner-practice-v1");
  r.byId.get("progress-backup").value="broken";
  r.byId.get("import-progress").click();
  assert.equal(r.storage.get("english-learner-practice-v1"),before);
});
console.log(`${tests.length} integration checks executed`);

(async () => {
  const r = createRuntime();
  let onstatechange;
  const worker = { state: "installing", addEventListener: (_, fn) => {onstatechange=fn;}, removeEventListener() {} };
  const registration = { installing:worker, active:{state:"activated"}, addEventListener() {} };
  r.context.window.isSecureContext=true;
  r.context.location.protocol="https:";
  r.context.navigator.serviceWorker={register:async()=>registration,ready:Promise.resolve(registration)};
  const pending=vm.runInContext('registerOffline()',r.context);
  for (let i=0;i<5;i++) await Promise.resolve();
  assert.equal(vm.runInContext('offlineReady',r.context),false,"an old active worker must not certify the installing v2 cache");
  worker.state="activated";
  onstatechange();
  await pending;
  assert.equal(vm.runInContext('offlineReady',r.context),true);
  console.log("PASS offline readiness waits for the current installation to activate");
  const shared=new Map();
  const a=createRuntime(shared), b=createRuntime(shared);
  let tail=Promise.resolve();
  const locks={request(_name,update){const result=tail.then(update);tail=result.catch(()=>{});return result;}};
  a.context.navigator.locks=locks;
  b.context.navigator.locks=locks;
  await Promise.all([vm.runInContext('recordPractice(true)',a.context),vm.runInContext('recordPractice(true)',b.context)]);
  assert.deepEqual(JSON.parse(shared.get("english-learner-practice-v1")).spelling,{attempts:2,correct:2});
  new FakeElement("button",{"data-learn":"w001"},a.doc).click();
  new FakeElement("button",{"data-learn":"w002"},b.doc).click();
  await tail;
  assert.deepEqual(JSON.parse(shared.get("english-learner-learned-v1")),["w001","w002"]);
  console.log("PASS concurrent tabs serialize v1 learned marks and practice scores with Web Locks");
})().catch(error=>{console.error("FAIL",error);process.exitCode=1;});
