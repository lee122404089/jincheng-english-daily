'use strict';

/* ==================== 基础工具 ==================== */
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DAY = 86400000;
function keyOf(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
const todayKey = () => keyOf(new Date());
function parseKey(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); }
function shiftKey(k, n) { const d = parseKey(k); d.setDate(d.getDate() + n); return keyOf(d); }
function weekdayCN(d) { return ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'][d.getDay()]; }
function mondayOf(k) { const d = parseKey(k); const w = d.getDay() || 7; d.setDate(d.getDate() - w + 1); return keyOf(d); }
function shuffle(arr, rnd) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor((rnd ? rnd() : Math.random()) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function makeRnd(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }; }
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._timer); t._timer = setTimeout(() => t.classList.remove('show'), 2400); }
function speak(text) {
  if (!state.settings.speak || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, '')); u.lang = 'en-US'; u.rate = .86;
  window.speechSynthesis.speak(u);
}
function modal(title, html, buttons) {
  const host = $('modalHost');
  host.innerHTML = `<div class="modal-mask"><div class="modal"><h3>${esc(title)}</h3><div>${html}</div>${buttons || '<button class="btn btn-block" data-modal-close>知道了</button>'}</div></div>`;
  host.querySelectorAll('[data-modal-close]').forEach(b => b.onclick = () => host.innerHTML = '');
  host.querySelector('.modal-mask').onclick = e => { if (e.target.classList.contains('modal-mask')) host.innerHTML = ''; };
}

/* ==================== 教材数据 ==================== */
const DATA = window.TEXTBOOK_DATA || {};
const BOOK_ORDER = ['7A', '7B', '8A', '8B', '9'];
const BOOKS = BOOK_ORDER.filter(b => DATA[b]);
const bookLabel = k => DATA[k] ? DATA[k].label : k;
function getSection(id) {
  if (!id) return null;
  const [book, u, s] = id.split('-');
  const unit = DATA[book] && DATA[book].units[Number(u) - 1];
  if (!unit) return null;
  const section = unit.sections[Number(s) - 1];
  if (!section) return null;
  return { book, unitIndex: Number(u) - 1, sectionIndex: Number(s) - 1, unit, section, id };
}
const LESSONS = [];
BOOKS.forEach(b => DATA[b].units.forEach((u, ui) => u.sections.forEach((s, si) => LESSONS.push({
  id: `${b}-${ui + 1}-${si + 1}`, label: `${bookLabel(b)} · ${u.name} · ${s.name}`, book: b, ui, si
}))));

/* ==================== 真实题库（练习册原题 / 山西中考真题） ==================== */
// 新人教版7A/7B已替换旧教材，剔除旧版7A/7B练习册题（编号与新课时重叠会串味），只保留新题和八九年级旧题
const LIANXI = (window.LIANXI_DATA || []).filter(q => {
  if (!q || !q.options || q.options.length < 3 || new Set(q.options.map(String)).size !== q.options.length) return false;
  const lesson = String(q.lesson || '');
  if (/^7[AB]-/.test(lesson) && !String(q.id).startsWith('new7a')) return false;
  return true;
});
const ZHENTI = (window.ZHENTI_DATA || []).filter(q => q.options && q.options.length >= 3 && new Set(q.options.map(String)).size === q.options.length);
// 真实填空题 & 课文原句听力题（新人教版七上同步练习/课文原句）
const FILL_Q = (window.FILL_DATA || []).filter(q => q && q.stem && q.answer != null);
const LISTEN_Q = (window.LISTEN_DATA || []).filter(q => q && q.sentence && q.word && q.sentence.toLowerCase().includes(String(q.word).toLowerCase()));
function realFillItem(raw, id) {
  return {
    id, type: 'blank', point: raw.point || '词汇填空', real: true,
    word: raw.answer, cn: raw.cn || '', pos: '', lessonId: raw.lesson,
    stem: esc(raw.stem), plainStem: raw.stem,
    hint: raw.hint || `根据提示填写（出处：${raw.source || '同步练习'}）`,
    answer: String(raw.answer),
    explanation: `答案：${raw.answer}。出处：${raw.source || '新人教版七上同步练习'}。`
  };
}
function realListenItem(raw, id) {
  const toks = raw.sentence.split(/\s+/).map(t => esc(t));
  const idx = toks.findIndex(t => t.replace(/[^A-Za-z]/g, '').toLowerCase() === String(raw.word).toLowerCase());
  if (idx >= 0) toks[idx] = '<span class="blank">______</span>';
  return {
    id, type: 'listening', point: raw.point || '课文原句听力', real: true,
    word: raw.word, cn: raw.cn || '', pos: '', lessonId: raw.lesson,
    stem: toks.join(' '), plainStem: raw.sentence,
    hint: `🔊 点喇叭听句子，写出空格处的单词`,
    answer: String(raw.word), audioText: raw.sentence,
    explanation: `原句：“${raw.sentence}”。空格处是 “${raw.word}”（${raw.cn || ''}）。出处：${raw.source || '课文原句'}。`
  };
}
// 把真实题转换成统一题目对象；保留原始出处用于讲解
function realChoice(raw, id, lessonId) {
  const options = raw.options.map(String);
  const answer = options[raw.answer];
  const isZhenti = !!raw.year;
  const src = isZhenti ? `${raw.year}年山西中考真题` : (raw.source || '教材配套练习册原题');
  return {
    id, type: 'choice', point: raw.point || '本课语法', word: '', cn: '', pos: '', lessonId,
    stem: esc(raw.stem), plainStem: raw.stem,
    hint: `【${src}】${isZhenti ? '中考真题 · ' : '练习册原题 · '}${raw.point || ''}`,
    options, answerIndex: raw.answer, answer,
    explanation: `出处：${src}。考点：${raw.point || '词汇语法'}。${raw.note ? esc(raw.note) : ''}${raw.grammar ? ' ' + esc(raw.grammar) + '。' : ''}`,
    source: src, real: true
  };
}
// 按课时取真实题，优先本节 → 同单元 → 同册 → 山西中考真题（按册次匹配）
function realChoicePool(lessonId, count, rnd) {
  const info = getSection(lessonId);
  if (!info) return [];
  const unitPrefix = `${info.book}-${info.unitIndex + 1}-`;
  const sameSection = LIANXI.filter(q => q.lesson === lessonId && q.options.length === 4);
  const sameUnit = LIANXI.filter(q => String(q.lesson || '').startsWith(unitPrefix) && q.lesson !== lessonId && q.options.length === 4);
  const sameBook = LIANXI.filter(q => (q.lesson || '').startsWith(info.book + '-') && !(q.lesson || '').startsWith(unitPrefix) && q.options.length === 4);
  const zt = ZHENTI.filter(q => q.bookHint === info.book && q.options.length >= 3);
  const out = [];
  const add = (list, limit) => shuffle(list, rnd).slice(0, Math.max(0, limit - out.length)).forEach(q => {
    if (!out.some(o => o.id === q.id)) out.push(q);
  });
  add(sameSection, Math.min(4, count));
  add(sameUnit, Math.min(7, count));
  add(sameBook, count);
  add(zt, count);
  return out.slice(0, count);
}

/* ==================== 本地状态 ==================== */
const STORE_KEY = 'jcedu_offline_v1';
function defaultState() {
  return {
    startDate: todayKey(),
    // 教学进度：新人教版（2025）12月初约学到 Unit 5 Fun Clubs（新目录第8单元，索引7）
    pace: { fromDate: todayKey(), fromIndex: 7, perWeek: 3 },
    settings: { book: '7A', unit: 7, section: 0, speak: true, wrongFirst: true, reviewScope: 'semester' },
    days: {}, answers: [], wrongs: [], keyWords: {}, masteredWords: {}, practiceCount: {}
  };
}
let state;
function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const s = JSON.parse(raw), d = defaultState();
    return Object.assign(d, s, {
      settings: Object.assign(d.settings, s.settings || {}),
      pace: Object.assign(d.pace, s.pace || {})
    });
  } catch (e) { return defaultState(); }
}
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { toast('保存失败，请导出备份'); } }
function currentLessonId() { const s = state.settings; return `${s.book}-${s.unit + 1}-${s.section + 1}`; }

