"use strict";

/* All lesson content and progress stay on this device. No external requests. */
const STORAGE_KEYS = Object.freeze({ learned: "english-learner-learned-v1", practice: "english-learner-practice-v1" });
const $ = (id) => document.getElementById(id);
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const wordMap = new Map(WORDS.map((word) => [word.id, word]));
const sentenceMap = new Map(SENTENCES.map((sentence) => [sentence.id, sentence]));
const groups = (items) => [...new Set(items.map((item) => item.group))];
const validCount = (value) => Number.isSafeInteger(value) && value >= 0 ? value : 0;
let storageWarning = false;
let toastTimer;

function toast(message) {
  clearTimeout(toastTimer);
  $("toast").textContent = message;
  $("toast").hidden = false;
  toastTimer = setTimeout(() => { $("toast").hidden = true; }, 6500);
}
function storageNotice() {
  if (!storageWarning) {
    storageWarning = true;
    toast("此浏览器暂时无法保存进度，本次仍可学习。请允许网站存储，或退出无痕模式。");
  }
}
function readStored(key) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    try { return JSON.parse(raw); }
    catch { toast("发现一份无法读取的进度记录，已忽略它；你可以继续学习。"); return null; }
  } catch { storageNotice(); return null; }
}
function saveStored(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { storageNotice(); }
}
function loadLearned() {
  const value = readStored(STORAGE_KEYS.learned);
  return new Set(Array.isArray(value) ? value.filter((id) => wordMap.has(id)) : []);
}
function loadScores() {
  const stored = readStored(STORAGE_KEYS.practice);
  const value = stored && typeof stored === "object" ? stored : {};
  const result = { spelling: { attempts: 0, correct: 0 }, dictation: { attempts: 0, correct: 0 }, shadowing: 0, daily: {} };
  for (const mode of ["spelling", "dictation"]) {
    result[mode].attempts = validCount(value[mode]?.attempts);
    result[mode].correct = Math.min(result[mode].attempts, validCount(value[mode]?.correct));
  }
  result.shadowing = validCount(value.shadowing);
  if (value.daily && typeof value.daily === "object") {
    for (const [date, count] of Object.entries(value.daily)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(date)) result.daily[date] = validCount(count);
    }
  }
  return result;
}
let learned = loadLearned();
let scores = loadScores();
let wordGroup = "全部";
let sentenceGroup = "全部";
let phoneticGroup = "全部";
let activeView;
let mode = "spelling";
let exercise = null;
let answered = false;
let revealed = false;
const previousExercise = {};

function localDateKey() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function updateProgress() {
  const correct = scores.spelling.correct + scores.dictation.correct;
  const attempts = scores.spelling.attempts + scores.dictation.attempts;
  const percent = Math.round(learned.size / WORDS.length * 100);
  $("home-learned").innerHTML = `${learned.size}<span> / ${WORDS.length}</span>`;
  $("home-today").innerHTML = `${scores.daily[localDateKey()] || 0}<span> 次</span>`;
  $("words-progress").textContent = `已学会 ${learned.size} / ${WORDS.length}`;
  $("ring-percent").textContent = `${percent}%`;
  $("ring-value").style.strokeDashoffset = String(420.974 * (1 - learned.size / WORDS.length));
  $("progress-ring").setAttribute("aria-label", `已学会 ${learned.size} 个单词，进度 ${percent}%`);
  $("practice-total").textContent = `累计练习 ${attempts + scores.shadowing} 次`;
  $("score-correct").textContent = correct;
  $("score-answered").textContent = attempts;
  $("score-shadowing").textContent = scores.shadowing;
  $("today-label").textContent = new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "long" }).format(new Date());
  updateExerciseScore();
}
function updateExerciseScore() {
  $("exercise-score").textContent = mode === "shadowing" ? `已完成 ${scores.shadowing} 次跟读` : `答对 ${scores[mode].correct} / ${scores[mode].attempts} 题`;
}
function withProgressLock(update) {
  // Web Locks serialize the existing v1 storage keys across tabs when supported.
  if (navigator.locks?.request) {
    return navigator.locks.request("english-learner-progress", update).catch(() => {
      toast("进度未能保存，请关闭其他学习窗口后再试。");
    });
  }
  return update(); // The help panel explains the single-window fallback.
}
function recordPractice(correct) {
  const recordedMode = mode;
  return withProgressLock(() => {
    if (!storageWarning) scores = loadScores();
    if (recordedMode === "shadowing") scores.shadowing += 1;
    else {
      scores[recordedMode].attempts += 1;
      if (correct) scores[recordedMode].correct += 1;
    }
    const day = localDateKey();
    scores.daily[day] = (scores.daily[day] || 0) + 1;
    saveStored(STORAGE_KEYS.practice, scores);
    updateProgress();
  });
}

