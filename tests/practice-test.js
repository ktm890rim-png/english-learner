#!/usr/bin/env node
"use strict";

// Small DOM simulator for the existing app: no dependencies and no app edits.
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const reportPath = "/tmp/english-learner-q08-practice-test.md";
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

async function main() {
const runtime = createRuntime();
const { context, doc, byId, storage, spoken, selectedVoice } = runtime;
const results = [];
function test(name, fn) {
  try {
    fn();
    results.push({ name, status: "PASS" });
  } catch (error) {
    results.push({ name, status: "FAIL", detail: error.stack || String(error) });
  }
}
async function testAsync(name, fn) {
  try {
    await fn();
    results.push({ name, status: "PASS" });
  } catch (error) {
    results.push({ name, status: "FAIL", detail: error.stack || String(error) });
  }
}
const el = (id) => byId.get(id);
const click = (id) => el(id).click();
const submit = () => el("answer-form").dispatch("submit");
const value = (source) => vm.runInContext(source, context);

test("Spelling shows the Chinese prompt and IPA, with typing enabled", () => {
  const firstWord = value("WORDS[0]");
  assert.equal(el("exercise-prompt").textContent, firstWord.zh);
  assert.equal(el("exercise-ipa").textContent, firstWord.ipa);
  assert.equal(el("exercise-ipa").hidden, false);
  assert.equal(el("answer-form").hidden, false);
  assert.equal(el("exercise-listen").hidden, true);
  assert.equal(el("answer-input").disabled, false);
});

test("An empty spelling answer shows guidance and does not count", () => {
  el("answer-input").value = "   ";
  submit();
  assert.match(el("answer-feedback").textContent, /先输入/);
  assert.equal(el("answer-input").disabled, false);
  assert.equal(el("score-answered").textContent, "0");
  assert.equal(doc.activeElement, el("answer-input"));
});

test("Spelling accepts NFKC-normalized case and counts one correct answer", () => {
  const answer = value("WORDS[0].en");
  el("answer-input").value = answer.replace(/[a-z]/gi, (char) => String.fromCharCode(char.charCodeAt(0) + 0xFEE0)).toUpperCase();
  submit();
  assert.match(el("answer-feedback").className, /correct/);
  assert.equal(el("answer-input").disabled, true);
  assert.equal(el("answer-input").getAttribute("aria-invalid"), "false");
  assert.equal(el("score-correct").textContent, "1");
  assert.equal(el("score-answered").textContent, "1");
  const savedOnce = storage.get("english-learner-practice-v1");
  submit();
  assert.equal(storage.get("english-learner-practice-v1"), savedOnce);
});

await testAsync("Dictation hides the answer until submission and speaks the selected word", async () => {
  click("tab-dictation");
  const answer = value("WORDS[0].en");
  assert.equal(el("exercise-prompt").textContent, "听听，这是哪个单词？");
  assert.equal(el("exercise-ipa").textContent, "");
  assert.equal(el("exercise-ipa").hidden, true);
  assert.equal(el("exercise-listen").hidden, false);
  assert.equal(el("answer-reveal").hidden, true);
  assert.equal(el("answer-reveal").innerHTML, "");
  click("exercise-listen");
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(spoken.at(-1).text, answer);
  assert.equal(spoken.at(-1).lang, "en-US");
  assert.equal(spoken.at(-1).voice, selectedVoice);
});

test("A correct dictation answer reveals the word and updates its own tally", () => {
  const answer = value("WORDS[0].en");
  el("answer-input").value = `  ${answer.toUpperCase()}  `;
  submit();
  assert.equal(el("answer-feedback").className, "feedback correct");
  assert.match(el("answer-reveal").innerHTML, new RegExp(answer, "i"));
  assert.equal(el("score-correct").textContent, "2");
  assert.equal(el("score-answered").textContent, "2");
});

test("A wrong spelling answer counts as an attempt but not a correct answer", () => {
  click("tab-spelling");
  const answer = value("exercise.en");
  el("answer-input").value = `${answer}-wrong`;
  submit();
  assert.equal(el("answer-feedback").className, "feedback incorrect");
  assert.equal(el("answer-input").getAttribute("aria-invalid"), "true");
  assert.equal(el("score-correct").textContent, "2");
  assert.equal(el("score-answered").textContent, "3");
});

test("Shadowing presents a sentence, hides typing, and offers listen/reveal/complete controls", () => {
  click("tab-shadowing");
  const firstSentence = value("SENTENCES[0]");
  assert.equal(el("exercise-prompt").textContent, firstSentence.zh);
  assert.equal(el("answer-form").hidden, true);
  assert.equal(el("exercise-ipa").hidden, true);
  assert.equal(el("exercise-listen").hidden, false);
  assert.equal(el("reveal-sentence").hidden, false);
  assert.equal(el("complete-shadowing").hidden, false);
  assert.match(el("practice-help").textContent, /不使用麦克风/);
});

await testAsync("Shadowing listen plays the sentence without speech-recognition scoring", async () => {
  const sentence = value("SENTENCES[0].en");
  click("exercise-listen");
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(spoken.at(-1).text, sentence);
  assert.equal(el("score-shadowing").textContent, "0");
  assert.equal(el("score-answered").textContent, "3");
});

test("Shadowing reveal shows English once and does not itself count practice", () => {
  const sentence = value("SENTENCES[0].en");
  click("reveal-sentence");
  assert.match(el("answer-reveal").innerHTML, new RegExp(sentence.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.equal(el("reveal-sentence").disabled, true);
  assert.equal(el("score-shadowing").textContent, "0");
  click("reveal-sentence");
  assert.equal(el("score-shadowing").textContent, "0");
});

test("Shadowing ignores answer-form submits and records only explicit completion", () => {
  el("answer-input").value = "not an evaluated answer";
  submit();
  assert.equal(el("score-answered").textContent, "3");
  assert.equal(el("score-shadowing").textContent, "0");
  click("complete-shadowing");
  assert.equal(el("score-shadowing").textContent, "1");
  assert.equal(el("practice-total").textContent, "累计练习 4 次");
  assert.equal(el("reveal-sentence").disabled, false);
  assert.equal(el("answer-reveal").hidden, true);
  assert.equal(el("answer-input").value, "");
  assert.equal(value("exercise.id"), "s02");
});

test("Practice tabs support arrow-key wraparound and update selected-tab state", () => {
  let prevented = false;
  const tabs = doc.querySelector(".practice-tabs");
  tabs.dispatch("keydown", { key: "ArrowRight", preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(el("tab-spelling").getAttribute("aria-selected"), "true");
  assert.equal(el("tab-spelling").tabIndex, 0);
  tabs.dispatch("keydown", { key: "ArrowLeft" });
  assert.equal(el("tab-shadowing").getAttribute("aria-selected"), "true");
  assert.equal(el("tab-shadowing").tabIndex, 0);
  assert.equal(el("practice-panel").getAttribute("aria-labelledby"), "tab-shadowing");
});

test("Saved spelling, dictation, and shadowing scores survive a fresh app boot", () => {
  const reloaded = createRuntime(storage);
  assert.equal(reloaded.byId.get("score-correct").textContent, "2");
  assert.equal(reloaded.byId.get("score-answered").textContent, "3");
  assert.equal(reloaded.byId.get("score-shadowing").textContent, "1");
  assert.equal(reloaded.byId.get("practice-total").textContent, "累计练习 4 次");
});

const changedFiles = sourceFiles.filter((name) => {
  const now = crypto.createHash("sha256").update(fs.readFileSync(path.join(root, name))).digest("hex");
  return now !== sourceHashes[name];
});
const failed = results.filter((result) => result.status === "FAIL");
const verdict = failed.length || changedFiles.length ? "FAIL" : "PASS";
const resultRows = results.map((result) => `| ${result.status} | ${result.name} |`).join("\n");
const findingRows = failed.map((result) => `| Medium | [app.js](../app.js#L229) | ${result.name}: ${result.detail.split("\n")[0].replaceAll("|", "\\|")} |`).join("\n");
const findings = failed.length || changedFiles.length
  ? `| Severity | Location | Finding |\n| --- | --- | --- |\n${findingRows}${changedFiles.length ? `\n| High | source files | Unexpected app-source hash change: ${changedFiles.join(", ")} |` : ""}`
  : "No defects were reproduced in the exercised practice flows. Severity: N/A (no findings to rate). All checks passed.";
const sourceFileList = sourceFiles.map((name) => `\`${name}\``).join(", ");
const errorDetails = failed.length
  ? `\n\n### Failure details\n\n${failed.map((result) => `**${result.name}**\n\n\`\`\`\n${result.detail}\n\`\`\``).join("\n\n")}`
  : "";
const report = `# Q08 — Practice Modes DOM-Simulation QA

**Verdict: ${verdict} — ${results.length - failed.length}/${results.length} checks passed.**

## Scope and method

Read-only runtime QA of the spelling, dictation, and shadowing flows in \`app.js\`, driven by a lightweight Node DOM simulator built from the controls in \`index.html\`. The harness evaluates the shipped \`data.js\` and \`app.js\`, dispatches user-like events, captures speech utterances, and reads progress from the simulated DOM and localStorage. Run with \`node reports/q08-test.js\`; no third-party packages are required.

Coverage: mode-specific prompts and controls; empty and normalized/case-insensitive answers; correct and incorrect scoring; duplicate-submit protection; answer withholding in dictation; simulated word/sentence speech; shadowing reveal and explicit completion; keyboard tab navigation; and scores after a fresh app boot. This does not certify layout, an actual browser accessibility tree, mobile speech playback, offline caching, or behavior outside these flows.

## Findings

${findings}

## Check results

| Result | Check |
| --- | --- |
${resultRows}

## Source references and read-only verification

- Mode setup, prompt/control visibility, and answer withholding: [app.js](../app.js#L229), [app.js](../app.js#L262), [index.html](../index.html#L74).
- Answer normalization, validation, feedback, and score recording: [app.js](../app.js#L277), [app.js](../app.js#L95).
- Dictation/shadowing listen, shadowing reveal/completion, and keyboard tabs: [app.js](../app.js#L326), [app.js](../app.js#L328), [app.js](../app.js#L336), [app.js](../app.js#L342).
- Scoring display controls: [index.html](../index.html#L86).

SHA-256 comparison across ${sourceFileList} after the run: ${changedFiles.length ? `FAIL — changed: ${changedFiles.join(", ")}` : "PASS — no app file changed"}.
${errorDetails}
`;
fs.writeFileSync(reportPath, report);

console.log(`Q08 ${verdict}: ${results.length - failed.length}/${results.length} checks passed`);
for (const result of results) console.log(`${result.status} ${result.name}`);
console.log(`Report: ${path.relative(root, reportPath)}`);
if (changedFiles.length) console.error(`App files changed: ${changedFiles.join(", ")}`);
if (failed.length || changedFiles.length) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