/* ===== 教学进度自动推进 ===== */
// 按起始日期和每周推进课时数，算出"今天应该学到哪个课时"
function expectedIndex() {
  const p = state.pace || defaultState().pace;
  const days = Math.max(0, Math.floor((Date.now() - parseKey(p.fromDate).getTime()) / DAY));
  const advance = Math.floor(days / 7 * (p.perWeek || 3));
  return Math.min(p.fromIndex + advance, LESSONS.length - 1);
}
function expectedLesson() { return LESSONS[expectedIndex()]; }
function currentIndex() { const id = currentLessonId(); const i = LESSONS.findIndex(l => l.id === id); return i < 0 ? 0 : i; }
function lagCount() { return Math.max(0, expectedIndex() - currentIndex()); }
// 漏做天数：从进度起始日到现在，应做的日子里没完成练习的天数（真正的压力指标）
function missedDays() {
  const p = state.pace || defaultState().pace;
  const start = parseKey(p.fromDate);
  let missed = 0, total = 0;
  for (let d = new Date(start); d <= new Date(); d.setDate(d.getDate() + 1)) {
    if (keyOf(d) < p.fromDate) continue;
    total++;
    if (dayStatus(keyOf(d)) !== 'done') missed++;
  }
  return { missed, total, rate: total ? Math.round((total - missed) / total * 100) : 100 };
}
// 把当前课时推进到应学课时（用于开始练习时自动追上进度）
function syncLessonToExpected() {
  const target = expectedLesson(); if (!target) return false;
  const s = state.settings;
  if (s.book === target.book && s.unit === target.ui && s.section === target.si) return false;
  s.book = target.book; s.unit = target.ui; s.section = target.si;
  save();
  return true;
}
function freshDay(k) { return { choice: 0, blank: 0, dictation: 0, total: 0, correct: 0, lessons: {} }; }
function dayOf(k) { if (!state.days[k]) state.days[k] = freshDay(k); return state.days[k]; }
function dayStatus(k, mode) {
  const d = state.days[k];
  if (!d || !d.total) return 'none';
  const goal = mode === 'review' ? 20 : 20;
  if (d.total >= goal && d.choice >= 10 && d.blank >= 10) return 'done';
  return 'partial';
}
function canFinishToday() { const d = state.days[todayKey()] || freshDay(todayKey()); return d.choice >= 10 && d.blank >= 10; }
function streakDays() {
  let n = 0, k = todayKey();
  for (let i = 0; i < 3660; i++) {
    if (dayStatus(k) === 'done') { n++; k = shiftKey(k, -1); }
    else if (i === 0 && dayStatus(k) === 'partial') { k = shiftKey(k, -1); }
    else break;
  }
  return n;
}

/* 重点单词 */
function addKeyWord(word, info, correct) {
  const k = String(word || '').toLowerCase().trim(); if (!k) return;
  if (!state.keyWords[k]) state.keyWords[k] = {
    word: k, cn: info.cn || '', pos: info.pos || '', lessonId: info.lessonId || '',
    streak: 0, wrong: 0, right: 0, added: Date.now()
  };
  const w = state.keyWords[k];
  if (!correct) { w.wrong++; w.streak = 0; w.cn = info.cn || w.cn; w.pos = info.pos || w.pos; }
  else w.right++;
}
function markKeyWordWritten(word, correct) {
  const k = String(word || '').toLowerCase().trim(); const w = state.keyWords[k];
  if (!w) return false;
  if (correct) {
    w.streak = (w.streak || 0) + 1; w.right++;
    if (w.streak >= 5) {
      state.masteredWords[k] = { word: w.word, cn: w.cn, at: Date.now(), times: 5 };
      delete state.keyWords[k];
      return true;
    }
  } else { w.streak = 0; w.wrong++; }
  return false;
}

/* ==================== 出题引擎 ==================== */
const FUNCTION_GROUPS = [
  ['am', 'is', 'are', 'was', 'were', 'be'],
  ['do', 'does', 'did', 'done', 'doing'],
  ['have', 'has', 'had', 'having'],
  ['can', 'could', 'will', 'would', 'should', 'may', 'must'],
  ['in', 'on', 'at', 'for', 'with', 'by', 'of', 'to', 'from'],
  ['a', 'an', 'the', 'this', 'that', 'these', 'those'],
  ['and', 'but', 'or', 'so', 'because']
];
function posGroup(w) { const p = (w.pos || '').replace('.', ''); return ['n', 'v', 'adj', 'adv', 'pron', 'prep', 'num'].includes(p) ? p : 'other'; }
function distractors(words, target, count, rnd) {
  const pool = words.filter(w => w.w.toLowerCase() !== String(target.w).toLowerCase() && w.cn !== target.cn);
  const same = pool.filter(w => posGroup(w) === posGroup(target));
  const near = pool.filter(w => String(w.w)[0] === String(target.w)[0]);
  const chosen = [];
  const push = arr => arr.forEach(w => {
    if (chosen.length >= count) return;
    if (chosen.some(c => c.cn === w.cn || c.w.toLowerCase() === w.w.toLowerCase())) return;
    chosen.push(w);
  });
  push(shuffle(same, rnd)); push(shuffle(near, rnd)); push(shuffle(pool, rnd));
  return chosen.slice(0, count);
}
function sentenceFor(word, rnd) {
  const p = posGroup(word);
  const t = {
    n: ['I can see a ___ in the picture.', 'This is my ___.', 'Do you have a ___?', 'Look at the ___ on the desk.', 'We have a new ___ today.'],
    v: ['I want to ___ now.', 'Can you ___ it?', "Let's ___ together.", 'Please ___ after me.', 'He likes to ___ very much.'],
    adj: ['The story is very ___.', 'She is a ___ girl.', 'It looks ___ today.', 'This book is ___.', 'We feel ___ about it.'],
    adv: ['He runs very ___.', 'Please speak ___.', 'She sings ___.', 'They work ___ every day.'],
    pron: ['___ is my friend.', 'I like ___ very much.', 'Can ___ help me?'],
    prep: ['The book is ___ the desk.', 'We go to school ___ Monday.', "It's ___ the room."],
    num: ['I have ___ pencils.', 'There are ___ students here.'],
    other: ['Today we learn the word ___.', 'The word ___ is important.']
  }[p] || ['Today we learn the word ___.'];
  return t[Math.floor((rnd ? rnd() : Math.random()) * t.length)];
}
function grammarQuestion(grammars, rnd) {
  if (!grammars || !grammars.length) return null;
  const g = grammars[Math.floor(rnd() * grammars.length)];
  const exs = (g.examples || []).filter(Boolean); if (!exs.length) return null;
  const ex = exs[Math.floor(rnd() * exs.length)];
  for (const group of shuffle(FUNCTION_GROUPS, rnd)) {
    const found = group.find(x => new RegExp('\\b' + x + '\\b', 'i').test(ex)); if (!found) continue;
    let opts = shuffle([found, ...group.filter(x => x !== found)].slice(0, 4), rnd);
    if (!opts.includes(found)) opts[0] = found;
    return {
      type: 'choice', point: '本课语法', grammarName: g.name,
      stem: esc(ex.replace(new RegExp('\\b' + found + '\\b', 'i'), '______')),
      plainStem: ex, hint: `考点：${g.name} —— ${g.note || ''}`,
      options: opts, answerIndex: opts.indexOf(found), answer: found,
      explanation: `本题考查「${g.name}」：${g.note || ''}。完整句子：${ex}`
    };
  }
  return null;
}

function wordChoice(target, words, rnd, id, lessonId, withSyntax) {
  const ds = distractors(words, target, 3, rnd);
  const opts = shuffle([target, ...ds], rnd);
  if (withSyntax) {
    const tmpl = sentenceFor(target, rnd);
    return {
      id, type: 'choice', point: '单词搭配', word: target.w, cn: target.cn, pos: target.pos, lessonId,
      stem: tmpl.replace('___', '<span class="blank">______</span>'), plainStem: tmpl.replace('___', target.w),
      hint: `提示：${target.cn}（${target.pos || ''}）`, options: opts.map(o => o.w),
      answerIndex: opts.indexOf(target), answer: target.w,
      explanation: `“${target.w}”意为“${target.cn}”。完整句子：${tmpl.replace('___', target.w)}。干扰项为本单元易混词。`
    };
  }
  return {
    id, type: 'choice', point: '单词词义', word: target.w, cn: target.cn, pos: target.pos, lessonId,
    stem: `单词 “<b>${esc(target.w)}</b>” 的中文意思是？`, plainStem: target.w,
    hint: `本课生词 · ${target.pos || ''}`, options: opts.map(o => `${o.cn}（${o.pos || ''}）`),
    answerIndex: opts.indexOf(target), answer: `${target.cn}（${target.pos || ''}）`,
    explanation: `“${target.w}”意为“${target.cn}”，词性 ${target.pos || '—'}。选项取自本课及本单元词汇。`
  };
}
function wordBlank(target, rnd, id, lessonId) {
  const tmpl = sentenceFor(target, rnd);
  const word = String(target.w);
  const posMap = { 'n': '名词', 'v': '动词', 'adj': '形容词', 'adv': '副词', 'pron': '代词', 'prep': '介词', 'num': '数词', 'interj': '感叹词' };
  const p = (target.pos || '').replace('.', '');
  const posCN = posMap[p] || target.pos || '单词';
  // 中文提示填空：给中文意思和词性，不给首字母，学生自己想出英文单词
  return {
    id, type: 'blank', point: '单词拼写', word: target.w, cn: target.cn, pos: target.pos, lessonId,
    stem: tmpl.replace('___', '<span class="blank">?</span>'), plainStem: tmpl.replace('___', word),
    hint: `填入中文意思为「${esc(target.cn)}」的${posCN}（想不起来的词已进重点单词本）`,
    answer: word,
    explanation: `正确答案是 “${word}”（${target.cn}，${posCN}）。完整句子：${tmpl.replace('___', word)}。`
  };
}
function wordDictation(target, id, lessonId, fromKey) {
  return {
    id, type: 'dictation', point: '单词拼写', word: target.w, cn: target.cn, pos: target.pos, lessonId,
    stem: `请默写：<b>${esc(target.cn)}</b>`, plainStem: target.w,
    hint: `词性：${target.pos || '—'} · 输入英文单词`, answer: target.w, fromKey: !!fromKey,
    explanation: `“${target.cn}”对应 “${target.w}”。注意拼写与大小写。`
  };
}