/* iOS WebKit reports localService=false for ALL voices (even built-in ones),
   so never filter on localService — pick any English voice, and if none is
   listed, speak anyway with lang only and let the system choose. */
let activeUtterance = null;
function speechStatus(message) {
  if ($("speech-status")) $("speech-status").textContent = message;
}
function stopSpeech() {
  activeUtterance = null;
  try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); }
  catch { speechStatus("停止朗读失败，请检查设备语音设置。"); }
  speechStatus("朗读已停止。可点英文或播放按钮再次收听。");
}
function getEnglishVoice() {
  const english = window.speechSynthesis.getVoices().filter((voice) => /^en(?:[-_]|$)/i.test(voice.lang));
  return english.find((voice) => /^en[-_]US$/i.test(voice.lang)) || english[0] || null;
}
function speak(text) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    speechStatus("这个浏览器暂不支持朗读。请用支持系统英语语音的浏览器打开。");
    toast("这个浏览器暂不支持朗读。请换用支持系统语音的浏览器。");
    return false;
  }
  // Keep the native call in the tap task, even when the voice list is empty.
  // iOS reports localService=false for built-in voices: never filter on it.
  try {
    stopSpeech();
    const voice = getEnglishVoice();
    const utterance = new SpeechSynthesisUtterance(text);
    if (voice) utterance.voice = voice;
    utterance.lang = "en-US";
    utterance.rate = 0.85;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.onstart = () => {
      if (activeUtterance === utterance) speechStatus("正在朗读，可点“停止朗读”。");
    };
    utterance.onend = () => {
      if (activeUtterance !== utterance) return;
      activeUtterance = null;
      speechStatus("朗读结束。离线发音是否可用，请在断网后再次测试。");
    };
    utterance.onerror = (event) => {
      if (activeUtterance !== utterance) return;
      activeUtterance = null;
      if (!["canceled", "interrupted"].includes(event.error)) {
        speechStatus("暂时无法朗读。请安装英语离线语音包，然后再点“测试英语发音”。");
        toast("暂时无法朗读。请检查系统英语语音包，或再点一次播放。");
      }
    };
    activeUtterance = utterance;
    speechStatus("正在准备发音，可点“停止朗读”。");
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    activeUtterance = null;
    speechStatus("朗读未能启动，请检查设备的英语语音设置，再点测试。");
    toast("朗读未能启动，请检查设备的英语语音设置。");
    return false;
  }
}

