/* 单词闯关背单词 - 共用核心模块（三模式：领读 / 喊麦 / 听写）
   通过 window.ReciteCore.init(config) 注入宿主应用的词库、状态、工具函数 */
(function () {
  'use strict';
  var C = {
    cfg: null,
    view: 'home',        // home|units|modes|read|chant|dict|result|checkin
    mode: 'read',        // read=单词领读 / chant=单词喊麦 / dict=单词听写
    unitId: null, bookId: null, idx: 0, words: [],
    unknown: [], results: [], hintUsed: false, cnShown: false,
    phase: 'study',      // study=看词/领读 / write=默写
    readStep: 0,         // 领读五步：0音节 1单词 2音标 3释义 4例句跟读
    readPlaying: false,
    reviewMode: false, redo: false, redoWords: [], checkinJustDone: false,
    timers: [], lastView: '',
    chant: { running: false, si: 0, loop: 0 },
    dict: { q: 0, phase: 'num', readCount: 0, typed: '', results: [], countdown: 20, started: false }
  };

  /* ===== 基础工具 ===== */
  function rs() {
    var st = C.cfg.getState();
    if (!st.recite) st.recite = {
      units: {}, marks: {}, errors: {}, sched: {}, checkins: [], streak: 0, total: 0,
      rate: 0.7, loopMode: 'off', canCheckin: false
    };
    var r = st.recite;
    if (!r.units) r.units = {};
    if (!r.marks) r.marks = {};
    if (!r.errors) r.errors = {};
    if (!r.checkins) r.checkins = [];
    if (!r.sched) r.sched = {};
    return r;
  }
  function save() { C.cfg.save(); }
  function esc(s) { return C.cfg.esc(s == null ? '' : String(s)); }
  function toast(m) { C.cfg.toast(m); }
  function host() { return C.cfg.host(); }
  /* 音标：优先英式数据 */
  function meta(w) {
    var k = String(w).toLowerCase().trim();
    var uk = (window.WORD_META_UK || {})[k];
    var base = (window.WORD_META || {})[k] || {};
    if (uk) return { ipa: uk.ipa || base.ipa, syl: uk.syl || base.syl };
    return base;
  }
  function today() { return C.cfg.todayKey(); }
  function unitOf(id) { return C.cfg.getUnits().filter(function (u) { return u.id === id; })[0] || null; }
  function unitState(id) {
    var r = rs();
    if (!r.units[id]) r.units[id] = { learned: {}, completed: false, lastAt: 0 };
    if (!r.units[id].learned) r.units[id].learned = {};
    return r.units[id];
  }
  function setT(fn, ms) { var t = setTimeout(fn, ms); C.timers.push(t); return t; }
  function clearT() { C.timers.forEach(function (t) { try { clearTimeout(t); } catch (e) {} }); C.timers = []; }

  /* ===== 发音引擎（兼容 iPad Safari / Chrome / Edge / 微信） ===== */
  var _voices = null, _voiceBound = false, _unlocked = false, _lastWarn = 0, _audio = null;
  function playOnline(text, auto) {
    try {
      if (typeof Audio === 'undefined') return false;
      if (!_audio) _audio = new Audio();
      _audio.pause();
      _audio.src = 'https://dict.youdao.com/dictvoice?audio=' + encodeURIComponent(text) + '&type=2';
      _audio.onerror = function () { if (!auto) warn('在线发音加载失败，请检查网络后重试'); };
      var p = _audio.play();
      if (p && p.catch) p.catch(function () { if (!auto) warn('浏览器拦截了自动播放，请点一下喇叭按钮'); });
      return true;
    } catch (e) { return false; }
  }
  function ttsOK() { return !!(window.speechSynthesis && typeof window.SpeechSynthesisUtterance === 'function'); }
  function voices() {
    if (!ttsOK()) return [];
    try { var v = window.speechSynthesis.getVoices(); if (v && v.length) _voices = v; } catch (e) {}
    return _voices || [];
  }
  function englishVoice() {
    var vs = voices(), en = vs.filter(function (v) { return /^en([_-]|$)/i.test(v.lang || ''); });
    if (!en.length) en = vs.filter(function (v) { return /english|英语/i.test(v.name || ''); });
    if (!en.length) return null;
    var i;
    for (i = 0; i < en.length; i++) if (/^en[-_]GB/i.test(en[i].lang)) return en[i];
    for (i = 0; i < en.length; i++) if (/^en[-_]US/i.test(en[i].lang)) return en[i];
    return en[0];
  }
  function warn(m) {
    var now = Date.now();
    if (now - _lastWarn < 4000) return;
    _lastWarn = now; toast(m);
  }
  /* opts: {rate, done} —— done 在朗读结束（含在线兜底）时触发 */
  function say(text, slow, auto, opts) {
    opts = opts || {};
    var r = rs(), txt = String(text || '').trim();
    if (!txt) { if (opts.done) opts.done(); return; }
    var rate = opts.rate || (slow ? Math.min((r.rate || 0.7), 0.6) : (r.rate || 0.7));
    var fallbackMs = Math.max(900, txt.length * 130 / rate);
    if (!ttsOK()) {
      if (!playOnline(txt, auto) && !auto) warn('当前浏览器不支持语音朗读，请用 Safari / Chrome / Edge 打开');
      if (opts.done) setT(opts.done, fallbackMs);
      return;
    }
    var synth = window.speechSynthesis, v = englishVoice(), vs = voices();
    if (!v && !_voiceBound) {
      _voiceBound = true;
      try { synth.onvoiceschanged = function () { voices(); }; } catch (e) {}
    }
    if (vs.length && !v) {
      if (playOnline(txt, auto)) { if (opts.done) setT(opts.done, fallbackMs); return; }
      if (!auto) warn('系统里没有英语语音包，可在系统设置里添加英语语音');
    }
    function doneOnce() { if (opts.done) { var f = opts.done; opts.done = null; f(); } }
    function fire() {
      try {
        synth.cancel();
        var u = new SpeechSynthesisUtterance(txt);
        if (v) u.voice = v;
        u.lang = v ? v.lang : 'en-US'; u.rate = rate; u.volume = 1; u.pitch = 1;
        u.onend = doneOnce;
        u.onerror = function (ev) {
          var code = (ev && ev.error) || '';
          if (code === 'interrupted' || code === 'canceled') return;
          if (playOnline(txt, auto)) { setT(doneOnce, fallbackMs); return; }
          if (!auto) warn('朗读没成功：请检查设备音量和静音键，或换用 Safari / Chrome 打开');
          doneOnce();
        };
        synth.speak(u);
        setT(function () { try { if (!synth.speaking && !synth.pending && synth.resume) synth.resume(); } catch (e) {} }, 350);
        // 兜底：部分浏览器 onend 不触发，按估算时长推进
        setT(doneOnce, fallbackMs + 1500);
      } catch (e) {
        if (playOnline(txt, auto)) { setT(doneOnce, fallbackMs); return; }
        if (!auto) warn('朗读失败：' + (e && e.message ? e.message : '未知错误'));
        doneOnce();
      }
    }
    if (!_unlocked) {
      _unlocked = true;
      try { synth.speak(new SpeechSynthesisUtterance('')); } catch (e) {}
    }
    setTimeout(fire, 35);
  }
  window.ReciteSpeak = say;

  /* 报题号：中文播报，失败退回英文 */
  function sayNumber(n, done) {
    var zh = '第 ' + n + ' 题';
    if (ttsOK()) {
      try {
        window.speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(zh);
        u.lang = 'zh-CN'; u.rate = 0.95;
        u.onend = function () { if (done) done(); };
        u.onerror = function () { say('Number ' + n, false, false, { done: done }); };
        window.speechSynthesis.speak(u);
        setT(function () { if (done) { var d = done; done = null; d(); } }, 2600);
        return;
      } catch (e) {}
    }
    say('Number ' + n, false, false, { done: done });
  }

  /* 逐音节高亮朗读 */
  var _readTimers = [];
  function clearReadTimers() { _readTimers.forEach(function (t) { clearTimeout(t); }); _readTimers = []; }
  function clearSylHighlight() {
    try { (host() || document).querySelectorAll('.rc-syl-unit,.rc-beat').forEach(function (n) { n.classList.remove('on'); }); } catch (e) {}
  }
  function readAlong(word, slow, done) {
    clearReadTimers(); clearSylHighlight();
    var parts = sylPartsOf({ w: word });
    var rate = slow ? Math.min((rs().rate || 0.7), 0.6) : (rs().rate || 0.7);
    var totalMs = Math.max(1200, (word.length * 260 + 400) / rate);
    var weight = parts.map(function (p) { return Math.max(1, p.length); });
    var wsum = weight.reduce(function (a, b) { return a + b; }, 0), acc = 0;
    parts.forEach(function (p, i) {
      var start = totalMs * acc / wsum; acc += weight[i];
      _readTimers.push(setTimeout(function () {
        clearSylHighlight();
        try {
          var nodes = (host() || document).querySelectorAll('.rc-syl-unit');
          if (nodes[i]) { nodes[i].classList.add('on'); nodes[i].scrollIntoView && nodes[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); }
        } catch (e) {}
      }, start));
    });
    _readTimers.push(setTimeout(function () { clearSylHighlight(); if (done) done(); }, totalMs + 120));
    say(word, slow, false);
  }
  window.ReciteReadAlong = readAlong;

  /* ===== 艾宾浩斯复习调度 ===== */
  var EBB = [0, 5 * 60000, 30 * 60000, 12 * 3600000, 86400000, 2 * 86400000,
    4 * 86400000, 7 * 86400000, 15 * 86400000, 30 * 86400000];
  var MASTER_LEVEL = 4;
  function wkey(w) { return String(w).toLowerCase().trim(); }
  function schedGet(w) { var r = rs(); return r.sched[wkey(w)] || null; }
  function schedOf(w, unitId) {
    var r = rs(), k = wkey(w);
    if (!r.sched[k]) r.sched[k] = { level: 0, streak: 0, right: 0, wrong: 0, due: 0, last: 0, mastered: false, unitId: unitId || '' };
    return r.sched[k];
  }
  function priority(s, now) {
    if (!s || (!s.right && !s.wrong)) return 65;
    if (s.wrong > 0 && s.level === 0) return 100 + Math.min(s.wrong, 5) * 5;
    if ((s.due || 0) <= now) return 85;
    if (s.mastered) return 5;
    return Math.max(10, 40 - (s.level || 0) * 6);
  }
  function updateSched(w, correct, unitId) {
    var s = schedOf(w, unitId), now = Date.now();
    s.last = now; if (unitId) s.unitId = unitId;
    if (correct) {
      s.right++; s.streak++; s.level = Math.min(EBB.length - 1, s.level + 1);
      s.due = now + EBB[s.level]; s.mastered = s.level >= MASTER_LEVEL && s.streak >= 3;
    } else { s.wrong++; s.streak = 0; s.level = 0; s.due = now; s.mastered = false; }
    save();
  }
  function pickWords(unit) {
    var r = rs(), now = Date.now();
    var scored = unit.words.map(function (w, i) {
      var s = r.sched[wkey(w.w)];
      return { w: w, i: i, p: priority(s, now), due: s && s.due || 0 };
    }).sort(function (a, b) { return b.p - a.p || a.due - b.due || a.i - b.i; });
    var picks = scored.filter(function (x) { return x.p >= 60; }).slice(0, 12);
    if (picks.length < 8) picks = scored.slice(0, Math.min(8, scored.length));
    return picks.map(function (x) { return x.w; });
  }
  function reviewWords() {
    var r = rs(), sched = r.sched || {}, now = Date.now(), out = [];
    Object.keys(sched).forEach(function (k) {
      var s = sched[k];
      if ((s.right || s.wrong) && priority(s, now) >= 60)
        out.push({ word: k, unitId: s.unitId || '', ts: s.due || s.last || 0, level: s.level || 0 });
    });
    Object.keys(r.errors || {}).forEach(function (uid) {
      var box = r.errors[uid] || {};
      Object.keys(box).forEach(function (w) {
        var e = box[w];
        if (e && !e.cleared && !sched[wkey(w)] && (e.ts || 0) >= now - 3 * 86400000)
          out.push({ word: w, unitId: uid, ts: e.ts || 0, level: 0 });
      });
    });
    return out.sort(function (a, b) { return a.ts - b.ts; }).slice(0, 60);
  }
  function masteredCount() { var s = rs().sched || {}, n = 0; Object.keys(s).forEach(function (k) { if (s[k].mastered) n++; }); return n; }
  function intervalLabel(level) {
    var names = ['随时', '5 分钟', '30 分钟', '12 小时', '1 天', '2 天', '4 天', '7 天', '15 天', '30 天'];
    return names[Math.min(level || 0, names.length - 1)];
  }
  function startReview() {
    var rev = reviewWords(), map = {}, words = [];
    C.cfg.getUnits().forEach(function (u) { u.words.forEach(function (w) { if (!map[wkey(w.w)]) map[wkey(w.w)] = w; }); });
    rev.forEach(function (x) {
      var it = map[wkey(x.word)];
      if (it && words.length < 12 && !words.some(function (y) { return wkey(y.w) === wkey(x.word); }))
        words.push({ w: it.w, cn: it.cn, pos: it.pos });
    });
    if (!words.length) { toast('暂时没有到期的复习词'); return; }
    C.unitId = '__review__'; C.reviewMode = true; C.words = words; C.idx = 0;
    C.phase = 'study'; C.readStep = 0; C.results = []; C.redo = false; C.hintUsed = false; C.cnShown = false;
    C.mode = 'read'; C.view = 'read'; render();
  }

  /* ===== 打卡 ===== */
  function checkinInfo() {
    var r = rs(), set = {}, i;
    for (i = 0; i < r.checkins.length; i++) set[r.checkins[i]] = true;
    var done = !!set[today()], recent = [];
    for (i = 6; i >= 0; i--) {
      var d = new Date(); d.setDate(d.getDate() - i);
      var k = C.cfg.dateKey(d);
      recent.push({ key: k, label: (d.getMonth() + 1) + '/' + d.getDate(), done: !!set[k] });
    }
    return { done: done, streak: r.streak || 0, total: r.total || 0, recent: recent, can: !!r.canCheckin };
  }
  function doCheckin() {
    var r = rs();
    if (r.checkins.indexOf(today()) >= 0) { toast('今天已经打过卡啦'); return; }
    var y = new Date(); y.setDate(y.getDate() - 1);
    var yesterday = C.cfg.dateKey(y);
    r.streak = (r.checkins.indexOf(yesterday) >= 0) ? (r.streak || 0) + 1 : 1;
    r.checkins.push(today()); r.total = (r.total || 0) + 1; r.canCheckin = false;
    C.checkinJustDone = true; save(); C.view = 'checkin'; render();
  }

  /* ===== 音节：圆点分隔 + 左上角带圈序号 ===== */
  var CIRCLED = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫', '⑬', '⑭', '⑮'];
  function sylPartsOf(w) {
    var raw = String((meta(w.w).syl) || w.w || '');
    var parts = raw.split('-').filter(function (x) { return x; });
    return parts.length ? parts : [String((w && w.w) || '')];
  }
  function sylHtmlOf(w, activeIdx) {
    var parts = sylPartsOf(w);
    return parts.map(function (s, i) {
      var num = CIRCLED[i] || ('(' + (i + 1) + ')');
      return '<span class="rc-syl-unit' + (i === activeIdx ? ' on' : '') + '" data-si="' + i + '">' +
        '<i class="rc-syl-num">' + num + '</i><span class="rc-syl-body">' + esc(s) + '</span></span>' +
        (i < parts.length - 1 ? '<span class="rc-syl-dot">·</span>' : '');
    }).join('');
  }
  function sylPlain(w) { return sylPartsOf(w).join(' · '); }

  /* ===== 例句翻译 + 句子成分分析（参考） ===== */
  var SENT_CN = {
    'excuse me': '打扰一下；对不起。', 'pardon': '请再说一遍？', 'thank you very much': '非常感谢。',
    'nice to meet you': '很高兴认识你。', 'nice to see you': '很高兴见到你。', 'nice to meet you too': '我也很高兴认识你。',
    'how are you today': '你今天好吗？', 'i am very well thank you': '我很好，谢谢你。', "i'm very well thank you": '我很好，谢谢你。',
    'and you': '你呢？', 'i am fine thanks': '我很好，谢谢。', "i'm fine thanks": '我很好，谢谢。',
    'good morning': '早上好。', 'good afternoon': '下午好。', 'good evening': '晚上好。', 'goodbye': '再见。',
    'this is my teacher': '这是我的老师。', 'i am a student': '我是一名学生。', 'she is my classmate': '她是我的同班同学。',
    'he is my friend': '他是我的朋友。', 'is this your handbag': '这是您的手提包吗？', 'yes it is': '是的，它是。',
    'no it is not': '不，它不是。', "no it isn't": '不，它不是。', 'what is your name': '你叫什么名字？',
    "what's your name": '你叫什么名字？', 'my name is lily': '我叫莉莉。', "my name's lily": '我叫莉莉。',
    'how do you do': '你好（初次见面）。', 'what nationality are you': '你是哪国人？', 'what is your job': '你是做什么工作的？',
    "what's your job": '你是做什么工作的？', 'i am an engineer': '我是一名工程师。', 'come upstairs and see it': '上楼来看看它。',
    'here you are': '给你。', 'sit down here': '坐这儿。', 'give me a book please': '请给我一本书。',
    'there is a refrigerator in the kitchen': '厨房里有一台冰箱。', 'the refrigerator is white': '冰箱是白色的。',
    'what colour is it': '它是什么颜色？', 'it is green': '它是绿色的。', "it's green": '它是绿色的。',
    'are you french': '你是法国人吗？', 'yes i am': '是的，我是。', 'no i am not': '不，我不是。',
    'i am a new student': '我是一名新学生。', 'my name is robert': '我叫罗伯特。', "my name's robert": '我叫罗伯特。',
    'she is french': '她是法国人。', 'he is german': '他是德国人。', 'she is japanese': '她是日本人。',
    'this is not my umbrella': '这不是我的伞。', 'is this your umbrella': '这是你的伞吗？', 'sorry sir': '对不起，先生。',
    'what is the matter': '怎么了？', "what's the matter": '怎么了？', 'we are tired and thirsty': '我们又累又渴。',
    'look': '看！', 'here it is': '在这儿！', 'thank you': '谢谢你。', 'thanks': '谢谢。',
    'come and meet our employees': '来见见我们的员工。', 'how are you': '你好吗？', 'fine thanks': '很好，谢谢。'
  };
  var FUNC_CN = {
    i: '我', you: '你；你们', he: '他', she: '她', it: '它', we: '我们', they: '他们', me: '我', him: '他', us: '我们', them: '他们',
    my: '我的', your: '你的', his: '他的', our: '我们的', their: '他们的',
    am: '是', is: '是', are: '是', was: '是', were: '是', be: '是', been: '是',
    a: '', an: '', the: '', this: '这', that: '那', these: '这些', those: '那些',
    and: '和', or: '或者', but: '但是', of: '的', in: '在…里', on: '在…上', under: '在…下', near: '在…附近',
    to: '到', for: '为了', with: '和…一起', at: '在', from: '从', into: '进入',
    very: '很', too: '也；太', not: '不', no: '不', yes: '是的', please: '请',
    what: '什么', who: '谁', whose: '谁的', where: '哪里', how: '怎样', why: '为什么', when: '什么时候', which: '哪个',
    here: '这里', there: '那里', now: '现在', today: '今天', new: '新的', old: '旧的',
    good: '好的', fine: '好的', well: '好', nice: '好的', thank: '谢谢', thanks: '谢谢',
    name: '名字', student: '学生', teacher: '老师', friend: '朋友', classmate: '同学',
    meet: '遇见', see: '看见', come: '来', go: '去'
  };
  var _wordCn = null;
  function wordCnMap() {
    if (_wordCn) return _wordCn;
    _wordCn = {};
    C.cfg.getUnits().forEach(function (u) {
      (u.words || []).forEach(function (w) {
        var k = wkey(w.w);
        if (!_wordCn[k]) _wordCn[k] = String(w.cn || '').split(/[；;]/)[0];
      });
    });
    return _wordCn;
  }
  function normSent(s) { return String(s || '').toLowerCase().replace(/[.!?…，。！？]+$/g, '').replace(/\s+/g, ' ').trim(); }
  function sentenceCn(en) {
    var key = normSent(en);
    if (SENT_CN[key]) return SENT_CN[key];
    var words = key.replace(/[,!?.]/g, '').split(/\s+/), wm = wordCnMap(), out = [];
    words.forEach(function (t) {
      var clean = t.replace(/[^a-z']/g, '');
      var cn = wm[clean] || FUNC_CN[clean];
      if (cn && out.indexOf(cn) < 0) out.push(cn);
    });
    return out.length ? out.join(' ') + '。（参考译文）' : '（参考译文：结合上方单词释义理解）';
  }
  function sentencePattern(en) {
    var low = normSent(en);
    if (/^there (is|are|was|were)\b/.test(low)) return { name: 'There be 句型（存在句）', detail: 'There + be + 名词 + 地点，表示"某地有某物"' };
    if (/^(what|who|where|when|why|how|which|whose)\b/.test(low)) return { name: '特殊疑问句', detail: '疑问词 + 一般疑问句语序' };
    if (/^(is|are|am|was|were)\b/.test(low)) return { name: '一般疑问句 · 主系表', detail: 'Be动词 + 主语 + 表语？' };
    if (/^(do|does|did|can|could|will|would|have|has|must)\b/.test(low)) return { name: '一般疑问句 · 主谓宾', detail: '助动词 + 主语 + 动词原形…？' };
    if (/^(give|open|close|come|go|sit|stand|look|listen|put|take|make|shut|sweep|dust|let|please|catch|taste|drink|eat|read|write)\b/.test(low)) return { name: '祈使句', detail: '省略主语 You，动词原形开头' };
    var m = low.match(/^(i|you|he|she|it|we|they|this|that|my \w+|the \w+)\s+(am|is|are|was|were)\b/);
    if (m) return { name: '主系表', detail: m[1] + '（主语） + ' + m[2] + '（系动词） + 表语' };
    if (/\b(am|is|are|was|were|be)\b/.test(low) && /\b(a|an|the)\b/.test(low) && !/\b\w+ing\b/.test(low)) return { name: '主系表', detail: '主语 + 系动词 be + 表语（名词/形容词）' };
    if (/\b\w+ing\b/.test(low)) return { name: '主谓（现在进行时）', detail: '主语 + be + 动词-ing + 状语' };
    if (/\b(give|show|tell|send|lend|pass|teach|buy|bring)\b/.test(low)) return { name: '主谓双宾', detail: '主语 + 谓语 + 间接宾语 + 直接宾语' };
    return { name: '主谓宾', detail: '主语 + 谓语动词 + 宾语（+ 状语）' };
  }

  /* ===== 设置 ===== */
  function dictMode() { var r = rs(); if (!r.dictMode) r.dictMode = 'mixed'; return r.dictMode; }
  function curMode() { var m = dictMode(); return m === 'mixed' ? (C.idx % 2 === 1 ? 'audio' : 'cn') : m; }
  function autoPlay() { return rs().autoPlay !== false; }
  function loopMode() { var r = rs(); if (!r.loopMode) r.loopMode = 'off'; return r.loopMode; }
  function modeBtn(m, label) { return '<button class="rc-btn rc-btn-sm' + (dictMode() === m ? ' rc-on' : '') + '" data-dmode="' + m + '">' + label + '</button>'; }

  /* ===== 视图：首页 ===== */
  function viewHome() {
    var child = C.cfg.childName, info = checkinInfo(), units = C.cfg.getUnits(), r = rs();
    var totalWords = units.reduce(function (a, u) { return a + u.words.length; }, 0);
    var learned = 0, doneUnits = 0;
    units.forEach(function (u) { var n = Object.keys(unitState(u.id).learned).length; learned += n; if (unitState(u.id).completed) doneUnits++; });
    var rev = reviewWords();
    var dots = info.recent.map(function (d) { return '<div class="rc-dot-wrap"><span class="rc-dot ' + (d.done ? 'on' : '') + '"></span><small>' + esc(d.label) + '</small></div>'; }).join('');
    var cards = C.cfg.getBooks().map(function (b) {
      var bu = units.filter(function (u) { return u.book === b.id; });
      var bw = bu.reduce(function (a, u) { return a + u.words.length; }, 0);
      var bl = bu.reduce(function (a, u) { return a + Object.keys(unitState(u.id).learned).length; }, 0);
      var pct = bw ? Math.round(bl / bw * 100) : 0;
      return '<div class="rc-card rc-book" data-book="' + esc(b.id) + '">' +
        '<div class="rc-book-head"><b>' + esc(b.name) + '</b><span class="rc-tag">' + bu.length + ' 个单元</span></div>' +
        '<div class="rc-progress"><i style="width:' + pct + '%"></i></div>' +
        '<div class="rc-meta">已学 ' + bl + ' / ' + bw + ' 词 · ' + pct + '%</div></div>';
    }).join('');
    var revHtml = rev.length
      ? '<div class="rc-card"><div class="rc-sec-title">今日待复习 <span class="rc-tag rc-tag-amber">' + rev.length + ' 词</span></div>' +
        '<div class="rc-meta">按遗忘曲线到期，先复习这些再学新词</div>' +
        '<div class="rc-chips">' + rev.slice(0, 12).map(function (x) { return '<span class="rc-chip">' + esc(x.word) + '</span>'; }).join('') + '</div>' +
        '<button class="rc-btn rc-btn-green" id="rcReviewBtn">开始复习（领读+默写）</button></div>' : '';
    return '<div class="rc-head"><h2>单词闯关背单词</h2><p>' + esc(child) + ' · ' + esc(today()) + '</p></div>' +
      '<div class="rc-stat-row"><div class="rc-stat"><b>' + info.streak + '</b><small>连续打卡</small></div>' +
      '<div class="rc-stat"><b>' + info.total + '</b><small>累计打卡</small></div>' +
      '<div class="rc-stat"><b>' + learned + '</b><small>已学单词</small></div></div>' +
      '<div class="rc-card"><div class="rc-sec-title">打卡概览</div><div class="rc-dots">' + dots + '</div>' +
      '<div class="rc-meta">' + (info.done ? '今日已打卡 ✓' : '今天还没打卡') + ' · 已完成 ' + doneUnits + ' 个单元 · 已记住 ' + masteredCount() + ' 词</div>' +
      (info.can ? '<button class="rc-btn rc-btn-green" id="rcCheckinBtn">今日打卡</button>' : '') + '</div>' +
      revHtml + '<div class="rc-sec-title rc-sec-gap">选择教材</div>' + cards +
      '<div class="rc-card"><div class="rc-sec-title">领读设置</div>' +
      '<div class="rc-rate"><span class="rc-set-label">语速</span>' +
      '<button class="rc-btn rc-btn-sm' + (r.rate <= 0.65 ? ' rc-on' : '') + '" data-rate="0.6">🐢 慢速</button>' +
      '<button class="rc-btn rc-btn-sm' + (r.rate > 0.65 ? ' rc-on' : '') + '" data-rate="0.8">正常</button></div>' +
      '<div class="rc-rate"><span class="rc-set-label">自动朗读</span>' +
      '<button class="rc-btn rc-btn-sm' + (autoPlay() ? ' rc-on' : '') + '" data-auto="on">开</button>' +
      '<button class="rc-btn rc-btn-sm' + (!autoPlay() ? ' rc-on' : '') + '" data-auto="off">关</button></div>' +
      '<div class="rc-meta">音标统一为英式发音；默写写对后间隔拉长、出现变少，写错按遗忘曲线反复出现。</div></div>' +
      '<div class="rc-foot">词库共 ' + totalWords + ' 词 · ' + units.length + ' 个单元</div>';
  }

  /* ===== 视图：单元列表 ===== */
  function viewUnits(bookId) {
    var units = C.cfg.getUnits().filter(function (u) { return u.book === bookId; });
    var book = C.cfg.getBooks().filter(function (b) { return b.id === bookId; })[0];
    var cards = units.map(function (u) {
      var s = unitState(u.id), n = Object.keys(s.learned).length, total = u.words.length, now = Date.now();
      var mastered = 0, due = 0;
      u.words.forEach(function (w) { var sc = schedGet(w.w); if (!sc) return; if (sc.mastered) mastered++; if ((sc.right || sc.wrong) && priority(sc, now) >= 60) due++; });
      var state = s.completed ? '已完成' : (n > 0 ? '学习中' : '未开始');
      var cls = s.completed ? 'rc-tag-green' : (n > 0 ? 'rc-tag-amber' : '');
      return '<div class="rc-card rc-unit" data-unit="' + esc(u.id) + '">' +
        '<div class="rc-unit-head"><b>' + esc(u.name) + '</b><span class="rc-tag ' + cls + '">' + state + '</span></div>' +
        '<div class="rc-progress"><i style="width:' + (total ? Math.round(n / total * 100) : 0) + '%"></i></div>' +
        '<div class="rc-meta">' + total + ' 词 · 已学 ' + n + ' · 已记住 ' + mastered + ' · 待复习 ' + due + '</div></div>';
    }).join('');
    return '<div class="rc-head rc-head-back"><button class="rc-back" id="rcBackHome">← 返回</button>' +
      '<h2>' + esc(book ? book.name : '教材') + '</h2><p>选一个单元，再选练习模式</p></div>' + cards;
  }

  /* ===== 视图：三种模式选择 ===== */
  function viewModes() {
    var u = unitOf(C.unitId), name = u ? u.name : '单元';
    function card(mode, ico, title, desc, cls) {
      return '<div class="rc-mode-card ' + cls + '" data-mode="' + mode + '">' +
        '<div class="rc-mode-ico">' + ico + '</div><div class="rc-mode-title">' + title + '</div>' +
        '<div class="rc-mode-desc">' + desc + '</div><button class="rc-btn rc-btn-green">进入</button></div>';
    }
    return '<div class="rc-head rc-head-back"><button class="rc-back" id="rcBackUnits">← 单元列表</button>' +
      '<h2>' + esc(name) + '</h2><p>共 ' + C.words.length + ' 词 · 选择练习模式</p></div>' +
      '<div class="rc-mode-grid">' +
      card('read', '📖', '单词领读', '音节→单词→音标→释义→课文例句跟读，逐词循环', 'rc-mc-blue') +
      card('chant', '🥁', '单词喊麦', '分音节重读带节拍，每个单词连读 2 遍', 'rc-mc-amber') +
      card('dict', '✍️', '单词听写', '报题号→读3遍→倒计时书写→出答案，最后汇总', 'rc-mc-green') +
      '</div>';
  }

  function unitSelectHtml() {
    var u = unitOf(C.unitId);
    var book = u ? u.book : (C.cfg.getBooks()[0] && C.cfg.getBooks()[0].id);
    var list = C.cfg.getUnits().filter(function (x) { return x.book === book; });
    return '<select class="rc-unit-sel" id="rcUnitSel">' + list.map(function (x) {
      return '<option value="' + esc(x.id) + '"' + (x.id === C.unitId ? ' selected' : '') + '>' + esc(x.name) + '</option>';
    }).join('') + '</select>';
  }
  function wordStripHtml() {
    return C.words.map(function (x, i) {
      var sc = schedGet(x.w);
      var mark = sc && sc.mastered ? ' ✓' : (sc && sc.wrong && sc.level === 0 ? ' •' : '');
      return '<button class="rc-strip-card' + (i === C.idx ? ' on' : '') + '" data-strip="' + i + '">' +
        '<span class="rc-strip-idx">' + (i + 1) + '</span>' +
        '<span class="rc-strip-w">' + esc(x.w) + mark + '</span>' +
        '<span class="rc-strip-cn">' + esc(x.cn || '') + '</span></button>';
    }).join('');
  }

  /* ===== 模式1：单词领读（五步循环） ===== */
  var READ_STEPS = ['拆分音节', '完整单词', '音标', '词性释义', '课文例句 + 跟读'];
  function viewRead() {
    var w = C.words[C.idx];
    if (!w) return '';
    var m = meta(w.w), step = C.readStep, writing = C.phase === 'write';
    var ex = !writing && C.cfg.getExample ? C.cfg.getExample(w, C.unitId) : null;
    var title = C.reviewMode ? '今日复习（到期词）' : C.cfg.unitName(C.unitId);
    var head = '<div class="rc-head rc-head-back"><button class="rc-back" id="rcBackModes">← 模式选择</button>' +
      '<h2>' + esc(title) + '</h2>' +
      '<div class="rc-progress rc-progress-lg"><i style="width:' + (C.idx / C.words.length * 100) + '%"></i></div>' +
      '<p>第 ' + (C.idx + 1) + ' / ' + C.words.length + ' 词 · ' + (writing ? '默写' : '领读') + '</p></div>';
    if (writing) {
      return head + '<div class="rc-word-card">' +
        '<div class="rc-dict-label">根据中文意思，默写英文单词</div>' +
        '<div class="rc-meaning"><span class="rc-pos">' + esc(w.pos || '') + '</span> ' + esc(w.cn || '').split(/[；;]/).join('<br>') + '</div>' +
        (m.ipa ? '<div class="rc-ipa">' + esc(m.ipa) + '</div>' : '') +
        '<div class="rc-speak-row"><button class="rc-btn rc-btn-sm" id="rcSpeak">🔊 听发音</button>' +
        '<button class="rc-btn rc-btn-sm" id="rcSpeakSlow">🐢 慢读</button>' +
        '<button class="rc-btn rc-btn-sm" id="rcWriteHint">音节提示</button></div>' +
        '<input class="rc-input" id="rcWrite" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="写出英文单词…">' +
        '<button class="rc-btn rc-btn-green" id="rcWriteSubmit">提交默写</button></div><div id="rcFeedback"></div>';
    }
    var side = '<aside class="rc-side">' +
      '<div class="rc-side-sec"><div class="rc-side-title">单元 / 课次</div>' + unitSelectHtml() + '</div>' +
      '<div class="rc-side-sec"><div class="rc-side-title">领读步骤</div><div class="rc-steps">' +
      READ_STEPS.map(function (s, i) { return '<div class="rc-step' + (i === step ? ' on' : '') + '"><b>' + (i + 1) + '</b> ' + s + '</div>'; }).join('') +
      '</div></div>' +
      '<div class="rc-side-sec"><div class="rc-side-title">循环</div><div class="rc-side-btns">' +
      '<button class="rc-btn rc-btn-sm' + (loopMode() === 'off' ? ' rc-on' : '') + '" data-loop="off">单遍</button>' +
      '<button class="rc-btn rc-btn-sm' + (loopMode() === 'word' ? ' rc-on' : '') + '" data-loop="word">循环本词</button>' +
      '<button class="rc-btn rc-btn-sm' + (loopMode() === 'all' ? ' rc-on' : '') + '" data-loop="all">连续全部</button></div></div>' +
      '<button class="rc-btn rc-play-btn" id="rcReadToggle">' + (C.readPlaying ? '⏸ 暂停领读' : '▶ 开始领读') + '</button>' +
      '<div class="rc-side-btns"><button class="rc-btn rc-btn-sm" id="rcStepPrev">← 上一步</button>' +
      '<button class="rc-btn rc-btn-sm" id="rcStepNext">下一步 →</button></div>' +
      '</aside>';
    var center = '';
    if (step === 0) {
      center = '<div class="rc-step-label">① 拆分音节（跟读每个音节）</div>' +
        '<div class="rc-syls" id="rcSylBox">' + sylHtmlOf(w, -1) + '</div>' +
        '<div class="rc-meta">按音节跟读：' + esc(sylPlain(w)) + '</div>' +
        '<div class="rc-speak-row"><button class="rc-btn" id="rcSpeakSyl">🔊 逐音节领读</button></div>';
    } else if (step === 1) {
      center = '<div class="rc-step-label">② 完整单词</div><div class="rc-word">' + esc(w.w) + '</div>' +
        '<div class="rc-speak-row"><button class="rc-btn" id="rcSpeak">🔊 朗读单词</button>' +
        '<button class="rc-btn rc-btn-sm" id="rcSpeakSlow">🐢 慢读</button></div>';
    } else if (step === 2) {
      center = '<div class="rc-step-label">③ 音标（英式）</div>' +
        '<div class="rc-ipa rc-ipa-lg">' + esc(m.ipa || '—') + '</div>' +
        '<div class="rc-speak-row"><button class="rc-btn" id="rcSpeak">🔊 听发音</button></div>';
    } else if (step === 3) {
      center = '<div class="rc-step-label">④ 词性 + 中文释义</div>' +
        '<div class="rc-word-sm">' + esc(w.w) + '</div>' +
        '<div class="rc-meaning rc-meaning-lg"><span class="rc-pos">' + esc(w.pos || '') + '</span> ' +
        esc(w.cn || '').split(/[；;]/).join('<br>') + '</div>';
    } else {
      var pat = sentencePattern(ex && ex.en);
      center = '<div class="rc-step-label">⑤ 课文例句 + 翻译（听一遍，再跟读一遍）</div>' +
        (ex && ex.en
          ? '<div class="rc-example rc-example-lg"><div class="rc-ex-en">' + esc(ex.en) + '</div>' +
            '<div class="rc-ex-cn">' + esc(sentenceCn(ex.en)) + '</div></div>' +
            '<div class="rc-pattern"><b>句子成分：' + esc(pat.name) + '</b><br><small>' + esc(pat.detail) + '</small></div>' +
            '<div class="rc-speak-row"><button class="rc-btn" id="rcSpeakEx">🔊 听例句</button>' +
            '<button class="rc-btn rc-btn-sm" id="rcFollow">🎤 我跟读</button></div>' +
            '<div id="rcFollowBox"></div>'
          : '<div class="rc-meta">本课暂无可显示的课文例句</div>' +
            '<div class="rc-speak-row"><button class="rc-btn" id="rcSpeak">🔊 朗读单词</button></div>');
    }
    var main = '<section class="rc-main">' + center +
      '<button class="rc-btn rc-btn-green rc-start-write" id="rcStartWrite">✍️ 记住了，开始默写</button></section>';
    var strip = '<div class="rc-strip-wrap"><div class="rc-strip-label">本单元单词（点卡片切换）</div>' +
      '<div class="rc-strip">' + wordStripHtml() + '</div></div>';
    return head + '<div class="rc-reader">' + side + main + '</div>' + strip;
  }

  function stepDuration(step) {
    var rate = rs().rate || 0.7, base = [1700, 1300, 1000, 1500, 4200];
    return Math.max(700, base[step] / rate);
  }
  function playReadStep(autoNext) {
    if (C.view !== 'read' || C.phase !== 'study') return;
    var w = C.words[C.idx]; if (!w) return;
    var step = C.readStep;
    clearT(); clearSylHighlight();
    if (step === 0) readAlong(w.w, (rs().rate || 0.7) <= 0.65);
    else if (step === 1 || step === 2) say(w.w, false);
    else if (step === 3) say(w.w + ', ' + (w.cn || '').split(/[；;]/)[0], false, true);
    else {
      var ex = C.cfg.getExample ? C.cfg.getExample(w, C.unitId) : null;
      if (ex && ex.en) say(ex.en, false); else say(w.w, false);
    }
    if (autoNext && C.readPlaying) setT(function () { nextReadStep(true); }, stepDuration(step));
  }
  function nextReadStep(fromAuto) {
    if (C.view !== 'read' || C.phase !== 'study') return;
    var w = C.words[C.idx]; if (!w) return;
    if (C.readStep < 4) { C.readStep++; render(); if (fromAuto || C.readPlaying) playReadStep(!!fromAuto); return; }
    var lm = loopMode();
    if (lm === 'word') { C.readStep = 0; render(); if (C.readPlaying) playReadStep(true); return; }
    if (C.idx < C.words.length - 1) {
      C.idx++; C.readStep = 0; C.hintUsed = false; C.cnShown = false; render();
      if (lm === 'all' || (fromAuto && C.readPlaying)) playReadStep(!!fromAuto);
      return;
    }
    C.readPlaying = false; toast('本单元领读完成，可以开始默写了'); render();
  }
  function prevReadStep() {
    if (C.readStep > 0) { C.readStep--; render(); }
    else if (C.idx > 0) { C.idx--; C.readStep = 4; render(); }
  }
  function startReadLoop() { C.readPlaying = true; render(); playReadStep(true); }
  function stopRead() { C.readPlaying = false; clearT(); clearSylHighlight(); }

  /* 逐音节领读 */
  function speakSyllables() {
    var w = C.words[C.idx]; if (!w) return;
    var parts = sylPartsOf(w), rate = rs().rate || 0.7, i = 0;
    clearT(); clearSylHighlight();
    function one() {
      if (i >= parts.length || C.view !== 'read') { clearSylHighlight(); return; }
      try {
        var nodes = (host() || document).querySelectorAll('.rc-syl-unit');
        nodes.forEach(function (n) { n.classList.remove('on'); });
        if (nodes[i]) nodes[i].classList.add('on');
      } catch (e) {}
      say(parts[i], true, false, { done: function () { i++; setT(one, 220 / rate); } });
    }
    one();
  }

  /* 跟读：有语音识别就展示孩子读的内容，否则手动确认 */
  function doFollow() {
    var w = C.words[C.idx]; if (!w) return;
    var box = document.getElementById('rcFollowBox'); if (!box) return;
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      try {
        var rec = new SR(); rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 1;
        box.innerHTML = '<div class="rc-follow-on">🎤 正在听你读…</div>';
        rec.onresult = function (ev) {
          var said = ev.results[0][0].transcript || '';
          box.innerHTML = '<div class="rc-follow-res">你读的是：<b>' + esc(said) + '</b></div>' +
            '<div class="rc-meta">' + (normSent(said) === normSent(w.w) ? '✓ 读对了，继续！' : '再听一遍示范，然后重试') + '</div>';
        };
        rec.onerror = function () { followManual(box); };
        rec.start();
        return;
      } catch (e) {}
    }
    followManual(box);
  }
  function followManual(box) {
    box.innerHTML = '<div class="rc-follow-on">请大声跟读例句</div>' +
      '<button class="rc-btn rc-btn-sm" id="rcFollowDone">✓ 我读好了</button>';
    var b = document.getElementById('rcFollowDone');
    if (b) b.onclick = function () { box.innerHTML = '<div class="rc-follow-res">👍 很棒，继续下一词</div>'; };
  }

  /* ===== 模式2：单词喊麦（分音节重读带节拍 × 2） ===== */
  var _audioCtx = null;
  function beatClick() {
    try {
      if (!_audioCtx) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; _audioCtx = new AC(); }
      var o = _audioCtx.createOscillator(), g = _audioCtx.createGain();
      o.connect(g); g.connect(_audioCtx.destination);
      o.frequency.value = 880; o.type = 'square';
      g.gain.setValueAtTime(0.06, _audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, _audioCtx.currentTime + 0.09);
      o.start(); o.stop(_audioCtx.currentTime + 0.1);
    } catch (e) {}
  }
  function viewChant() {
    var w = C.words[C.idx]; if (!w) return '';
    var parts = sylPartsOf(w);
    var title = C.reviewMode ? '今日复习' : C.cfg.unitName(C.unitId);
    var beats = parts.map(function (p, i) {
      return '<div class="rc-beat' + (C.chant.running && i === C.chant.si ? ' on' : '') + '" data-beat="' + i + '">' +
        '<span class="rc-beat-num">' + (CIRCLED[i] || (i + 1)) + '</span>' +
        '<span class="rc-beat-syl">' + esc(p) + '</span></div>';
    }).join('<span class="rc-beat-sep">·</span>');
    return '<div class="rc-head rc-head-back"><button class="rc-back" id="rcBackModes">← 模式选择</button>' +
      '<h2>🥁 单词喊麦</h2><p>' + esc(title) + ' · 第 ' + (C.idx + 1) + '/' + C.words.length + ' 词 · 每词读 2 遍</p>' +
      '<div class="rc-progress rc-progress-lg"><i style="width:' + (C.idx / C.words.length * 100) + '%"></i></div></div>' +
      '<div class="rc-chant-card">' +
      '<div class="rc-chant-label">分音节重读 · 带上节拍</div>' +
      '<div class="rc-beats" id="rcBeats">' + beats + '</div>' +
      '<div class="rc-word">' + esc(w.w) + '</div>' +
      (meta(w.w).ipa ? '<div class="rc-ipa">' + esc(meta(w.w).ipa) + '</div>' : '') +
      '<div class="rc-meaning"><span class="rc-pos">' + esc(w.pos || '') + '</span> ' + esc(w.cn || '').split(/[；;]/).join('<br>') + '</div>' +
      '<div class="rc-chant-loop">第 ' + Math.min(2, C.chant.loop + 1) + ' / 2 遍</div>' +
      '<div class="rc-speak-row"><button class="rc-btn rc-btn-green" id="rcChantToggle">' + (C.chant.running ? '⏸ 停止' : '▶ 开始喊麦') + '</button>' +
      '<button class="rc-btn rc-btn-sm" id="rcChantNext">下一个词 →</button></div>' +
      '</div>' +
      '<div class="rc-strip-wrap"><div class="rc-strip-label">本单元单词</div><div class="rc-strip">' + wordStripHtml() + '</div></div>';
  }
  function chantStart() { C.chant.running = true; C.chant.si = 0; C.chant.loop = 0; render(); chantStep(); }
  function chantStop() {
    C.chant.running = false; clearT();
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
    render();
  }
  function chantStep() {
    if (!C.chant.running || C.view !== 'chant') return;
    var w = C.words[C.idx]; if (!w) return;
    var parts = sylPartsOf(w), i = C.chant.si;
    try {
      var nodes = (host() || document).querySelectorAll('[data-beat]');
      nodes.forEach(function (n) { n.classList.remove('on'); });
      if (nodes[i]) nodes[i].classList.add('on');
    } catch (e) {}
    beatClick();
    say(parts[i], false, false, { rate: 0.85, done: function () {
      if (!C.chant.running || C.view !== 'chant') return;
      C.chant.si++;
      if (C.chant.si >= parts.length) {
        C.chant.si = 0; C.chant.loop++;
        if (C.chant.loop >= 2) {
          C.chant.running = false;
          setT(function () { if (C.idx < C.words.length - 1) { C.idx++; render(); } else { toast('喊麦完成！'); render(); } }, 600);
          render(); return;
        }
      }
      setT(chantStep, 260);
    } });
  }

  /* ===== 模式3：单词听写（报题号→读3遍→倒计时书写→答案→汇总） ===== */
  function freshDict() { return { q: 0, phase: 'num', readCount: 0, typed: '', results: [], countdown: 20, started: false }; }
  function viewDict() {
    var d = C.dict, w = C.words[d.q];
    var title = C.reviewMode ? '今日复习' : C.cfg.unitName(C.unitId);
    var head = '<div class="rc-head rc-head-back"><button class="rc-back" id="rcBackModes">← 模式选择</button>' +
      '<h2>✍️ 单词听写</h2><p>' + esc(title) + ' · 第 ' + (d.q + 1) + ' / ' + C.words.length + ' 题</p>' +
      '<div class="rc-progress rc-progress-lg"><i style="width:' + (d.q / C.words.length * 100) + '%"></i></div></div>';
    if (!w) return head;
    var body = '';
    if (d.phase === 'num') {
      body = '<div class="rc-d3-q">第 ' + (d.q + 1) + ' 题</div><div class="rc-meta">报题号中…</div>';
    } else if (d.phase === 'read') {
      body = '<div class="rc-d3-q">第 ' + (d.q + 1) + ' 题</div>' +
        '<div class="rc-d3-read">🔊 读第 <b>' + Math.min(3, d.readCount + 1) + '</b> / 3 遍</div>' +
        '<div class="rc-d3-dots"><i class="' + (d.readCount >= 0 ? 'on' : '') + '"></i><i class="' + (d.readCount >= 1 ? 'on' : '') + '"></i><i class="' + (d.readCount >= 2 ? 'on' : '') + '"></i></div>' +
        '<div class="rc-speak-row"><button class="rc-btn rc-btn-sm" id="rcD3Replay">🔊 再听一遍</button></div>';
    } else if (d.phase === 'write') {
      body = '<div class="rc-d3-q">第 ' + (d.q + 1) + ' 题</div>' +
        '<div class="rc-d3-timer" id="rcD3Timer">' + d.countdown + ' 秒</div>' +
        '<div class="rc-meta">倒计时结束自动出答案，也可提前提交</div>' +
        '<input class="rc-input" id="rcD3Input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="写出听到的单词…" value="' + esc(d.typed) + '">' +
        '<button class="rc-btn rc-btn-green" id="rcD3Submit">提交答案</button>';
    } else {
      var ok = d.lastOK;
      body = '<div class="rc-fb ' + (ok ? 'ok' : 'no') + '">' +
        '<b>' + (ok ? '✓ 写对了' : '✗ 正确答案是') + '</b>' +
        '<div class="rc-word">' + esc(w.w) + '</div>' +
        (meta(w.w).ipa ? '<div class="rc-ipa">' + esc(meta(w.w).ipa) + '</div>' : '') +
        '<div class="rc-syls">' + sylHtmlOf(w, -1) + '</div>' +
        '<div class="rc-meta"><span class="rc-pos">' + esc(w.pos || '') + '</span> ' + esc(w.cn || '') + '</div>' +
        '<button class="rc-btn rc-btn-green" id="rcD3Next">' + (d.q >= C.words.length - 1 ? '看看汇总' : '下一题 →') + '</button></div>';
    }
    return head + '<div class="rc-d3-card">' + body + '</div>';
  }
  function d3StartQuestion() {
    var d = C.dict; if (!C.words[d.q]) return;
    d.phase = 'num'; d.readCount = 0; d.typed = ''; d.countdown = 20; render();
    sayNumber(d.q + 1, function () {
      if (C.view !== 'dict' || d.phase !== 'num') return;
      d.phase = 'read'; render(); d3ReadWord();
    });
  }
  function d3ReadWord() {
    var d = C.dict, w = C.words[d.q]; if (!w) return;
    render();
    say(w.w, false, false, { done: function () {
      if (C.view !== 'dict' || d.phase !== 'read') return;
      d.readCount++;
      if (d.readCount >= 3) setT(d3StartWrite, 500);
      else setT(d3ReadWord, 700);
    } });
  }
  function d3StartWrite() {
    var d = C.dict; if (C.view !== 'dict') return;
    d.phase = 'write'; d.countdown = 20; render(); d3Tick();
    var inp = document.getElementById('rcD3Input');
    if (inp) setTimeout(function () { try { inp.focus(); } catch (e) {} }, 60);
  }
  function d3Tick() {
    var d = C.dict; if (C.view !== 'dict' || d.phase !== 'write') return;
    var el = document.getElementById('rcD3Timer');
    if (el) el.textContent = d.countdown + ' 秒';
    if (d.countdown <= 0) { d3Submit(); return; }
    d.countdown--; setT(d3Tick, 1000);
  }
  function d3Submit() {
    var d = C.dict, w = C.words[d.q]; if (!w || d.phase !== 'write') return;
    var inp = document.getElementById('rcD3Input');
    var val = String((inp && inp.value) || d.typed || '').trim();
    var ok = normSent(val) === normSent(w.w);
    d.lastOK = ok; d.typed = val;
    d.results.push({ w: w.w, cn: w.cn, ok: ok, typed: val });
    updateSched(w.w, ok, C.reviewMode ? (schedGet(w.w) || {}).unitId : C.unitId);
    var r = rs(), box = r.errors[C.unitId] || (r.errors[C.unitId] = {});
    if (!ok) { if (!box[w.w]) box[w.w] = { count: 0, ts: 0, cleared: false }; box[w.w].count++; box[w.w].ts = Date.now(); box[w.w].cleared = false; }
    else if (box[w.w]) box[w.w].cleared = true;
    var us = unitState(C.unitId); us.learned[w.w] = true; us.lastAt = Date.now();
    r.canCheckin = true; save(); d.phase = 'answer'; render();
  }
  function d3Next() {
    var d = C.dict;
    if (d.q >= C.words.length - 1) { clearT(); C.view = 'dictsum'; render(); return; }
    d.q++; d3StartQuestion();
  }
  function viewDictSum() {
    var d = C.dict, right = d.results.filter(function (x) { return x.ok; }).length;
    var rate = d.results.length ? Math.round(right / d.results.length * 100) : 0;
    var rows = d.results.map(function (x, i) {
      return '<tr><td>' + (i + 1) + '</td><td><b>' + esc(x.w) + '</b></td><td>' + esc(x.cn || '') + '</td>' +
        '<td>' + (x.typed ? esc(x.typed) : '（未作答）') + '</td><td class="' + (x.ok ? 'ok' : 'no') + '">' + (x.ok ? '✓' : '✗') + '</td></tr>';
    }).join('');
    return '<div class="rc-head"><h2>听写汇总</h2><p>共 ' + d.results.length + ' 题 · 答对 ' + right + ' 题 · 正确率 ' + rate + '%</p></div>' +
      '<div class="rc-stat-row"><div class="rc-stat"><b>' + right + '</b><small>答对</small></div>' +
      '<div class="rc-stat"><b>' + (d.results.length - right) + '</b><small>答错</small></div>' +
      '<div class="rc-stat"><b>' + rate + '%</b><small>正确率</small></div></div>' +
      '<div class="rc-card"><table class="rc-table"><thead><tr><th>#</th><th>单词</th><th>释义</th><th>你写的</th><th>判定</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="rc-card"><button class="rc-btn rc-btn-green" id="rcD3Checkin">去打卡</button>' +
      '<button class="rc-btn rc-btn-sm" id="rcD3Again">再听写一遍</button>' +
      '<button class="rc-btn rc-btn-sm" id="rcD3Home">返回首页</button></div>';
  }

  /* ===== 默写/成绩/打卡 ===== */
  function viewResult() {
    var right = C.results.filter(function (x) { return x.correct; }).length;
    var wrong = C.results.length - right, rate = C.results.length ? Math.round(right / C.results.length * 100) : 0;
    var list = C.results.filter(function (x) { return !x.correct; });
    var title = C.reviewMode ? '今日复习（到期词）' : C.cfg.unitName(C.unitId);
    return '<div class="rc-head"><h2>本单元成绩</h2><p>' + esc(title) + '</p></div>' +
      '<div class="rc-stat-row"><div class="rc-stat"><b>' + right + '</b><small>答对</small></div>' +
      '<div class="rc-stat"><b>' + wrong + '</b><small>答错</small></div>' +
      '<div class="rc-stat"><b>' + rate + '%</b><small>正确率</small></div></div>' +
      (list.length ? '<div class="rc-card"><div class="rc-sec-title">错词清单</div><div class="rc-chips">' +
        list.map(function (x) { return '<span class="rc-chip rc-chip-red">' + esc(x.w) + '</span>'; }).join('') +
        '</div><button class="rc-btn" id="rcRedo">重测错题</button></div>' : '') +
      '<div class="rc-card"><div class="rc-sec-title">' + (list.length ? '完成学习，可先打卡' : '全部答对，单元已完成！') + '</div>' +
      '<button class="rc-btn rc-btn-green" id="rcGoCheckin">去打卡</button>' +
      '<button class="rc-btn rc-btn-sm" id="rcBackHome2">返回首页</button></div>';
  }
  function viewCheckin() {
    var info = checkinInfo();
    var anim = C.checkinJustDone ? '<div class="rc-checkin-anim">打卡成功！连续 ' + info.streak + ' 天</div>' : '';
    C.checkinJustDone = false;
    return '<div class="rc-head"><h2>今日打卡</h2><p>' + esc(today()) + '</p></div>' + anim +
      '<div class="rc-card rc-checkin-card"><div class="rc-checkin-num">' + info.streak + '</div><div class="rc-meta">连续打卡天数</div>' +
      '<div class="rc-dots">' + info.recent.map(function (d) { return '<div class="rc-dot-wrap"><span class="rc-dot ' + (d.done ? 'on' : '') + '"></span><small>' + esc(d.label) + '</small></div>'; }).join('') + '</div>' +
      (info.done ? '<div class="rc-done">今日已打卡 ✓ 明天继续加油</div>'
        : (info.can ? '<button class="rc-btn rc-btn-green" id="rcCheckinBtn">今日打卡</button>' : '<div class="rc-meta">完成一个单元的学习后即可打卡</div>')) +
      '</div><button class="rc-btn rc-btn-sm" id="rcBackHome2">返回首页</button>';
  }

  /* ===== 渲染 ===== */
  function render() {
    if (C.lastView && C.lastView !== C.view) { clearT(); }
    C.lastView = C.view;
    var h = host(); if (!h) return;
    var html = '';
    if (C.view === 'home') html = viewHome();
    else if (C.view === 'units') html = viewUnits(C.bookId);
    else if (C.view === 'modes') html = viewModes();
    else if (C.view === 'read') html = viewRead();
    else if (C.view === 'chant') html = viewChant();
    else if (C.view === 'dict') html = viewDict();
    else if (C.view === 'dictsum') html = viewDictSum();
    else if (C.view === 'result') html = viewResult();
    else if (C.view === 'checkin') html = viewCheckin();
    h.innerHTML = html;
    bind();
    C.cfg.onRender && C.cfg.onRender();
    if (C.view === 'read' && C.phase === 'study') {
      try { var act = h.querySelector('.rc-strip-card.on'); if (act && act.scrollIntoView) act.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); } catch (e) {}
    }
    var inp3 = document.getElementById('rcD3Input');
    if (inp3) inp3.onkeydown = function (e) { if (e.key === 'Enter') d3Submit(); };
  }

  /* ===== 事件 ===== */
  function bind() {
    var q = function (id) { return document.getElementById(id); };
    var on = function (id, fn) { var e = q(id); if (e) e.onclick = fn; };
    on('rcBackHome', function () { stopRead(); C.view = 'home'; render(); });
    on('rcBackHome2', function () { C.view = 'home'; render(); });
    on('rcBackUnits', function () { stopRead(); C.view = 'units'; render(); });
    on('rcBackModes', function () { stopRead(); C.chant.running = false; C.view = 'modes'; render(); });
    on('rcCheckinBtn', doCheckin);
    on('rcGoCheckin', function () { C.view = 'checkin'; render(); });
    on('rcReviewBtn', startReview);

    // 领读朗读
    on('rcSpeak', function () { var w = C.words[C.idx]; if (w) say(w.w, false); });
    on('rcSpeakSlow', function () { var w = C.words[C.idx]; if (w) say(w.w, true); });
    on('rcSpeakSyl', speakSyllables);
    on('rcSpeakEx', function () { var w = C.words[C.idx], ex = C.cfg.getExample ? C.cfg.getExample(w, C.unitId) : null; if (ex && ex.en) say(ex.en, false); });
    on('rcFollow', doFollow);
    on('rcReadToggle', function () { if (C.readPlaying) stopRead(); else startReadLoop(); });
    on('rcStepNext', function () { stopRead(); nextReadStep(false); });
    on('rcStepPrev', function () { stopRead(); prevReadStep(); });
    on('rcStartWrite', function () { stopRead(); C.phase = 'write'; C.hintUsed = false; render(); });

    // 喊麦
    on('rcChantToggle', function () { if (C.chant.running) chantStop(); else chantStart(); });
    on('rcChantNext', function () { chantStop(); if (C.idx < C.words.length - 1) { C.idx++; render(); } else toast('已经是最后一词'); });

    // 听写
    on('rcD3Replay', function () { var w = C.words[C.dict.q]; if (w) say(w.w, false); });
    on('rcD3Submit', d3Submit);
    on('rcD3Next', d3Next);
    on('rcD3Checkin', doCheckin);
    on('rcD3Again', function () { C.dict = freshDict(); render(); });
    on('rcD3Home', function () { C.view = 'home'; render(); });

    // 提示
    on('rcShowCn', function () { if (C.hintUsed) { toast('这一轮已经用过提示啦'); return; } C.hintUsed = true; C.cnShown = true; render(); });
    on('rcHint', function () { if (C.hintUsed) { toast('这个词已经用过提示啦'); return; } C.hintUsed = true; var w = C.words[C.idx]; if (!w) return; var f = q('rcFeedback'); if (f) f.innerHTML = '<div class="rc-fb rc-fb-tip">音节拆分：' + esc(sylPlain(w)) + '</div>'; });
    on('rcWriteHint', function () { if (C.hintUsed) { toast('这个词已经用过提示啦'); return; } C.hintUsed = true; var w = C.words[C.idx]; if (!w) return; var f = q('rcFeedback'); if (f) f.innerHTML = '<div class="rc-fb rc-fb-tip">音节拆分：' + esc(sylPlain(w)) + '</div>'; });

    on('rcWriteSubmit', submitWrite);
    on('rcSubmit', submitAnswer);
    on('rcRedo', function () { C.redo = true; C.hintUsed = false; C.cnShown = false; C.idx = 0; C.view = 'read'; C.words = C.redoWords.slice(); C.results = []; C.phase = 'write'; render(); });

    var wr = q('rcWrite');
    if (wr) { wr.onkeydown = function (e) { if (e.key === 'Enter') submitWrite(); }; setTimeout(function () { try { wr.focus(); } catch (e) {} }, 80); }

    host().querySelectorAll('[data-book]').forEach(function (e) { e.onclick = function () { C.bookId = e.dataset.book; C.view = 'units'; render(); }; });
    host().querySelectorAll('[data-unit]').forEach(function (e) { e.onclick = function () { startLearn(e.dataset.unit); }; });
    host().querySelectorAll('[data-mode]').forEach(function (e) { e.onclick = function () { startMode(e.dataset.mode); }; });
    host().querySelectorAll('[data-strip]').forEach(function (e) { e.onclick = function () { var i = Number(e.dataset.strip); if (!isNaN(i) && i >= 0 && i < C.words.length) { stopRead(); C.chant.running = false; C.idx = i; C.readStep = 0; C.phase = 'study'; C.view = 'read'; render(); } }; });
    host().querySelectorAll('[data-rate]').forEach(function (e) { e.onclick = function () { rs().rate = Number(e.dataset.rate); save(); render(); toast('语速已设置'); }; });
    host().querySelectorAll('[data-loop]').forEach(function (e) { e.onclick = function () { stopRead(); rs().loopMode = e.dataset.loop; save(); render(); toast('循环：' + ({ off: '单遍', word: '循环本词', all: '连续全部' }[e.dataset.loop] || '单遍')); }; });
    host().querySelectorAll('[data-dmode]').forEach(function (e) { e.onclick = function () { rs().dictMode = e.dataset.dmode; save(); render(); }; });
    host().querySelectorAll('[data-auto]').forEach(function (e) { e.onclick = function () { rs().autoPlay = e.dataset.auto === 'on'; save(); render(); toast('自动朗读已' + (rs().autoPlay ? '开启' : '关闭')); }; });
    var sel = q('rcUnitSel'); if (sel) sel.onchange = function () { stopRead(); startLearn(sel.value); };
  }

  /* ===== 流程入口 ===== */
  function startLearn(unitId) {
    var u = unitOf(unitId); if (!u) return;
    var words = pickWords(u);
    C.unitId = unitId; C.reviewMode = false; C.words = words; C.idx = 0;
    C.phase = 'study'; C.readStep = 0; C.unknown = []; C.results = []; C.redo = false;
    C.hintUsed = false; C.cnShown = false; stopRead(); C.chant.running = false;
    C.view = words.length ? 'modes' : 'units'; render();
  }
  function startMode(mode) {
    C.mode = mode; stopRead(); C.chant.running = false;
    if (mode === 'read') {
      C.view = 'read'; C.phase = 'study'; C.readStep = 0; render();
      if (autoPlay()) setT(function () { if (C.view === 'read' && C.phase === 'study') startReadLoop(); }, 240);
    } else if (mode === 'chant') {
      C.chant = { running: false, si: 0, loop: 0 }; C.view = 'chant'; render();
    } else {
      C.dict = freshDict(); C.view = 'dict'; render();
      setT(function () { if (C.view === 'dict' && !C.dict.started) { C.dict.started = true; d3StartQuestion(); } }, 120);
    }
  }

  /* 默写提交：判分 → 更新艾宾浩斯 */
  function submitWrite() {
    var input = document.getElementById('rcWrite'); if (!input || input.disabled) return;
    var w = C.words[C.idx]; if (!w) return;
    var val = String(input.value || '').trim(); if (!val) { toast('先写出单词再提交哦'); return; }
    var correct = normSent(val) === normSent(w.w); input.disabled = true;
    updateSched(w.w, correct, C.reviewMode ? (schedGet(w.w) || {}).unitId : C.unitId);
    var s = schedOf(w.w), r = rs(), us = unitState(C.unitId), now = Date.now();
    us.learned[w.w] = true; us.lastAt = now; r.marks[w.w] = { know: correct, ts: now };
    var box = r.errors[C.unitId] || (r.errors[C.unitId] = {});
    if (correct) { if (box[w.w]) box[w.w].cleared = true; }
    else { if (!box[w.w]) box[w.w] = { count: 0, ts: 0, cleared: false }; box[w.w].count++; box[w.w].ts = now; box[w.w].cleared = false; }
    save();
    var m = meta(w.w), f = document.getElementById('rcFeedback');
    var nextTip = correct ? (s.mastered ? '🎉 已确认背下，以后很少再出现' : '✓ 记住了！下次约 ' + intervalLabel(s.level) + ' 后再复习')
      : '别急，今天和接下来几天还会按遗忘曲线再遇到它';
    if (f) {
      f.innerHTML = '<div class="rc-fb ' + (correct ? 'ok' : 'no') + '"><b>' + (correct ? '默写正确！' : '再记一下') + '</b>' +
        '<div class="rc-word">' + esc(w.w) + '</div>' + (m.ipa ? '<div class="rc-ipa">' + esc(m.ipa) + '</div>' : '') +
        '<div class="rc-syls">' + sylHtmlOf(w, -1) + '</div>' +
        '<div class="rc-meta">' + esc(w.pos || '') + ' ' + esc(w.cn || '') + '</div>' +
        '<div class="rc-fb-tip" style="margin:10px 0">' + esc(nextTip) + '</div>' +
        '<div class="rc-speak-row"><button class="rc-btn rc-btn-sm" id="rcFbSpeak">🔊 再听一遍发音</button></div>' +
        '<button class="rc-btn rc-btn-green" id="rcLearnNext">' + (C.idx >= C.words.length - 1 ? '看看成绩' : '下一词 →') + '</button></div>';
      var nb = document.getElementById('rcLearnNext'); if (nb) nb.onclick = nextLearn;
      var fb = document.getElementById('rcFbSpeak'); if (fb) fb.onclick = function () { say(w.w, false); };
      f.scrollIntoView && f.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      if (correct) { var token = C.idx + '|' + C.phase; setTimeout(function () { if (token === C.idx + '|' + C.phase && C.view === 'read' && C.phase === 'write') nextLearn(); }, 1300); }
    }
  }
  function nextLearn() {
    C.idx++; C.phase = 'study'; C.readStep = 0; C.hintUsed = false;
    if (C.idx >= C.words.length) finishSession();
    else render();
  }
  function finishSession() {
    var right = C.results.filter(function (x) { return x.correct; }).length;
    var r = rs(), s = unitState(C.unitId), box = r.errors[C.unitId] || {};
    var noError = C.results.every(function (x) { return x.correct; });
    if (noError) { s.completed = true; Object.keys(box).forEach(function (k) { if (box[k]) box[k].cleared = true; }); }
    C.redoWords = C.results.filter(function (x) { return !x.correct; }).map(function (x) { return C.words.filter(function (w) { return w.w === x.w; })[0] || { w: x.w, cn: '', pos: '' }; });
    r.canCheckin = true; save(); C.view = 'result'; render();
  }
  function submitAnswer() {
    var input = document.getElementById('rcAnswer'); if (!input || input.disabled) return;
    var w = C.words[C.idx]; if (!w) return;
    var val = String(input.value || '').trim(); if (!val) { toast('先写出单词再提交哦'); return; }
    var correct = normSent(val) === normSent(w.w); input.disabled = true;
    updateSched(w.w, correct, C.reviewMode ? (schedGet(w.w) || {}).unitId : C.unitId);
    var r = rs(), us = unitState(C.unitId), box = r.errors[C.unitId] || (r.errors[C.unitId] = {});
    if (correct) { if (box[w.w]) box[w.w].cleared = true; C.results.push({ w: w.w, correct: true }); }
    else { if (!box[w.w]) box[w.w] = { count: 0, ts: 0, cleared: false }; box[w.w].count++; box[w.w].ts = Date.now(); box[w.w].cleared = false; C.results.push({ w: w.w, correct: false }); }
    us.learned[w.w] = true; save();
    var m = meta(w.w), f = document.getElementById('rcFeedback');
    if (f) {
      f.innerHTML = '<div class="rc-fb ' + (correct ? 'ok' : 'no') + '"><b>' + (correct ? '正确！' : '再记一下') + '</b>' +
        '<div class="rc-word">' + esc(w.w) + '</div>' + (m.ipa ? '<div class="rc-ipa">' + esc(m.ipa) + '</div>' : '') +
        '<div class="rc-syls">' + sylHtmlOf(w, -1) + '</div>' +
        '<div class="rc-meta">' + esc(w.pos || '') + ' ' + esc(w.cn || '') + '</div>' +
        '<div class="rc-fb-tip" style="margin:10px 0">' + (correct ? (schedOf(w.w).mastered ? '🎉 已确认背下，以后很少再出现' : '✓ 记住了！下次约 ' + intervalLabel(schedOf(w.w).level) + ' 后再复习') : '别急，今天和接下来几天还会按遗忘曲线再遇到它') + '</div>' +
        '<div class="rc-speak-row"><button class="rc-btn rc-btn-sm" id="rcFbSpeak">🔊 再听一遍正确发音</button></div>' +
        '<button class="rc-btn rc-btn-green" id="rcNext">' + (C.idx >= C.words.length - 1 ? '看看成绩' : '下一题 →') + '</button></div>';
      var nb = document.getElementById('rcNext'); if (nb) nb.onclick = nextLearn;
      var fs = document.getElementById('rcFbSpeak'); if (fs) fs.onclick = function () { say(w.w, false); };
      f.scrollIntoView && f.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  window.ReciteCore = {
    init: function (cfg) { C.cfg = cfg; },
    render: function () { C.view = 'home'; render(); },
    say: say, reviewWords: reviewWords, checkinInfo: checkinInfo, masteredCount: masteredCount,
    /* 供自检使用 */
    _debug: {
      readAlong: readAlong, sylPartsOf: sylPartsOf, sylHtmlOf: sylHtmlOf,
      sentenceCn: sentenceCn, sentencePattern: sentencePattern, meta: meta,
      playReadStep: playReadStep, startLearn: startLearn, startMode: startMode,
      schedGet: schedGet, priority: priority, pickWords: pickWords,
      updateSched: updateSched, startReview: startReview, allUnits: function () { return C.cfg.getUnits(); }, EBB: EBB
    }
  };
})();