// 听力题：朗读核心句，学生听后写出句中的核心词
function buildListening(info, seed, count) {
  const rnd = makeRnd(seed + 7777);
  const words = (info.section.words || []).filter(w => w && w.w && /^[A-Za-z]/.test(w.w));
  const grammars = info.section.grammar || [];
  const items = [];
  // 优先用语法例句里出现的生词
  const sentences = [];
  grammars.forEach(g => (g.examples || []).forEach(ex => { if (ex && ex.split(' ').length >= 3) sentences.push(ex); }));
  (info.section.keySentences || []).forEach(s => { if (s && s.split(' ').length >= 3) sentences.push(s); });
  sentences.forEach(sent => {
    const tokens = sent.split(/\s+/);
    tokens.forEach((t, i) => {
      const clean = t.replace(/[^A-Za-z]/g, '').toLowerCase();
      const w = words.find(x => x.w.toLowerCase() === clean);
      if (w && clean.length >= 2) items.push({ sentence: sent, index: i, word: w.w, cn: w.cn, pos: w.pos });
    });
  });
  // 例句不足时，用词库生词按句型生成句子（保证每题都有可听的句子）
  const used = new Set(items.map(it => it.word.toLowerCase()));
  shuffle(words.filter(w => !used.has(w.w.toLowerCase())), rnd).forEach(w => {
    if (items.length >= count * 2) return;
    const tmpl = sentenceFor(w, rnd); // 含 ___ 的模板
    const sent = tmpl.replace('___', w.w);
    const idx = sent.split(/\s+/).findIndex(t => t.replace(/[^A-Za-z]/g, '').toLowerCase() === w.w.toLowerCase());
    if (idx >= 0) items.push({ sentence: sent, index: idx, word: w.w, cn: w.cn, pos: w.pos });
  });
  if (!items.length) return [];
  // 去重（同一单词只出一次），随机取 count 题
  const seen = new Set(), picked = [];
  shuffle(items, rnd).forEach(it => {
    if (picked.length >= count) return;
    const k = it.word.toLowerCase();
    if (seen.has(k)) return;
    seen.add(k); picked.push(it);
  });
  return picked.map((it, i) => {
    const tokens = it.sentence.split(/\s+/).map(t => esc(t));
    tokens[it.index] = '<span class="blank">______</span>';
    return {
      id: 'ls' + i + '-' + seed, type: 'listening', point: '听力填空', lessonId: info.id,
      word: it.word, cn: it.cn, pos: it.pos,
      stem: tokens.join(' '), plainStem: it.sentence,
      hint: `🔊 点喇叭听句子，写出空格处的单词`,
      answer: it.word, audioText: it.sentence,
      explanation: `听到的句子是：“${it.sentence}”。空格处是 “${it.word}”（${it.cn}）。`
    };
  });
}

function buildDaily(info, seed) {
  const rnd = makeRnd(seed);
  const semester = (state.settings.reviewScope || 'semester') === 'semester';
  // 本学期模式：汇总 7A 全部课时的词、语法、听力句，随机出题
  let scopeInfos = [info], words = (info.section.words || []).slice(), grammars = (info.section.grammar || []).slice();
  if (semester) {
    const book = DATA['7A'];
    if (book) {
      scopeInfos = [];
      book.units.forEach((u, ui) => u.sections.forEach((s, si) => {
        scopeInfos.push({ id: `7A-${ui + 1}-${si + 1}`, book: '7A', ui, si, unit: u, section: s });
        (s.words || []).forEach(w => words.push(w));
        (s.grammar || []).forEach(g => grammars.push(g));
      }));
    }
  }
  if (!words.length) return [];
  const qs = [];
  // 10 道单项选择：优先教材练习册原题 / 山西中考真题（本学期全部课时），不足时用语法点补全
  const real = [];
  const seen = new Set();
  scopeInfos.forEach(li => realChoicePool(li.id, 8, rnd).forEach(q => { if (!seen.has(q.id)) { seen.add(q.id); real.push(q); } }));
  const realPicked = shuffle(real, rnd).slice(0, 10);
  realPicked.forEach((raw, i) => qs.push(realChoice(raw, 'c' + i + '-' + seed, raw.lesson || info.id)));
  const picked = shuffle(words, rnd).slice(0, 10 - realPicked.length);
  picked.forEach((w, i) => {
    const gq = grammars.length && i % 2 === 0 ? grammarQuestion(grammars, rnd) : null;
    if (gq) { gq.id = 'cg' + i + '-' + seed; qs.push(gq); }
    else qs.push(wordChoice(w, words, rnd, 'c' + i + '-' + seed, info.id, true));
  });
  // 10 道填空：优先真实同步练习填空题，重点错词穿插
  const realFills = shuffle(FILL_Q, rnd).slice(0, 10);
  realFills.forEach((raw, i) => qs.push(realFillItem(raw, 'b' + i + '-' + seed)));
  const remain = 10 - realFills.length;
  if (remain > 0) {
    const keys = keyWordTargets().slice(0, 3).map(k => ({ w: k.w, cn: k.cn, pos: k.pos }));
    const used = new Set(keys.map(k => k.w.toLowerCase()));
    const pool = shuffle(words.filter(w => !used.has(w.w.toLowerCase())), rnd);
    [...keys, ...pool].slice(0, remain).forEach((w, i) => qs.push(wordBlank(w, rnd, 'bg' + i + '-' + seed, info.id)));
  }
  // 5 道听力：用真实课文原句（120句语料），去重
  shuffle(LISTEN_Q, rnd).slice(0, 5).forEach((raw, i) => qs.push(realListenItem(raw, 'ls' + i + '-' + seed)));
  return qs;
}

function keyWordTargets() {
  return Object.values(state.keyWords).map(k => ({
    w: k.word, cn: k.cn, pos: k.pos, lessonId: k.lessonId,
    priority: k.streak * 1 + k.wrong * 3 + (k.next <= Date.now() ? 2 : 0), next: k.next || 0
  })).sort((a, b) => b.priority - a.priority);
}
function buildDictation(lessonId, seed, onlyKey) {
  const rnd = makeRnd(seed);
  const info = getSection(lessonId), all = info ? (info.section.words || []) : [];
  const keys = keyWordTargets();
  const picked = [];
  const addKey = (list, limit) => {
    for (const k of list) {
      if (picked.length >= limit) break;
      if (picked.some(p => p.w.toLowerCase() === k.w.toLowerCase())) continue;
      let obj = all.find(w => w.w.toLowerCase() === k.w.toLowerCase());
      if (!obj && k.lessonId) { const o = getSection(k.lessonId); if (o) obj = (o.section.words || []).find(w => w.w.toLowerCase() === k.w.toLowerCase()); }
      if (!obj) obj = { w: k.w, cn: k.cn, pos: k.pos };
      picked.push(obj);
    }
  };
  if (state.settings.wrongFirst) addKey(keys, 10);
  const rest = shuffle(all.filter(w => !picked.some(p => p.w.toLowerCase() === w.w.toLowerCase())), rnd);
  rest.slice(0, 10 - picked.length).forEach(w => picked.push(w));
  if (onlyKey) return picked.slice(0, 10).map((w, i) => wordDictation(w, 'kd' + i + '-' + seed, w.lessonId || lessonId, true));
  return picked.slice(0, 10).map((w, i) => wordDictation(w, 'd' + i + '-' + seed, lessonId, i < keys.length));
}