function setFilterState(container, attribute, value) {
  $(container).querySelectorAll("button").forEach((button) => {
    const selected = button.getAttribute(attribute) === value;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}
function createFilters(container, attribute, data) {
  $(container).innerHTML = ["全部", ...groups(data)].map((group, index) => `<button class="chip${index === 0 ? " active" : ""}" ${attribute}="${escapeHTML(group)}" aria-pressed="${index === 0}">${escapeHTML(group)}</button>`).join("");
}
function groupHeading(title, count) {
  return `<div class="group-heading"><h2>${escapeHTML(title)}</h2><span>${count}</span></div>`;
}
function renderPhonetics() {
  $("phonetic-list").innerHTML = ["元音", "辅音"].map((group) => {
    const items = PHONETICS.filter((p) => p.group === group && (phoneticGroup === "全部" || phoneticGroup === group));
    if (!items.length) return "";
    return `<section class="study-group">${groupHeading(group, items.length + " 个")}<div class="phonetic-grid">${items.map((p) => `<button class="phonetic-card" data-phonetic-speak="${p.id}" title="点击朗读两个例词"><span class="phonetic-card-top"><span class="phonetic-symbol" lang="en">${escapeHTML(p.symbol.replace(/:/g, "ː"))}</span>${icon("sound")}</span><span class="phonetic-kind">${escapeHTML(p.kind)}${["p20", "p34", "p45", "p46", "p47", "p48"].includes(p.id) ? " · 进阶查阅" : ""} · 点卡片听例词</span><span class="phonetic-tip">${escapeHTML(p.tip)}</span><span class="phonetic-examples">${p.examples.map((e) => `<span class="phonetic-example"><strong lang="en">${escapeHTML(e.en)}</strong><span class="ipa" lang="en">${escapeHTML(e.ipa)}</span><span class="meaning">${escapeHTML(e.zh)}</span></span>`).join("")}</span></button>`).join("")}</div></section>`;
  }).join("");
}
function renderWords(focusId) {
  const query = $("word-search").value.trim().toLocaleLowerCase();
  const status = $("word-status").value;
  const items = WORDS.filter((word) => (wordGroup === "全部" || word.group === wordGroup) && (status === "all" || learned.has(word.id) === (status === "learned")) && (!query || word.en.toLocaleLowerCase().includes(query) || word.zh.includes(query)));
  $("word-result-count").textContent = `共 ${items.length} 个单词${wordGroup === "全部" ? ` · ${groups(WORDS).length} 个主题` : " · " + wordGroup}`;
  $("word-list").innerHTML = items.length ? groups(items).map((group) => {
    const matches = items.filter((w) => w.group === group);
    return `<section class="study-group">${groupHeading(group, matches.length + " 个")}<div class="word-grid">${matches.map((word) => {
      const isLearned = learned.has(word.id);
      return `<article class="word-card${isLearned ? " learned" : ""}"><div class="word-top"><div><h3 class="word-en tap-speak" lang="en" data-tap-speak="${word.id}" data-tap-type="word" title="点一下听读音">${escapeHTML(word.en)} ${icon("sound")}</h3><p class="ipa" lang="en">${escapeHTML(word.ipa)}</p></div><div><button class="learn-toggle" id="learn-${word.id}" data-learn="${word.id}" aria-pressed="${isLearned}" aria-label="${isLearned ? "已学会" : "标记已学会"} ${escapeHTML(word.en)}${isLearned ? "，点击改为未学会" : ""}">${icon("check")}</button><span class="learn-text">${isLearned ? "已学会" : "学会了？"}</span></div></div><p class="word-meaning">${escapeHTML(word.zh)}</p><div class="word-example"><span class="small muted">例句拓展 · 先听读，不必马上会拼</span><p lang="en" class="tap-speak" data-tap-speak="${word.id}" data-tap-type="example" title="点一下听例句">${escapeHTML(word.example)}</p><p class="translation">${escapeHTML(word.translation)}</p></div><div class="word-actions"><button class="button secondary" data-word-speak="${word.id}" data-speech-type="word" aria-label="朗读单词 ${escapeHTML(word.en)}">${icon("sound")} 朗读单词</button><button class="button secondary" data-word-speak="${word.id}" data-speech-type="example" aria-label="朗读 ${escapeHTML(word.en)} 的例句">${icon("chat")} 朗读例句</button></div></article>`;
    }).join("")}</div></section>`;
  }).join("") : '<div class="empty-state"><strong>这里还没有单词</strong><p>换一个主题、学习状态，或试试其他关键词。</p></div>';
  if (focusId) {
    const target = $("learn-" + focusId);
    if (target) target.focus({ preventScroll: true });
    else { $("word-result-count").setAttribute("tabindex", "-1"); $("word-result-count").focus({ preventScroll: true }); }
  }
}
function renderSentences() {
  const items = SENTENCES.filter((s) => sentenceGroup === "全部" || s.group === sentenceGroup);
  $("sentence-list").innerHTML = groups(items).map((group) => {
    const matches = items.filter((s) => s.group === group);
    return `<section class="study-group">${groupHeading(group, matches.length + " 句")}<div class="sentence-grid">${matches.map((s) => s.kind === "template" ? renderIntroTemplate(s) : `<button class="sentence-card" data-sentence-speak="${s.id}" title="点击朗读英文"><span><span class="sentence-en" lang="en">${escapeHTML(s.en)}</span><span class="sentence-zh">${escapeHTML(s.zh)}</span>${s.scene ? `<span class="small muted">${escapeHTML(s.scene)}</span>` : ""}${s.note ? `<span class="sentence-zh">${escapeHTML(s.note)}</span>` : ""}</span>${icon("sound")}</button>`).join("")}</div></section>`;
  }).join("");
}
function goToView(focus = true) {
  const requested = location.hash.slice(1) || "home";
  const next = ["home", "phonetics", "words", "sentences", "grammar", "dialogues", "practice"].includes(requested) ? requested : "home";
  if (activeView && activeView !== next) stopSpeech();
  document.querySelectorAll(".view").forEach((view) => { view.hidden = view.id !== next; });
  document.querySelectorAll(".nav-item").forEach((link) => {
    const selected = link.hash === "#" + next;
    link.classList.toggle("active", selected);
    if (selected) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  });
  activeView = next;
  document.title = `${{ home: "首页", phonetics: "音标", words: "单词", sentences: "句子", grammar: "语法", dialogues: "对话", practice: "练习" }[next]} · 英语从零开始`;
  updateProgress();
  if (focus) {
    window.scrollTo({ top: 0, behavior: "instant" });
    const heading = $(next).querySelector("h1");
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
}

function randomItem(items, lastId) {
  const available = items.filter((item) => item.id !== lastId);
  return available[Math.floor(Math.random() * available.length)] || items[0];
}
function practicePool() {
  const shadowing = mode === "shadowing";
  const source = shadowing ? SENTENCES.filter((item) => item.kind !== "template") : WORDS;
  const scope = $("practice-scope").value || "learned";
  let selected;
  if (scope === "all") selected = source;
  else if (scope === "group") {
    const group = shadowing ? sentenceGroup : wordGroup;
    selected = source.filter((item) => item.group === group);
  } else if (scope === "learned" && !shadowing) selected = source.filter((word) => learned.has(word.id));
  if (!selected?.length) selected = shadowing ? SENTENCES.filter((item) => item.group === "问候").slice(0, 5) : WORDS.slice(0, 5);
  $("practice-pool-note").textContent = `本次范围：${selected.length} ${shadowing ? "句" : "词"}。没有已学词或未选主题时，先练 5 个起步词 / 5 句问候。`;
  return selected;
}
function resetExerciseAnswer() {
  answered = false;
  $("answer-input").value = "";
  $("answer-input").disabled = false;
  $("answer-input").removeAttribute("aria-invalid");
  $("check-answer").disabled = false;
  $("answer-feedback").textContent = "";
  $("answer-feedback").className = "feedback";
  $("answer-reveal").hidden = true;
  $("answer-reveal").replaceChildren();
  $("retry-answer").hidden = true;
  $("learn-answer").hidden = mode === "shadowing";
}
function newExercise() {
  stopSpeech();
  const shadowing = mode === "shadowing";
  exercise = randomItem(practicePool(), previousExercise[mode]);
  previousExercise[mode] = exercise.id;
  resetExerciseAnswer();
  revealed = false;
  $("shadowing-model").hidden = !shadowing || !$("shadowing-support").checked;
  $("shadowing-model").textContent = shadowing ? exercise.en : "";
  $("answer-form").hidden = shadowing;
  $("exercise-listen").hidden = mode === "spelling";
  $("reveal-sentence").hidden = !shadowing;
  $("reveal-sentence").disabled = false;
  $("reveal-sentence").textContent = "显示英文";
  $("complete-shadowing").hidden = !shadowing;
  $("exercise-ipa").hidden = mode !== "spelling";
  // Dictation answers are not placed in the DOM until they have been submitted.
  $("exercise-ipa").textContent = mode === "spelling" ? exercise.ipa : "";
  $("exercise-prompt").textContent = mode === "dictation" ? "听听，这是哪个单词？" : exercise.zh;
  $("exercise-tag").textContent = { spelling: "想一想，怎么拼？", dictation: "竖起耳朵，听一听", shadowing: "慢慢读，大胆说" }[mode];
  $("exercise-instruction").textContent = { spelling: "根据中文和音标提示，拼出英语单词。", dictation: "点击播放，可反复听。提交答案后再看单词。", shadowing: "初学可先显示英文，听一句、跟读一句；熟悉后取消提示。" }[mode];
  $("listen-label").textContent = shadowing ? "听一听" : "播放发音";
  $("next-exercise").innerHTML = `${shadowing ? "换一句" : "换一个词"} ${icon("arrow")}`;
  $("practice-help").textContent = shadowing ? "这里不使用麦克风，也不自动评判发音。点“我已跟读”记录一次练习。" : "每天练几题就好。只有提交的答案才会计入练习次数。";
  $("practice-panel").setAttribute("aria-labelledby", "tab-" + mode);
  updateExerciseScore();
}
function setMode(next) {
  if (!["spelling", "dictation", "shadowing"].includes(next)) return;
  mode = next;
  document.querySelectorAll("[data-mode]").forEach((button) => {
    const selected = button.dataset.mode === mode;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  newExercise();
}
function showAnswer() {
  const word = exercise;
  $("answer-reveal").hidden = false;
  $("answer-reveal").innerHTML = `<strong lang="en">${escapeHTML(word.en)}</strong><p class="ipa" lang="en">${escapeHTML(word.ipa)}</p><p>${escapeHTML(word.zh)}</p><button class="button secondary" data-exercise-speak="true">${icon("sound")} 再听一次</button>`;
}
function checkAnswer(event) {
  event.preventDefault();
  if (answered || mode === "shadowing") return;
  const value = $("answer-input").value.normalize("NFKC").trim().toLocaleLowerCase();
  if (!value) {
    $("answer-feedback").className = "feedback";
    $("answer-feedback").textContent = "先输入一个单词，再检查吧。";
    $("answer-input").focus();
    return;
  }
  const correct = value === exercise.en.toLocaleLowerCase();
  answered = true;
  $("answer-input").disabled = true;
  $("answer-input").setAttribute("aria-invalid", String(!correct));
  $("check-answer").disabled = true;
  $("answer-feedback").className = "feedback " + (correct ? "correct" : "incorrect");
  $("answer-feedback").textContent = correct ? "答对了！小小进步，值得开心。" : "还差一点点。看看正确答案，再读一遍就好。";
  showAnswer();
  $("retry-answer").hidden = false;
  $("learn-answer").hidden = true;
  recordPractice(correct);
  $("next-exercise").innerHTML = `下一个词 ${icon("arrow")}`;
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const d = button.dataset;
  if (d.go) { if (location.hash === "#" + d.go) goToView(); else location.hash = d.go; }
  else if (d.phonetic) { phoneticGroup = d.phonetic; setFilterState("phonetic-filters", "data-phonetic", phoneticGroup); renderPhonetics(); }
  else if (d.wordGroup) { wordGroup = d.wordGroup; setFilterState("word-filters", "data-word-group", wordGroup); renderWords(); }
  else if (d.sentenceGroup) { sentenceGroup = d.sentenceGroup; setFilterState("sentence-filters", "data-sentence-group", sentenceGroup); renderSentences(); }
  else if (d.grammarGroup) { grammarGroup = d.grammarGroup; setFilterState("grammar-filters", "data-grammar-group", grammarGroup); renderGrammar(); }
  else if (d.speakText) speak(d.speakText);
  else if (d.introSpeak) speakIntro(d.introSpeak);
  else if (d.phoneticSpeak) {
    const p = PHONETICS.find((item) => item.id === d.phoneticSpeak);
    if (p) speak(p.examples.map((e) => e.en).join(". ") + ".");
  } else if (d.wordSpeak) {
    const word = wordMap.get(d.wordSpeak);
    if (word) speak(d.speechType === "example" ? word.example : word.en);
  } else if (d.sentenceSpeak) { const s = sentenceMap.get(d.sentenceSpeak); if (s) speak(s.en); }
  else if (d.learn) {
    withProgressLock(() => {
      if (!storageWarning) learned = loadLearned();
      if (learned.has(d.learn)) learned.delete(d.learn); else learned.add(d.learn);
      saveStored(STORAGE_KEYS.learned, [...learned]);
      updateProgress();
      renderWords(d.learn);
    });
  } else if (d.mode) setMode(d.mode);
  else if (d.exerciseSpeak) speak(exercise.en);
});
/* Tap the big word itself (or the example sentence) to hear it — no need to
   hunt for the speak buttons. */
document.addEventListener("click", (event) => {
  const tap = event.target.closest("[data-tap-speak]");
  if (!tap) return;
  const word = wordMap.get(tap.dataset.tapSpeak);
  if (word) speak(tap.dataset.tapType === "example" ? word.example : word.en);
});
$("word-search").addEventListener("input", () => renderWords());
$("word-status").addEventListener("change", () => renderWords());
$("answer-form").addEventListener("submit", checkAnswer);
$("exercise-listen").addEventListener("click", () => speak(exercise.en));
$("next-exercise").addEventListener("click", () => { newExercise(); $("practice-panel").focus({ preventScroll: true }); });
$("reveal-sentence").addEventListener("click", () => {
  if (revealed || mode !== "shadowing") return;
  revealed = true;
  $("answer-reveal").hidden = false;
  $("answer-reveal").innerHTML = `<strong lang="en">${escapeHTML(exercise.en)}</strong><p>跟着语音，再慢慢说一遍。</p>`;
  $("reveal-sentence").disabled = true;
  $("reveal-sentence").textContent = "英文已显示";
});
$("complete-shadowing").addEventListener("click", () => {
  if (mode !== "shadowing") return;
  recordPractice();
  newExercise();
  toast("已记录一次跟读，继续下一句吧。");
});
document.querySelector(".practice-tabs").addEventListener("keydown", (event) => {
  const modes = ["spelling", "dictation", "shadowing"];
  let index = modes.indexOf(mode);
  if (event.key === "ArrowRight") index = (index + 1) % modes.length;
  else if (event.key === "ArrowLeft") index = (index + modes.length - 1) % modes.length;
  else if (event.key === "Home") index = 0;
  else if (event.key === "End") index = modes.length - 1;
  else return;
  event.preventDefault();
  setMode(modes[index]);
  $("tab-" + mode).focus();
});
window.addEventListener("hashchange", () => goToView());
window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEYS.learned || event.key === null) { learned = loadLearned(); renderWords(); }
  if (event.key === STORAGE_KEYS.practice || event.key === null) scores = loadScores();
  updateProgress();
});
document.addEventListener("visibilitychange", () => { if (document.hidden) stopSpeech(); else updateProgress(); });

let offlineReady = false;
function updateConnection() {
  const status = $("connection-status");
  status.classList.toggle("ready", offlineReady);
  status.classList.toggle("warning", !offlineReady && !navigator.onLine);
  $("connection-text").textContent = offlineReady ? (navigator.onLine ? "课程已可离线" : "正在离线学习课程") : (navigator.onLine ? "准备离线课堂" : "离线缓存尚未就绪");
}
async function registerOffline() {
  if (!("serviceWorker" in navigator) || !window.isSecureContext || location.protocol === "file:") {
    $("connection-text").textContent = "请从网页链接打开";
    $("install-help").textContent = "请从原来的安全网页链接打开，再添加到主屏幕。直接打开本地 HTML 文件时仍可学习，但无法安装或建立离线缓存。";
    return;
  }
  try {
    const registration = await navigator.serviceWorker.register("./sw.js", { scope: "./" });
    const worker = registration.installing || registration.waiting || registration.active;
    if (!worker) throw new Error("No offline worker");
    await new Promise((resolve, reject) => {
      let settled = false;
      let timer;
      const finish = (error) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        worker.removeEventListener("statechange", checkInstall);
        if (error) reject(error); else resolve();
      };
      const checkInstall = () => {
        if (worker.state === "redundant") finish(new Error("Offline installation failed"));
        else if (worker.state === "activated") finish();
      };
      timer = setTimeout(() => finish(new Error("Offline installation timed out")), 20000);
      worker.addEventListener("statechange", checkInstall);
      checkInstall();
    });
    // An older active worker must not certify an in-progress v2 install.
    offlineReady = true;
    updateConnection();
    registration.addEventListener("updatefound", () => {
      const nextWorker = registration.installing;
      if (!nextWorker) return;
      offlineReady = false;
      updateConnection();
      nextWorker.addEventListener("statechange", () => {
        if (nextWorker.state === "activated") { offlineReady = true; updateConnection(); }
        else if (nextWorker.state === "redundant") toast("离线缓存未完成，请保持联网并刷新页面。");
      });
    });
  } catch {
    $("connection-text").textContent = "离线缓存未完成";
    $("connection-status").classList.add("warning");
    toast("离线缓存暂未完成，请保持联网并刷新页面。现在仍可正常学习。");
  }
}
let installPrompt = null;
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  $("install-button").hidden = false;
});
$("install-button").addEventListener("click", async () => {
  if (!installPrompt) return;
  const prompt = installPrompt;
  installPrompt = null;
  $("install-button").hidden = true;
  try { await prompt.prompt(); await prompt.userChoice; } catch { toast("你也可以通过浏览器菜单添加到主屏幕。"); }
});
window.addEventListener("appinstalled", () => { $("install-button").hidden = true; toast("小课堂已添加到主屏幕。"); });
window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);