/* 周末复习：本周核心单词 + 语法 + 核心句子 */
function weekLessons() {
  const mon = mondayOf(todayKey()), sun = shiftKey(mon, 6), set = {};
  Object.keys(state.days).forEach(k => {
    if (k >= mon && k <= sun && state.days[k].total) Object.keys(state.days[k].lessons || {}).forEach(id => set[id] = true);
  });
  const ids = Object.keys(set);
  if (!ids.length && state.days[todayKey()] && state.days[todayKey()].lessons) Object.keys(state.days[todayKey()].lessons).forEach(id => set[id] = true);
  return Object.keys(set);
}
function weekMaterial() {
  const words = [], grammars = [], sentences = [];
  weekLessons().forEach(id => {
    const info = getSection(id); if (!info) return;
    (info.section.words || []).forEach(w => { if (!words.some(x => x.w.toLowerCase() === w.w.toLowerCase())) words.push(w); });
    (info.section.grammar || []).forEach(g => { if (!grammars.some(x => x.name === g.name)) grammars.push(g); (g.examples || []).forEach(e => { if (e && !sentences.includes(e)) sentences.push(e); }); });
  });
  return { words, grammars, sentences };
}
function buildReview(seed) {
  const rnd = makeRnd(seed), { words, grammars, sentences } = weekMaterial();
  if (!words.length && !grammars.length) return [];
  const qs = [], pool = words.length ? words : [{ w: 'study', cn: '学习', pos: 'v.' }];
  // 10 选择：优先本周课时对应的练习册/中考真题，再用语法点补全
  const real = [];
  const seen = new Set();
  weekLessons().forEach(lid => realChoicePool(lid, 6, rnd).forEach(q => { if (!seen.has(q.id)) { seen.add(q.id); real.push(q); } }));
  shuffle(real, rnd).slice(0, 10).forEach((raw, i) => qs.push(realChoice(raw, 'rc' + i + '-' + seed, currentLessonId())));
  const need = 10 - qs.length;
  for (let i = 0; i < need; i++) {
    const gq = grammars.length ? grammarQuestion(grammars, rnd) : null;
    if (gq) { gq.id = 'rcg' + i + '-' + seed; qs.push(gq); }
    else qs.push(wordChoice(shuffle(pool, rnd)[0], pool, rnd, 'rc' + i + '-' + seed, currentLessonId(), true));
  }
  // 10 填空：本周核心单词 + 核心句子挖空，重点错词优先
  const keys = keyWordTargets().slice(0, 3).map(k => ({ w: k.w, cn: k.cn, pos: k.pos }));
  const used = new Set(keys.map(k => k.w.toLowerCase()));
  const fillPool = shuffle(pool.filter(w => !used.has(w.w.toLowerCase())), rnd);
  [...keys, ...fillPool].slice(0, 10).forEach((w, i) => qs.push(wordBlank(w, rnd, 'rb' + i + '-' + seed, currentLessonId())));
  // 5 道听力：真实课文原句（与每日练习一致）
  shuffle(LISTEN_Q, rnd).slice(0, 5).forEach((raw, i) => qs.push(realListenItem(raw, 'rls' + i + '-' + seed)));
  return qs;
}
function buildWrongPractice(seed) {
  const rnd = makeRnd(seed), pool = state.wrongs.filter(w => !w.mastered && !w.dismissed);
  if (!pool.length) return [];
  return shuffle(pool, rnd).slice(0, 20).map((w, i) => {
    if (w.type === 'choice' && w.options && w.options.length === 4) return {
      id: 'r' + i + '-' + seed, type: 'choice', point: w.point || '错题重练', word: w.word, cn: w.cn,
      stem: w.stem, plainStem: w.plainStem || w.word, hint: w.hint || '错题重练',
      options: w.options, answerIndex: typeof w.answerIndex === 'number' ? w.answerIndex : w.options.indexOf(w.answer),
      answer: w.answer, explanation: w.explanation || `正确答案：${w.answer}`, lessonId: w.lessonId, originWrongId: w.id
    };
    return {
      id: 'r' + i + '-' + seed, type: w.type === 'blank' ? 'blank' : 'dictation', point: '错题重练',
      word: w.word, cn: w.cn, stem: w.type === 'blank' ? (w.stem || `填入：${esc(w.cn)}`) : `请默写：<b>${esc(w.cn)}</b>`,
      plainStem: w.plainStem || w.word, hint: `词性：${w.pos || '—'} · 输入英文单词`, answer: w.answer,
      explanation: w.explanation || `正确答案：${w.answer}`, lessonId: w.lessonId, originWrongId: w.id, fromKey: true
    };
  });
}

/* ==================== 鼓励教育文案 ==================== */
const CHILD_NAME = '李羽墨';
const PRAISE = ['太棒了，羽墨！', '答对啦，真厉害！', '很好，继续保持！', '羽墨越来越熟练了！', '完全正确，给你点赞！', '这一步做得很漂亮！', '你的努力有回报啦！', '真是个细心的孩子！'];
const ENCOURAGE = ['没关系，羽墨，我们再想想～', '这一题有点难，看一下解析就懂啦！', '错了不要紧，学会就是进步！', '别着急，慢慢来，你一定可以！', '这个单词记住了，下次就会啦！', '每个人都会错，错了才学到新东西～'];
function pick(arr, seed) { return arr[Math.floor(((seed || Date.now()) % 997) / 997 * arr.length)] || arr[0]; }
function praiseFor(q, n) { return pick(PRAISE, (n + 1) * 37 + (q ? q.length : 0)); }
function encourageFor(n) { return pick(ENCOURAGE, (n + 1) * 53); }
function summaryWord(rate) {
  if (rate >= 95) return '羽墨，你今天太出色了！几乎全对，给你一颗大星星！';
  if (rate >= 80) return '做得很好，羽墨！只差一点点就更完美啦，继续加油！';
  if (rate >= 60) return '羽墨今天认真完成后半段很棒！把错题再看一遍，明天会更好！';
  return '羽墨，今天有点辛苦吧？没关系，错题我们都记下来了，慢慢来，你一直在进步！';
}