let grammarGroup = "全部";
function speakButton(text, label = "朗读") {
  return `<button type="button" class="button secondary" data-speak-text="${escapeHTML(text)}" aria-label="${escapeHTML(label + " " + text)}">${icon("sound")} ${escapeHTML(label)}</button>`;
}
function renderIntroTemplate(template) {
  return `<article class="word-card intro-template"><h3 lang="en" id="intro-model-${template.id}">${escapeHTML(template.en)}</h3><p class="sentence-zh">${escapeHTML(template.zh)}</p>${template.slots.map((slot, index) => `<label for="${template.id}-slot-${index}">${escapeHTML(slot)}</label><input id="${template.id}-slot-${index}" data-intro-input="${template.id}" type="text" lang="en" autocomplete="off" maxlength="100">`).join("")}<button type="button" class="button secondary" data-intro-speak="${template.id}">${icon("sound")} 朗读我的介绍</button></article>`;
}
function introText(id) {
  const template = sentenceMap.get(id);
  if (template?.kind !== "template") return null;
  const values = template.slots.map((_, index) => $(id + "-slot-" + index).value.trim());
  let index = 0;
  return { text: template.en.replace(/___/g, () => values[index++] || "___"), complete: values.every(Boolean) };
}
function speakIntro(id) {
  const result = introText(id);
  if (result?.complete) speak(result.text);
  else toast("先用英文或拼音填好介绍，再点朗读吧。");
}
function renderMinimalPairs() {
  $("minimal-pair-list").innerHTML = MINIMAL_PAIRS.map((pair) => `<article class="word-card"><h3 lang="en">${escapeHTML(pair.a.en)} / ${escapeHTML(pair.b.en)}</h3><p>${escapeHTML(pair.tip)}</p>${[pair.a, pair.b].map((word) => `<div class="pair-word">${speakButton(word.en, word.en)}<p class="ipa" lang="en">${escapeHTML(word.ipa)}</p><p>${escapeHTML(word.zh)}</p><p lang="en">${escapeHTML(word.example)}</p><p class="translation">${escapeHTML(word.translation)}</p>${speakButton(word.example, "朗读例句")}</div>`).join("")}</article>`).join("");
}
function normalizeLessonAnswer(value) {
  return String(value).normalize("NFKC").toLowerCase().replace(/[’‘]/g, "'")
    .replace(/\b(can't|cannot)\b/g, "can not").replace(/\bwon't\b/g, "will not")
    .replace(/\b(shan't)\b/g, "shall not").replace(/\b(\w+)n't\b/g, "$1 not")
    .replace(/\bi'm\b/g, "i am").replace(/\b(you|we|they)'re\b/g, "$1 are")
    .replace(/\b(he|she|it|that|there)'s\b/g, "$1 is").replace(/\b(i|you|he|she|it|we|they)'ll\b/g, "$1 will")
    .replace(/[.,!?;:，。！？；：]/g, " ").replace(/\s+/g, " ").trim();
}
function lessonAnswerOptions(answer) {
  return String(answer).replace(/（[^）]*）|\([^)]*[\u3400-\u9fff][^)]*\)/g, "").split(/\s*\/\s*/).map(normalizeLessonAnswer).filter(Boolean);
}
function matchesLessonAnswer(value, answer) {
  const normalized = normalizeLessonAnswer(value);
  return Boolean(normalized) && lessonAnswerOptions(answer).includes(normalized);
}
function matchesPracticeAnswer(value, practice) {
  if (matchesLessonAnswer(value, practice.answer)) return true;
  // Some supplied fill-in questions store a full sentence as their answer.
  const question = practice.q.replace(/\([^)]*\)/g, "").split("（")[0];
  const blank = question.match(/([A-Za-z][A-Za-z ,'-]*?)\s*___\s*([A-Za-z ,'.?!-]*)/);
  if (!blank) return false;
  const prefix = normalizeLessonAnswer(blank[1]);
  const suffix = normalizeLessonAnswer(blank[2]);
  return lessonAnswerOptions(practice.answer).some((answer) => {
    if (normalizeLessonAnswer(`${prefix} ${answer} ${suffix}`) === normalizeLessonAnswer(value)) return true;
    if (!answer.startsWith(prefix + " ") || (suffix && !answer.endsWith(" " + suffix))) return false;
    const gap = answer.slice(prefix.length, suffix ? -(suffix.length + 1) : undefined).trim();
    return gap === normalizeLessonAnswer(value);
  });
}
function renderGrammar() {
  $("grammar-count").textContent = `${LESSONS.length} 课`;
  $("grammar-list").innerHTML = groups(LESSONS).filter((group) => grammarGroup === "全部" || group === grammarGroup).map((group) => `<section class="study-group">${groupHeading(group, LESSONS.filter((l) => l.group === group).length + " 课")}${LESSONS.map((lesson, lessonIndex) => lesson.group !== group ? "" : `<article class="lesson-card"><h3>${escapeHTML(lesson.title)}</h3><p>${escapeHTML(lesson.explain)}</p><div class="sentence-grid">${lesson.examples.map((example) => `<button type="button" class="sentence-card" data-speak-text="${escapeHTML(example.en)}"><span><span class="sentence-en" lang="en">${escapeHTML(example.en)}</span><span class="sentence-zh">${escapeHTML(example.zh)}</span></span>${icon("sound")}</button>`).join("")}</div>${lesson.words?.length ? `<details><summary>本课词汇（${lesson.words.length} 个）</summary><div class="sentence-grid">${lesson.words.map((word) => `<button type="button" class="sentence-card" data-speak-text="${escapeHTML(word.en)}"><span><span class="sentence-en" lang="en">${escapeHTML(word.en)}</span><span class="ipa" lang="en">${escapeHTML(word.ipa)}</span><span class="sentence-zh">${escapeHTML(word.zh)}</span><span class="sentence-en" lang="en">${escapeHTML(word.example)}</span><span class="sentence-zh">${escapeHTML(word.translation)}</span></span>${icon("sound")}</button>`).join("")}</div></details>` : ""}${(lesson.practice || []).map((practice, practiceIndex) => {
    const id = `grammar-${lessonIndex}-${practiceIndex}`;
    return `<form class="lesson-practice" data-lesson="${lessonIndex}" data-question="${practiceIndex}" novalidate><label for="${id}">${escapeHTML(practice.q)}</label><input type="text" id="${id}" lang="en" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="${id}-feedback"><button class="button primary" type="submit">检查答案</button><p id="${id}-feedback" class="feedback" role="status"></p></form>`;
  }).join("")}</article>`).join("")}</section>`).join("");
}
function checkLessonPractice(event) {
  const form = event.target.closest(".lesson-practice");
  if (!form) return;
  event.preventDefault();
  const lesson = LESSONS[Number(form.dataset.lesson)];
  const practice = lesson?.practice?.[Number(form.dataset.question)];
  if (!practice) return;
  const input = form.querySelector("input");
  const feedback = form.querySelector(".feedback");
  const value = input.value.trim();
  if (!value) { feedback.textContent = "先输入答案，再检查吧。"; feedback.className = "feedback"; input.focus(); return; }
  const correct = matchesPracticeAnswer(value, practice);
  input.setAttribute("aria-invalid", String(!correct));
  feedback.className = "feedback " + (correct ? "correct" : "incorrect");
  feedback.textContent = correct ? "答对了！再读一遍例句吧。" : `可以再试一次。参考表达：${practice.answer}`;
}
const SPEAKER_LABELS = { Passenger: "旅客", Agent: "值机人员", Officer: "安检人员" };
function renderDialogues() {
  const selected = $("dialogue-select").value || "all";
  $("dialogue-count").textContent = `${ALL_DIALOGUES.length} 个场景`;
  $("dialogue-list").innerHTML = ALL_DIALOGUES.map((dialogue, index) => selected !== "all" && selected !== String(index) ? "" : `<section class="lesson-card"><h2>${escapeHTML(dialogue.scene)}</h2><ol class="dialogue-lines">${dialogue.lines.map((line) => `<li><p class="dialogue-speaker">${escapeHTML(SPEAKER_LABELS[line.speaker] || line.speaker)}</p><button type="button" class="sentence-card" data-speak-text="${escapeHTML(line.en)}" aria-label="朗读 ${escapeHTML(line.en)}"><span><span class="sentence-en" lang="en">${escapeHTML(line.en)}</span><span class="sentence-zh">${escapeHTML(line.zh)}</span></span>${icon("sound")}</button>${line.note ? `<p class="small muted">替换表达：<span lang="en">${escapeHTML(line.note)}</span></p>` : ""}</li>`).join("")}</ol></section>`).join("");
}
$("practice-scope").addEventListener("change", newExercise);
$("shadowing-support").addEventListener("change", () => {
  $("shadowing-model").hidden = mode !== "shadowing" || !$("shadowing-support").checked;
});
$("learn-answer").addEventListener("click", () => {
  if (mode === "shadowing") return;
  showAnswer();
  answered = true;
  $("answer-input").disabled = true;
  $("check-answer").disabled = true;
  $("retry-answer").hidden = false;
  $("answer-feedback").textContent = "这次先学习，不计分。准备好后可点“再试一次”。";
});
$("retry-answer").addEventListener("click", () => { resetExerciseAnswer(); $("answer-input").focus(); });
$("dialogue-select").addEventListener("change", renderDialogues);
document.addEventListener("submit", checkLessonPractice);
document.addEventListener("input", (event) => {
  const id = event.target.dataset.introInput;
  if (!id) return;
  const result = introText(id);
  if (result) $("intro-model-" + id).textContent = result.text;
});
$("test-speech").addEventListener("click", () => speak("Hello. Welcome to your English class."));
$("stop-speech").addEventListener("click", stopSpeech);
$("export-progress").addEventListener("click", () => {
  if (!storageWarning) { learned = loadLearned(); scores = loadScores(); }
  $("progress-backup").value = JSON.stringify({ learned: [...learned], practice: scores });
  $("progress-backup").focus();
  $("progress-backup").select();
  toast("备份文字已生成，请复制并保存到自己的备忘录。");
});
$("import-progress").addEventListener("click", () => {
  let backup;
  try {
    backup = JSON.parse($("progress-backup").value);
    if (!backup || !Array.isArray(backup.learned) || !backup.practice || typeof backup.practice !== "object") throw new Error("Invalid backup");
  } catch { toast("备份格式不正确，请粘贴完整的进度备份文字。"); return; }
  withProgressLock(() => {
    if (!storageWarning) { learned = loadLearned(); scores = loadScores(); }
    backup.learned.filter((id) => wordMap.has(id)).forEach((id) => learned.add(id));
    for (const name of ["spelling", "dictation"]) {
      scores[name].attempts = Math.max(scores[name].attempts, validCount(backup.practice[name]?.attempts));
      scores[name].correct = Math.max(scores[name].correct, Math.min(validCount(backup.practice[name]?.correct), validCount(backup.practice[name]?.attempts)));
    }
    scores.shadowing = Math.max(scores.shadowing, validCount(backup.practice.shadowing));
    for (const [day, count] of Object.entries(backup.practice.daily || {})) if (/^\d{4}-\d{2}-\d{2}$/.test(day)) scores.daily[day] = Math.max(scores.daily[day] || 0, validCount(count));
    saveStored(STORAGE_KEYS.learned, [...learned]);
    saveStored(STORAGE_KEYS.practice, scores);
    updateProgress(); renderWords(); newExercise();
    toast("已合并恢复有效进度；现有进度也已保留。");
  });
});
$("home-word-count").textContent = `${WORDS.length} 个单词`;
$("home-sentence-count").textContent = `${SENTENCES.length} 条表达`;
$("sentence-count").textContent = `${SENTENCES.length} 条句子 / 短语 / 模板`;
$("dialogue-select").innerHTML = '<option value="all">全部场景</option>' + ALL_DIALOGUES.map((dialogue, index) => `<option value="${index}">${escapeHTML(dialogue.scene)}</option>`).join("");
createFilters("grammar-filters", "data-grammar-group", LESSONS);
renderGrammar();
renderDialogues();
renderMinimalPairs();
createFilters("word-filters", "data-word-group", WORDS);
createFilters("sentence-filters", "data-sentence-group", SENTENCES);
renderPhonetics();
renderWords();
renderSentences();
newExercise();
goToView(false);
registerOffline();