/* ==================== 答题流程 ==================== */
let quiz = null;
function startQuiz(mode) {
  const seed = Date.now() % 2147483647;
  let questions = [], title = '';
  if (mode === 'daily') {
    const info = getSection(currentLessonId()); if (!info) return toast('课时不存在，请在设置中重新选择');
    questions = buildDaily(info, seed);
    title = `${bookLabel(info.book)} · ${info.unit.name} · ${info.section.name}`;
  } else if (mode === 'dictation') { questions = buildDictation(currentLessonId(), seed, false); title = '单词默写 · 10 个'; }
  else if (mode === 'keywords') { questions = buildDictation(currentLessonId(), seed, true); title = '重点单词默写'; }
  else if (mode === 'review') { questions = buildReview(seed); title = '周末复习 · 本周核心内容'; }
  else if (mode === 'wrong') { questions = buildWrongPractice(seed); title = '错题重练'; if (!questions.length) return toast('错题本是空的'); }
  if (!questions.length) return toast(mode === 'review' ? '本周还没有练习记录，先完成几天任务再来复习' : '本课时暂无题目');
  quiz = { mode, title, questions, idx: 0, results: [], seed };
  showView('home'); $('homeNormal').hidden = true; $('quizArea').hidden = false;
  renderQuestion(); window.scrollTo(0, 0);
}
function renderQuestion() {
  const q = quiz.questions[quiz.idx], total = quiz.questions.length;
  const typeName = q.type === 'choice' ? '单项选择题' : q.type === 'blank' ? '单词填空' : q.type === 'listening' ? '听力填空' : '单词默写';
  let body;
  if (q.type === 'choice') body = `<div class="options">${q.options.map((o, i) => `<button class="option" data-opt="${i}"><span class="letter">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
  else if (q.type === 'listening') {
    body = `<div class="listen-box">
      <button class="listen-play" id="listenPlay">🔊 点击听句子</button>
      <div class="listen-tip">可以点喇叭反复听，听清后写出空格里的单词</div>
    </div>
    <input class="answer-input" id="answerInput" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="写出听到的单词…"><div style="font-size:12px;color:var(--ink-3);margin-top:8px">区分大小写，按课本拼写</div>`;
  }
  else body = `<input class="answer-input" id="answerInput" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="输入英文单词…"><div style="font-size:12px;color:var(--ink-3);margin-top:8px">区分大小写，按课本拼写</div>`;
  $('quizArea').innerHTML = `
    <div class="quiz-head"><button class="back" id="quizExit">✕</button>
      <div class="progress-wrap"><div class="progress-top"><span>${esc(quiz.title)}</span><span>${quiz.idx + 1} / ${total}</span></div>
      <div class="progress-bar"><i style="width:${quiz.idx / total * 100}%"></i></div></div></div>
    <div class="q-card">
      <div class="q-type"><span class="q-index">第 ${quiz.idx + 1} 题</span><span class="tag ${q.fromKey ? 'tag-amber' : 'tag-blue'}">${typeName}</span><span class="tag tag-gray">${esc(q.point || '词汇')}</span>
        ${q.word ? `<button class="speaker" id="speakBtn" title="听读音">🔊</button>` : ''}</div>
      <div class="q-stem">${q.stem}</div><div class="q-hint">${q.hint || ''}</div>
      <div id="answerArea">${body}</div><div class="q-actions" id="qActions">
        ${q.type === 'choice' ? '' : '<button class="btn" id="submitAnswer">提交答案</button>'}</div>
      <div id="feedbackHost"></div></div>`;
  $('quizExit').onclick = () => { if (confirm('退出本次练习？当前进度不会保存。')) { quiz = null; renderHome(); } };
  const sp = $('speakBtn'); if (sp) sp.onclick = () => speak(q.word || q.plainStem);
  if (q.type === 'listening') {
    const play = () => speak(q.audioText || q.plainStem);
    const pb = $('listenPlay'); if (pb) pb.onclick = play;
    setTimeout(play, 350); // 进入题目自动朗读一次
  }
  if (q.type === 'choice') $('answerArea').querySelectorAll('.option').forEach(b => b.onclick = () => submitAnswer(Number(b.dataset.opt)));
  else {
    const input = $('answerInput'); setTimeout(() => input.focus(), 80);
    input.onkeydown = e => { if (e.key === 'Enter') submitAnswer(input.value); };
    $('submitAnswer').onclick = () => submitAnswer(input.value);
  }
}
function submitAnswer(value) {
  if (quiz.done) return;
  const q = quiz.questions[quiz.idx];
  const correct = q.type === 'choice' ? value === q.answerIndex : String(value).trim() === q.answer;
  let userAnswer;
  if (q.type === 'choice') {
    userAnswer = q.options[value];
    document.querySelectorAll('.option').forEach((b, i) => { b.disabled = true; if (i === q.answerIndex) b.classList.add('correct'); else if (i === value) b.classList.add('wrong'); });
  } else { userAnswer = String(value).trim(); const input = $('answerInput'); input.disabled = true; input.classList.add(correct ? 'correct' : 'wrong'); }

  const lid = q.lessonId || currentLessonId();
  const rec = { ts: Date.now(), date: todayKey(), lessonId: lid, type: q.type, word: q.word || q.answer, cn: q.cn, point: q.point, correct, userAnswer, answer: q.answer };
  quiz.results.push(rec); state.answers.push(rec);
  if (state.answers.length > 3000) state.answers = state.answers.slice(-2000);

  const d = dayOf(todayKey()); d.total++; if (correct) d.correct++;
  if (d[q.type] != null) d[q.type]++;
  d.lessons[lid] = true;

  let promoted = false;
  if (q.word) {
    if (!correct) addKeyWord(q.word, { cn: q.cn, pos: q.pos, lessonId: lid }, false);
    else if (q.type === 'blank' || q.type === 'dictation') promoted = markKeyWordWritten(q.word, true);
  }
  if (!correct) {
    state.wrongs.unshift({
      id: 'w' + Date.now() + Math.floor(Math.random() * 1000), ts: Date.now(), date: todayKey(),
      lessonId: lid, type: q.type, word: q.word || q.answer, cn: q.cn, pos: q.pos,
      stem: q.stem, plainStem: q.plainStem, hint: q.hint, options: q.options, answerIndex: q.answerIndex,
      answer: q.answer, userAnswer, point: q.point, grammarName: q.grammarName, explanation: q.explanation, mastered: false
    });
  } else if (q.originWrongId) {
    const o = state.wrongs.find(w => w.id === q.originWrongId); if (o) o.mastered = true;
  }
  save();

  let extra = promoted ? `<div class="kv" style="color:var(--green);font-weight:700">🎉 “${esc(q.word)}” 连续写对 5 次，从重点单词里毕业啦！</div>` : '';
  const streakInfo = !correct && q.word ? `<div class="kv" style="color:var(--amber)">“${esc(q.word)}” 已加入重点单词，以后还会再练到，连续写对 5 次就能毕业</div>` : '';
  if (correct) {
    // 答对：显示简短表扬（含强化进度）后自动进入下一题
    $('feedbackHost').innerHTML = `<div class="feedback ok"><div class="fb-title">⭐ ${praiseFor(q, quiz.idx)}</div>${extra}</div>`;
    $('qActions').innerHTML = '';
    quiz.locked = true;
    setTimeout(() => { if (quiz && quiz.locked && quiz.done !== true) { quiz.locked = false; nextQuestion(); } }, 750);
    return;
  }
  // 答错：停留并显示完整解析，等孩子看完再点下一题
  $('feedbackHost').innerHTML = `<div class="feedback no"><div class="fb-title">💪 ${encourageFor(quiz.idx)}</div><div class="kv"><b>你的答案：</b>${esc(userAnswer || '（未作答）')}</div><div class="kv"><b>正确答案：</b>${esc(q.answer)}</div><div class="kv"><b>考点：</b>${esc(q.point || '词汇')}${q.grammarName ? ' · ' + esc(q.grammarName) : ''}</div><div class="kv">${q.explanation || ''}</div>${streakInfo}</div>`
    + `<div class="q-actions"><button class="btn" id="nextBtn">${quiz.idx === quiz.questions.length - 1 ? '看看今天的表现 🌟' : '下一题 →'}</button></div>`;
  $('nextBtn').onclick = nextQuestion; $('qActions').innerHTML = '';
  setTimeout(() => $('nextBtn').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
}
function nextQuestion() { if (quiz.idx < quiz.questions.length - 1) { quiz.idx++; renderQuestion(); window.scrollTo(0, 0); } else finishQuiz();
}
function finishQuiz() {
  quiz.done = true;
  const results = quiz.results, right = results.filter(r => r.correct).length, rate = Math.round(right / results.length * 100);
  const wrongs = results.filter(r => !r.correct), rwords = [...new Set(wrongs.map(r => r.word).filter(Boolean))];
  const d = dayOf(todayKey()), done = dayStatus(todayKey()) === 'done';
  const title = { daily: '今日练习', dictation: '单词默写', keywords: '重点单词默写', review: '周末复习', wrong: '错题重练' }[quiz.mode] || '练习';
  // 考点分类统计
  const byPoint = {};
  results.forEach(r => { const p = r.point || '词汇'; if (!byPoint[p]) byPoint[p] = { t: 0, r: 0 }; byPoint[p].t++; if (r.correct) byPoint[p].r++; });
  const pointRows = Object.keys(byPoint).map(p => `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px dashed var(--line);font-size:13px"><span>${esc(p)}</span><b style="color:${byPoint[p].r === byPoint[p].t ? 'var(--green)' : 'var(--amber)'}">${byPoint[p].r}/${byPoint[p].t}</b></div>`).join('');
  const stars = rate >= 95 ? 5 : rate >= 80 ? 4 : rate >= 60 ? 3 : 2;
  const realCount = results.filter(r => r.source).length;
  $('quizArea').innerHTML = `
    <div class="quiz-head"><button class="back" id="summaryExit">✕</button><div class="progress-wrap"><div class="progress-top"><span>${CHILD_NAME}的练习小结</span><span>${todayKey()}</span></div><div class="progress-bar"><i style="width:100%"></i></div></div></div>
    <div class="card summary-hero">
      <div style="font-size:34px;line-height:1">${'⭐'.repeat(stars)}</div>
      <div class="rate" style="margin-top:8px">${rate}<small>%</small></div>
      <p>${right} / ${results.length} 题正确 · ${title}</p>
      <div class="tip-line" style="text-align:left;margin-top:14px">${summaryWord(rate)}</div>
      ${done ? '<div class="tag tag-green" style="margin-top:10px">✓ 今天的任务完成啦</div>' : `<div style="font-size:12px;color:var(--ink-3);margin-top:8px">今日进度：选择 ${d.choice}/10 · 填词 ${d.blank}/10（再做 ${Math.max(0, 10 - d.blank)} 道填词就完成今日任务）</div>`}
    </div>
    <div class="card"><div class="card-title">📊 考点掌握情况</div>${pointRows || '—'}</div>
    <div class="card"><div class="card-title">错题汇总 <span class="tag ${wrongs.length ? 'tag-red' : 'tag-green'}">${wrongs.length} 道</span></div>
      ${wrongs.length ? wrongs.map(w => `<div class="wrong-item"><b>${esc(w.word || w.answer)}</b> ${esc(w.cn || '')} · <span class="yours">${esc(w.userAnswer || '未作答')}</span> → <span class="ans">${esc(w.answer)}</span><div style="color:var(--ink-3);font-size:12px">考点：${esc(w.point || '词汇')}</div></div>`).join('') : '<div class="empty" style="padding:18px">全部答对，羽墨太棒了！</div>'}
    </div>
    <div class="card"><div class="card-title">需要复习的单词</div><div class="review-list">${rwords.length ? rwords.map(w => `<span class="chip key">${esc(w)}</span>`).join('') : '<span class="tag tag-green">无，全部掌握</span>'}</div></div>
    ${realCount ? `<div style="text-align:center;font-size:12px;color:var(--ink-3);margin-bottom:10px">本套含 ${realCount} 道教材练习册/山西中考真题</div>` : ''}
    <div class="q-actions" style="margin-bottom:24px"><button class="btn btn-outline" id="againBtn">再来一套变式题</button><button class="btn" id="backHomeBtn">返回首页</button></div>`;
  $('summaryExit').onclick = $('backHomeBtn').onclick = () => { quiz = null; renderHome(); };
  $('againBtn').onclick = () => startQuiz(quiz.mode);
  window.scrollTo(0, 0);
}

/* ==================== 页面渲染 ==================== */
function showView(name) {
  document.querySelectorAll('#view-home,#view-calendar,#view-wrong,#view-keywords,#view-settings,#view-recite,#view-speak').forEach(v => v.hidden = true);
  $('view-' + name).hidden = false;
  document.querySelectorAll('nav.bottom button').forEach(b => b.classList.toggle('active', b.dataset.view === name));
  if (name === 'calendar') renderCalendar();
  if (name === 'wrong') renderWrongs();
  if (name === 'keywords') renderKeywords();
  if (name === 'settings') fillSettings();
  if (name === 'recite' && window.ReciteCore) window.ReciteCore.render();
  if (name === 'speak' && window.SpeakCore) window.SpeakCore.render();
  window.scrollTo(0, 0);
}
function renderHome() {
  $('quizArea').hidden = true; $('homeNormal').hidden = false;
  const now = new Date(), isWeekend = now.getDay() === 0 || now.getDay() === 6;
  // 本学期模式下不锁定课时（随机出题），单课模式下才自动跟进度
  const isSemester = (state.settings.reviewScope || 'semester') === 'semester';
  const autoSynced = !isWeekend && !isSemester && syncLessonToExpected();
  $('topDate').textContent = `${now.getMonth() + 1}月${now.getDate()}日`;
  $('topWeek').textContent = weekdayCN(now) + (isWeekend ? ' · 复习日' : '');
  // 温暖问候
  const h = now.getHours();
  const greet = h < 11 ? '早上好呀' : h < 14 ? '中午好呀' : h < 18 ? '下午好呀' : '晚上好呀';
  const totalStars = state.answers.filter(a => a.correct).length;
  $('helloTitle').textContent = `羽墨，${greet}！`;
  $('helloSub').textContent = streakDays() > 0 ? `已经连续打卡 ${streakDays()} 天啦，真棒！今天也继续吧～` : '今天也一起加油，一点点变厉害～';
  $('helloStar').textContent = `⭐ ${totalStars}`;

  // 教学进度压力卡：课时自动跟进，压力来自漏做天数
  const exp = expectedLesson(), cur = currentIndex(), expIdx = expectedIndex();
  const total = LESSONS.length;
  const pct = Math.round((cur + 1) / total * 100);
  const md = missedDays();
  $('paceTag').textContent = `每周 ${(state.pace || defaultState().pace).perWeek} 课`;
  let msg;
  if (md.missed >= 3) msg = `<span class="warn">⚠️ 已漏做 ${md.missed} 天！今天必须完成，不能再拖！</span>`;
  else if (md.missed >= 1) msg = `<span class="warn">⏰ 漏做 ${md.missed} 天，今天补上，别让进度掉队！</span>`;
  else msg = `<span class="good">✓ 一天没落下，保持住这个节奏！</span>`;
  $('paceBody').innerHTML = `${msg}<br>应学到 <b>第 ${expIdx + 1} 课</b> · ${exp ? esc(exp.label) : '—'}，今日题目已自动跟进`;
  $('paceFill').style.width = md.rate + '%';
  $('paceFill').classList.toggle('lag', md.missed >= 1);
  $('paceCurrent').textContent = `已完成 ${md.total - md.missed}/${md.total} 天（${md.rate}%）`;
  $('paceExpected').textContent = `当前第 ${cur + 1}/${total} 课`;

  const wt = $('weekendTip');
  wt.hidden = !isWeekend;
  if (isWeekend) {
    const m = weekMaterial();
    wt.innerHTML = `📚 <b>周末复习日</b>：本周已练 ${weekLessons().length} 个课时，核心词 ${m.words.length} 个、语法 ${m.grammars.length} 条、核心句 ${m.sentences.length} 句。<button class="btn btn-sm" id="weekReviewBtn" style="margin-left:8px">开始周末复习</button>`;
    $('weekReviewBtn').onclick = () => startQuiz('review');
  }

  // 背单词模块：首页待复习入口
  const rt = $('reciteTip');
  if (rt && window.ReciteCore) {
    const rev = window.ReciteCore.reviewWords();
    rt.hidden = !rev.length;
    if (rev.length) {
      rt.innerHTML = '📚 <b>待复习 ' + rev.length + ' 词</b>：' + rev.slice(0, 8).map(function (x) { return esc(x.word); }).join('、') + (rev.length > 8 ? '…' : '') + '<button class="btn btn-sm" id="reciteEntryBtn" style="margin-left:8px">去背单词</button>';
      $('reciteEntryBtn').onclick = () => showView('recite');
    }
  }

  const banner = $('lessonBanner');
  banner.classList.toggle('review', isWeekend);
  const info = getSection(currentLessonId());
  if (!info) return;
  const d = state.days[todayKey()] || freshDay(todayKey());
  const semester = (state.settings.reviewScope || 'semester') === 'semester';
  $('lbTop').textContent = isWeekend ? '周末复习 · 本周核心内容' : (semester ? '七年级上册 · 本学期综合复习（随机出题）' : `${bookLabel(info.book)} · ${info.unit.name}`);
  $('lbTitle').textContent = isWeekend ? '复习本周单词 / 语法 / 核心句子' : (semester ? '本学期已学内容随机练习' : info.section.name + ' · 今日一课一练');
  $('lbSub').textContent = `今日进度：选择 ${d.choice}/10 · 填词 ${d.blank}/10　${dayStatus(todayKey()) === 'done' ? '✓ 今日已完成' : ''}`;
  $('startBtn').textContent = isWeekend ? '开始本周复习（25题）' : '开始今日练习（25题）';
  $('startBtn').onclick = () => startQuiz(isWeekend ? 'review' : 'daily');

  const ans = state.answers, right = ans.filter(a => a.correct).length;
  $('statStreak').textContent = streakDays(); $('statTotal').textContent = ans.length;
  $('statRate').textContent = ans.length ? Math.round(right / ans.length * 100) + '%' : '0%';
  // 本学期模式显示整册词库，否则只显示当前课时
  let words = (info.section.words || []).slice(), grammars = (info.section.grammar || []).slice();
  if (semester && DATA['7A']) {
    words = []; grammars = [];
    DATA['7A'].units.forEach(u => u.sections.forEach(s => {
      (s.words || []).forEach(w => words.push(w));
      (s.grammar || []).forEach(g => grammars.push(g));
    }));
  }
  $('wordCount').textContent = words.length + ' 词';
  const showWords = semester ? shuffle(words, makeRnd(42)).slice(0, 60) : words;
  $('previewWords').innerHTML = showWords.map(w => `<span class="chip ${state.keyWords[w.w.toLowerCase()] ? 'key' : ''}"><b>${esc(w.w)}</b> ${esc(w.cn)}</span>`).join('') + (semester && words.length > 60 ? `<span class="tag tag-gray">…本学期共 ${words.length} 词，随机练习</span>` : '') || '<span class="tag tag-gray">本课暂无词汇</span>';
  const showGrammar = semester ? grammars.slice(0, 15) : grammars;
  $('previewGrammar').innerHTML = showGrammar.map(g => `<div class="grammar-line"><b>${esc(g.name)}</b>：${esc(g.note || '')}${(g.examples || []).length ? `<em>例：${g.examples.map(esc).join(' / ')}</em>` : ''}</div>`).join('') || '<div style="color:var(--ink-3);font-size:13px">本课暂无语法条目</div>';
  const m = weekMaterial();
  $('sentCard').hidden = !isWeekend;
  if (isWeekend) $('previewSentences').innerHTML = m.sentences.length ? m.sentences.slice(0, 30).map(s => `<div class="sent-line">${esc(s)}</div>`).join('') : '<div style="color:var(--ink-3);font-size:13px">本周暂无核心句子记录</div>';
}

let calCursor = null;
function renderCalendar() {
  $('startDateText').textContent = state.startDate;
  if (!calCursor) calCursor = todayKey().slice(0, 7);
  const months = [];
  const sy = Number(state.startDate.slice(0, 4)), sm = Number(state.startDate.slice(5, 7));
  const now = new Date(), ey = now.getFullYear(), em = now.getMonth() + 1;
  for (let y = sy; y <= ey; y++) for (let m = 1; m <= 12; m++) {
    if (y === sy && m < sm) continue; if (y === ey && m > em) continue;
    months.push(`${y}-${String(m).padStart(2, '0')}`);
  }
  if (!months.includes(calCursor)) calCursor = months[months.length - 1] || todayKey().slice(0, 7);
  $('calMonth').innerHTML = months.map(m => `<option value="${m}">${m.replace('-', ' 年 ')} 月</option>`).join('');
  $('calMonth').value = calCursor;
  const [y, m] = calCursor.split('-').map(Number);
  const first = new Date(y, m - 1, 1).getDay(), days = new Date(y, m, 0).getDate();
  let html = ['日', '一', '二', '三', '四', '五', '六'].map(x => `<div class="hd">${x}</div>`).join('');
  for (let i = 0; i < first; i++) html += '<div></div>';
  let done = 0, miss = 0, counted = 0;
  const today = todayKey();
  for (let d = 1; d <= days; d++) {
    const k = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    let cls = '', mark = '';
    if (k < state.startDate || k > today) cls = 'future';
    else {
      const st = dayStatus(k);
      if (st === 'done') { cls = 'done'; mark = '✓'; done++; counted++; }
      else if (st === 'partial') { cls = 'partial'; mark = state.days[k].total + '题'; counted++; }
      else { cls = 'miss'; mark = '✗'; miss++; counted++; }
      if (k === today) cls += ' today';
    }
    html += `<div class="cal-cell ${cls}" title="${k}">${d}${mark ? `<span style="font-size:9px">${mark}</span>` : ''}</div>`;
  }
  $('calendar').innerHTML = html;
  $('calDone').textContent = done; $('calMiss').textContent = miss;
  $('calRate').textContent = counted ? Math.round(done / counted * 100) + '%' : '0%';
  const rows = [];
  for (let d = days; d >= 1; d--) {
    const k = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    if (k < state.startDate || k > today) continue;
    const st = dayStatus(k), dd = state.days[k];
    rows.push(`<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid var(--line);font-size:13px">
      <span>${k.slice(5)} ${weekdayCN(parseKey(k))}</span>
      <span style="color:${st === 'done' ? 'var(--green)' : st === 'partial' ? 'var(--amber)' : 'var(--red)'}">${st === 'done' ? '已完成' : st === 'partial' ? dd.total + ' 题（未完成）' : '未完成'}</span></div>`);
  }
  $('dayDetail').innerHTML = rows.join('') || '<div class="empty" style="padding:18px">本月还没有记录</div>';
}
function renderWrongs() {
  if (!$('wrongFilterLesson').options.length) $('wrongFilterLesson').innerHTML = '<option value="">全部课时</option>' + LESSONS.map(l => `<option value="${l.id}">${esc(l.label)}</option>`).join('');
  const lt = $('wrongFilterType').value, ll = $('wrongFilterLesson').value;
  const list = state.wrongs.filter(w => !w.dismissed && (!lt || w.type === lt) && (!ll || w.lessonId === ll));
  $('wrongCount').textContent = `${list.length} 道错题` + (list.some(w => !w.mastered) ? `（${list.filter(w => !w.mastered).length} 道待攻克）` : '');
  $('wrongList').innerHTML = list.length ? list.slice(0, 200).map(w => `
    <div class="list-item"><div class="li-head"><span class="li-title">${esc(w.word || w.answer || '题目')}</span>
      <span class="tag ${w.mastered ? 'tag-green' : 'tag-red'}">${w.mastered ? '已攻克' : '待复习'}</span></div>
      <div class="li-meta">${w.date || ''} · ${w.type === 'choice' ? '选择题' : w.type === 'blank' ? '单词填空' : '单词默写'} · 考点：${esc(w.point || '词汇')}</div>
      <div class="li-body">正确答案 <b style="color:var(--green)">${esc(w.answer)}</b>　你的答案 <span style="color:var(--red);text-decoration:line-through">${esc(w.userAnswer || '未作答')}</span></div>
      <div class="li-body" style="color:var(--ink-3)">${esc((w.explanation || '').replace(/<[^>]+>/g, ''))}</div>
      <div class="li-actions"><button class="btn btn-sm btn-outline" data-speak="${esc(w.word || w.answer)}">🔊 发音</button>
        <button class="btn btn-sm btn-ghost" data-master="${esc(w.id)}">${w.mastered ? '标为待复习' : '标为已攻克'}</button>
        <button class="btn btn-sm btn-ghost" data-dismiss="${esc(w.id)}" style="color:var(--red)">🚫 不再出现</button></div></div>`).join('') : '<div class="empty"><span class="emoji">🎉</span>错题本还是空的</div>';
  $('wrongList').querySelectorAll('[data-speak]').forEach(b => b.onclick = () => speak(b.dataset.speak));
  $('wrongList').querySelectorAll('[data-master]').forEach(b => b.onclick = () => {
    const w = state.wrongs.find(x => x.id === b.dataset.master); if (w) { w.mastered = !w.mastered; save(); renderWrongs(); }
  });
  $('wrongList').querySelectorAll('[data-dismiss]').forEach(b => b.onclick = () => {
    if (!confirm('确定不再显示这道题？它会从错题本移除，以后不会再出现。')) return;
    const w = state.wrongs.find(x => x.id === b.dataset.dismiss);
    if (w) {
      w.dismissed = true; w.mastered = true;
      // 同时从重点单词本移除该词，避免以后新题里再混入
      if (w.word) delete state.keyWords[String(w.word).toLowerCase().trim()];
      save(); renderWrongs(); toast('已移除，以后不会再出现');
    }
  });
}
function renderKeywords() {
  const keys = Object.values(state.keyWords), mastered = Object.values(state.masteredWords);
  const kw = $('kwSearch').value.trim().toLowerCase();
  $('kwCount').textContent = keys.length; $('kwMastered').textContent = mastered.length;
  $('kwNeed').textContent = keys.filter(k => !k.next || k.next <= Date.now()).length;
  const list = keys.filter(k => !kw || k.word.includes(kw)).sort((a, b) => b.wrong - a.wrong);
  $('kwList').innerHTML = list.length ? list.map(k => `
    <div class="list-item"><div class="li-head"><span class="li-title">${esc(k.word)} <span style="font-weight:400;color:var(--ink-3);font-size:12px">${esc(k.cn)}</span></span>
      <span class="tag ${k.streak >= 3 ? 'tag-green' : k.streak >= 1 ? 'tag-amber' : 'tag-red'}">连续写对 ${k.streak || 0}/5</span></div>
      <div class="progress-bar" style="margin:8px 0 4px"><i style="width:${(k.streak || 0) * 20}%;background:${k.streak >= 3 ? 'var(--green)' : 'var(--amber)'}"></i></div>
      <div class="li-meta">答错 ${k.wrong} 次 · 答对 ${k.right} 次 · ${getSection(k.lessonId) ? esc(getSection(k.lessonId).unit.name) : ''}</div>
      <div class="li-actions"><button class="btn btn-sm btn-outline" data-kw-speak="${esc(k.word)}">🔊 发音</button>
        <button class="btn btn-sm btn-ghost" data-kw-reset="${esc(k.word)}">重置进度</button></div></div>`).join('')
    : '<div class="empty"><span class="emoji">🔤</span>还没有重点单词，答错的词会自动进来</div>';
  $('kwList').querySelectorAll('[data-kw-speak]').forEach(b => b.onclick = () => speak(b.dataset.kwSpeak));
  $('kwList').querySelectorAll('[data-kw-reset]').forEach(b => b.onclick = () => {
    const k = state.keyWords[b.dataset.kwReset]; if (k) { k.streak = 0; save(); renderKeywords(); }
  });
  $('masteredList').innerHTML = mastered.length ? mastered.map(w => `<span class="chip tag-green">${esc(w.word)} ${esc(w.cn)}</span>`).join(' ') : '暂无';
}
function fillSettings() {
  $('setBook').innerHTML = BOOKS.map(b => `<option value="${b}">${esc(bookLabel(b))}</option>`).join('');
  $('setBook').value = state.settings.book;
  fillUnits(state.settings.book, state.settings.unit, state.settings.section);
  $('setStartDate').value = state.startDate;
  $('swSpeak').classList.toggle('on', !!state.settings.speak);
  $('swWrongFirst').classList.toggle('on', !!state.settings.wrongFirst);
  // 进度设置
  const p = state.pace || defaultState().pace;
  $('setPaceFrom').innerHTML = LESSONS.map((l, i) => `<option value="${i}">${esc(l.label)}</option>`).join('');
  $('setPaceFrom').value = String(p.fromIndex);
  $('setPacePerWeek').value = String(p.perWeek);
}
function fillUnits(book, ui, si) {
  const bd = DATA[book]; if (!bd) return;
  $('setUnit').innerHTML = bd.units.map((u, i) => `<option value="${i}">${esc(u.name)}</option>`).join('');
  $('setUnit').value = String(ui); $('setUnitDesc').textContent = `共 ${bd.units.length} 个单元`;
  const u = bd.units[ui]; if (!u) return;
  $('setSection').innerHTML = u.sections.map((s, i) => `<option value="${i}">${esc(s.name)}（${(s.words || []).length}词）</option>`).join('');
  $('setSection').value = String(si);
}

/* ==================== 事件 ==================== */
function bind() {
  document.querySelectorAll('nav.bottom button').forEach(b => b.onclick = () => { quiz = null; showView(b.dataset.view); if (b.dataset.view === 'home') renderHome(); });
  $('startBtn').onclick = () => startQuiz((new Date().getDay() === 0 || new Date().getDay() === 6) ? 'review' : 'daily');
  $('dictationBtn').onclick = () => startQuiz('dictation');
  $('changeLessonBtn').onclick = () => showView('settings');
  $('redoWrongBtn').onclick = () => startQuiz('wrong');
  $('kwDictationBtn').onclick = () => startQuiz('keywords');
  $('wrongFilterType').onchange = renderWrongs; $('wrongFilterLesson').onchange = renderWrongs;
  $('kwSearch').oninput = renderKeywords;
  $('prevMonth').onclick = () => { calCursor = shiftKey(calCursor + '-01', -1).slice(0, 7); renderCalendar(); };
  $('nextMonth').onclick = () => { calCursor = shiftKey(calCursor + '-01', 31).slice(0, 7); renderCalendar(); };
  $('calMonth').onchange = e => { calCursor = e.target.value; renderCalendar(); };
  $('savePaceBtn').onclick = () => {
    const idx = Number($('setPaceFrom').value);
    state.pace.fromIndex = idx;
    state.pace.perWeek = Number($('setPacePerWeek').value) || 3;
    syncLessonToExpected();
    save(); renderHome(); showView('home');
    toast('进度设置已保存，已自动对齐今天应学课时');
  };
  $('resetPaceTodayBtn').onclick = () => {
    state.pace.fromDate = todayKey();
    state.pace.fromIndex = currentIndex();
    save(); fillSettings(); renderHome();
    toast('已从今天重新开始计时');
  };
  $('setBook').onchange = () => fillUnits($('setBook').value, 0, 0);
  $('setUnit').onchange = () => fillUnits($('setBook').value, Number($('setUnit').value), 0);
  $('saveLessonBtn').onclick = () => {
    state.settings.book = $('setBook').value; state.settings.unit = Number($('setUnit').value); state.settings.section = Number($('setSection').value);
    save(); renderHome(); showView('home'); toast('已切换课时');
  };
  $('nextLessonBtn').onclick = () => {
    const all = LESSONS.map(l => l.id), cur = all.indexOf(currentLessonId()), info = getSection(all[Math.min(cur + 1, all.length - 1)]);
    state.settings.book = info.book; state.settings.unit = info.unitIndex; state.settings.section = info.sectionIndex;
    save(); fillSettings(); renderHome(); showView('home'); toast('已跳转下一课时');
  };
  $('setStartDate').onchange = e => { if (e.target.value) { state.startDate = e.target.value; calCursor = null; save(); renderCalendar(); toast('记录起始日期已更新'); } };
  $('swSpeak').onclick = () => { state.settings.speak = !state.settings.speak; $('swSpeak').classList.toggle('on', state.settings.speak); save(); };
  $('swWrongFirst').onclick = () => { state.settings.wrongFirst = !state.settings.wrongFirst; $('swWrongFirst').classList.toggle('on', state.settings.wrongFirst); save(); };
  $('exportBtn').onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `一课一练备份-${todayKey()}.json`; a.click(); URL.revokeObjectURL(a.href);
    toast('备份已导出，请保存到「文件」App 或 iCloud');
  };
  $('importBtn').onclick = () => $('importFile').click();
  $('importFile').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const obj = JSON.parse(await f.text()); if (!obj || typeof obj !== 'object') throw new Error('格式错误');
      state = Object.assign(defaultState(), obj); state.settings = Object.assign(defaultState().settings, obj.settings || {});
      save(); calCursor = null; fillSettings(); renderHome(); toast('导入成功');
    } catch (err) { toast('导入失败：' + err.message); }
    e.target.value = '';
  };
}


/* ==================== 背单词模块（李羽墨 · 新人教版） ==================== */
function initRecite() {
  if (!window.ReciteCore) return;
  var books = [
    { id: '7A', name: '新人教版七年级上册（2025）' },
    { id: '7B', name: '新人教版七年级下册' }
  ];
  var units = [], exampleMap = {};
  ['7A', '7B'].forEach(function (bk) {
    var bd = DATA[bk]; if (!bd) return;
    bd.units.forEach(function (u, ui) {
      u.sections.forEach(function (s, si) {
        var id = bk + '-' + (ui + 1) + '-' + (si + 1);
        var words = (s.words || []).filter(function (w) {
          return w && w.w && /^[A-Za-z][A-Za-z'-]*$/.test(w.w);
        }).map(function (w) { return { w: w.w, cn: w.cn, pos: w.pos }; });
        var ex = [];
        (s.grammar || []).forEach(function (g) { (g.examples || []).forEach(function (x) { ex.push(x); }); });
        (s.keySentences || []).forEach(function (x) { ex.push(x); });
        exampleMap[id] = ex;
        units.push({ id: id, book: bk, name: u.name + ' · ' + s.name, words: words });
      });
    });
  });
  // 课文原句听力语料也作为例句来源
  (window.LISTEN_DATA || []).forEach(function (x) {
    if (!x.sentence) return;
    var lid = x.lesson;
    if (!exampleMap[lid]) exampleMap[lid] = [];
    exampleMap[lid].push(x.sentence);
  });
  window.ReciteCore.init({
    childName: '李羽墨',
    getState: function () { return state; },
    save: save,
    esc: esc,
    toast: toast,
    todayKey: todayKey,
    dateKey: keyOf,
    host: function () { return document.getElementById('reciteHost'); },
    getBooks: function () { return books; },
    getUnits: function () { return units; },
    unitName: function (id) {
      var u = units.filter(function (x) { return x.id === id; })[0];
      return u ? u.name : '单元';
    },
    getExample: function (w, unitId) {
      var list = exampleMap[unitId] || [];
      var re = new RegExp('\\b' + String(w.w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
      var hit = list.filter(function (x) { return re.test(x); })[0];
      return hit ? { en: hit, cn: '' } : null;
    },
    wrongFirst: true
  });
}


function initSpeak() {
  if (!window.SpeakCore) return;
  var items = (window.SPEAK_DATA_JC || []).map(function (x) {
    return { id: x.id, sentence: x.sentence, source: x.source, target: x.target };
  });
  window.SpeakCore.init({
    childName: CHILD_NAME,
    todayKey: todayKey,
    getState: function () { return state; },
    save: save,
    esc: esc,
    toast: toast,
    host: function () { return document.getElementById('speakHost'); },
    getItems: function () { return items; },
    say: function (text, slow) { speak(text); }
  });
}

/* ==================== 启动 ==================== */
state = loadState();
bind();
initRecite();
initSpeak();
renderHome();
