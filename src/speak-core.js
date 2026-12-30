/* 口语跟读模块 - Pronunciada 端侧发音评分
   通过 window.SpeakCore.init(config) 注入宿主应用的状态、工具函数 */
(function () {
  'use strict';
  var C = {
    cfg: null, view: 'home', idx: 0, items: [], cur: null,
    scorer: null, loading: false, loadErr: '', recording: false,
    recorder: null, stream: null, chunks: [], timer: null, secs: 0,
    lastResult: null, filter: 'all', scoreHistory: []
  };
  var MODEL_URL = './models/model.onnx';
  var BUNDLE_URL = './models/pronunciada-en.bin';

  function rs() {
    var st = C.cfg.getState();
    if (!st.speak) st.speak = { scores: {}, stats: {}, lastAt: 0, weakWords: {} };
    var s = st.speak;
    if (!s.scores) s.scores = {};
    if (!s.stats) s.stats = {};
    if (!s.weakWords) s.weakWords = {};
    return s;
  }
  function save() { C.cfg.save(); }
  function esc(s) { return C.cfg.esc(s == null ? '' : String(s)); }
  function toast(m) { C.cfg.toast(m); }
  function host() { return C.cfg.host(); }
  function $(id) { return document.getElementById(id); }

  /* ===== 评分引擎（懒加载） ===== */
  async function ensureScorer() {
    if (C.scorer) return C.scorer;
    if (C.loading) return null;
    C.loading = true; C.loadErr = ''; render();
    try {
      if (!window.Pronunciada) { throw new Error('评分模块未加载'); }
      C.scorer = await window.Pronunciada.createScorer({
        lang: 'en', model: MODEL_URL, bundle: BUNDLE_URL,
        onProgress: function (p) {
          var pct = p.total ? Math.round(p.loaded / p.total * 100) : 0;
          var el = $('speakLoadPct');
          if (el) el.textContent = pct + '%';
        }
      });
    } catch (e) {
      C.loadErr = e && e.message ? e.message : String(e);
    }
    C.loading = false; render();
    return C.scorer;
  }

  /* ===== 录音 ===== */
  function startRec() {
    if (C.recording) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      toast('这个浏览器不支持录音，请用 Safari 或 Chrome 打开'); return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      C.stream = stream; C.chunks = []; C.secs = 0;
      var opts = {};
      if (window.MediaRecorder.isTypeSupported) {
        if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) opts.mimeType = 'audio/webm;codecs=opus';
        else if (MediaRecorder.isTypeSupported('audio/mp4')) opts.mimeType = 'audio/mp4';
      }
      try { C.recorder = new MediaRecorder(stream, opts); }
      catch (e) { C.recorder = new MediaRecorder(stream); }
      C.recorder.ondataavailable = function (e) { if (e.data && e.data.size) C.chunks.push(e.data); };
      C.recorder.onstop = function () {
        var blob = new Blob(C.chunks, { type: C.recorder.mimeType || 'audio/webm' });
        C.lastBlob = blob;
        scoreBlob(blob);
      };
      C.recorder.start();
      C.recording = true;
      C.timer = setInterval(function () {
        C.secs++; var el = $('speakTimer'); if (el) el.textContent = C.secs + ' 秒';
        if (C.secs >= 15) stopRec();
      }, 1000);
      render();
    }).catch(function (e) {
      toast('无法使用麦克风：请在浏览器设置里允许录音权限');
    });
  }
  function stopRec() {
    if (!C.recording) return;
    C.recording = false;
    clearInterval(C.timer);
    try { if (C.recorder && C.recorder.state !== 'inactive') C.recorder.stop(); } catch (e) {}
    if (C.stream) { C.stream.getTracks().forEach(function (t) { t.stop(); }); C.stream = null; }
    render();
  }

  /* ===== 评分 ===== */
  async function scoreBlob(blob) {
    var scorer = await ensureScorer();
    if (!scorer) return;
    var resultBox = $('speakFeedback');
    if (resultBox) resultBox.innerHTML = '<div class="sp-fb sp-fb-wait">正在分析发音…</div>';
    try {
      var buf = await blob.arrayBuffer();
      var ac = new (window.AudioContext || window.webkitAudioContext)();
      var audio = await ac.decodeAudioData(buf);
      var samples = await window.Pronunciada.to16k(audio);
      ac.close();
      var res = scorer.score(samples, C.cur.target, 0.5);
      C.lastResult = res;
      recordScore(res);
      render();
    } catch (e) {
      C.lastResult = null;
      render();
      toast('评分失败：' + (e && e.message ? e.message.slice(0, 60) : '录音可能太短'));
    }
  }

  function recordScore(res) {
    var s = rs(), id = C.cur.id, prob = Math.round((res.prob || 0) * 100);
    var hist = s.scores[id] || (s.scores[id] = []);
    hist.push({ t: Date.now(), p: prob });
    if (hist.length > 20) hist.shift();
    s.lastAt = Date.now();
    // 弱词：得分低于 60% 的词进入重点复习
    (res.words || []).forEach(function (w) {
      var k = String(w.text || '').toLowerCase().replace(/[^a-z']/g, '');
      if (!k) return;
      if ((w.prob || 0) < 0.6) {
        var e = s.weakWords[k] || (s.weakWords[k] = { count: 0, last: 0 });
        e.count++; e.last = Date.now();
      } else if (s.weakWords[k]) {
        s.weakWords[k].cleared = true; s.weakWords[k].last = Date.now();
      }
    });
    save();
  }

  /* ===== 视图 ===== */
  function viewHome() {
    var s = rs(), items = C.cfg.getItems(), done = 0, sum = 0, n = 0;
    Object.keys(s.scores).forEach(function (k) {
      var a = s.scores[k]; if (a.length) { done++; sum += a[a.length - 1].p; n++; }
    });
    var avg = n ? Math.round(sum / n) : 0;
    var weak = Object.keys(s.weakWords).filter(function (k) {
      return !s.weakWords[k].cleared && s.weakWords[k].count > 0;
    });
    var filtered = items.filter(function (x) {
      if (C.filter === 'weak') return weak.indexOf(x.sentence.toLowerCase().replace(/[^a-z']/g, '').split(' ')[0]) >= 0 || weak.some(function (w) { return x.sentence.toLowerCase().indexOf(w) >= 0; });
      if (C.filter === 'unlearned') return !s.scores[x.id];
      return true;
    });
    return '<div class="rc-head"><h2>口语跟读</h2><p>' + esc(C.cfg.childName) + ' · ' + esc(C.cfg.todayKey()) + '</p></div>' +
      '<div class="rc-stat-row">' +
        '<div class="rc-stat"><b>' + avg + '%</b><small>平均发音分</small></div>' +
        '<div class="rc-stat"><b>' + done + '</b><small>练过的句子</small></div>' +
        '<div class="rc-stat"><b>' + weak.length + '</b><small>待加强的词</small></div>' +
      '</div>' +
      '<div class="sp-filters">' +
        '<button class="sp-filter' + (C.filter === 'all' ? ' on' : '') + '" data-spfilter="all">全部 ' + items.length + '</button>' +
        '<button class="sp-filter' + (C.filter === 'weak' ? ' on' : '') + '" data-spfilter="weak">待加强</button>' +
        '<button class="sp-filter' + (C.filter === 'unlearned' ? ' on' : '') + '" data-spfilter="unlearned">没练过</button>' +
      '</div>' +
      (weak.length ? '<div class="rc-card"><div class="rc-sec-title">重点加强 <span class="rc-tag rc-tag-amber">' + weak.length + ' 词</span></div><div class="rc-chips">' +
        weak.slice(0, 20).map(function (k) { return '<span class="rc-chip rc-chip-red">' + esc(k) + '</span>'; }).join('') + '</div></div>' : '') +
      '<div class="rc-sec-title rc-sec-gap">选择句子跟读</div>' +
      filtered.slice(0, 60).map(function (x, i) {
        var sc = s.scores[x.id], last = sc && sc.length ? sc[sc.length - 1].p : null;
        var mark = last == null ? '<span class="rc-tag">未练</span>' :
          '<span class="rc-tag ' + (last >= 80 ? 'rc-tag-green' : 'rc-tag-amber') + '">' + last + '%</span>';
        return '<div class="rc-card rc-unit sp-item" data-spid="' + esc(x.id) + '">' +
          '<div class="rc-unit-head"><b>' + esc(x.sentence) + '</b>' + mark + '</div>' +
          '<div class="rc-meta">' + esc(x.source || '') + '</div></div>';
      }).join('') +
      '<div class="rc-foot">共 ' + filtered.length + ' 句 · 点句子开始跟读</div>';
  }

  function viewPractice() {
    var x = C.cur; if (!x) return '';
    var s = rs(), hist = s.scores[x.id] || [];
    var best = hist.length ? Math.max.apply(null, hist.map(function (h) { return h.p; })) : 0;
    var words = (x.target.words || []).map(function (w) {
      return '<span class="sp-word">' + esc(w.text) + '</span>';
    }).join(' ');
    var body = '<div class="rc-head rc-head-back"><button class="rc-back" id="spBack">← 句子列表</button>' +
      '<h2>跟读练习</h2><p>' + esc(x.source || '') + ' · 最好成绩 ' + best + '%</p></div>' +
      '<div class="rc-card sp-practice">' +
        '<div class="sp-sentence">' + esc(x.sentence) + '</div>' +
        '<div class="sp-words">' + words + '</div>' +
        '<div class="rc-speak-row"><button class="rc-btn" id="spListen">🔊 听示范</button>' +
        '<button class="rc-btn rc-btn-sm" id="spListenSlow">🐢 慢读</button></div>' +
      '</div>';

    if (C.loading) {
      body += '<div class="rc-card sp-load"><div>首次使用要下载发音评分模型（约 60 MB），只下载一次</div>' +
        '<div class="sp-loadbar"><i id="speakLoadBar"></i></div><div class="rc-meta">已加载 <span id="speakLoadPct">0%</span></div></div>';
    } else if (C.loadErr) {
      body += '<div class="rc-card"><div class="rc-meta">发音评分加载失败：' + esc(C.loadErr) + '</div>' +
        '<button class="rc-btn" id="spRetry">重试加载</button></div>';
    } else {
      body += '<div class="rc-card sp-record">' +
        (C.recording
          ? '<div class="sp-recording"><span class="sp-dot"></span> 正在录音 <b id="speakTimer">' + C.secs + '</b> 秒</div>' +
            '<button class="rc-btn" id="spStop">⏹ 读完点这里</button>'
          : '<div class="rc-meta">点下面的按钮开始录音，大声读出上面的句子（最多 15 秒）</div>' +
            '<button class="rc-btn rc-btn-green" id="spStart">🎤 开始录音跟读</button>') +
        '</div><div id="speakFeedback">' + feedbackHtml() + '</div>';
    }
    body += '<div class="rc-actions"><button class="rc-btn rc-btn-ghost" id="spPrev">上一句</button>' +
      '<button class="rc-btn" id="spNext">下一句</button></div>';
    return body;
  }

  function feedbackHtml() {
    var r = C.lastResult; if (!r) return '';
    var pct = Math.round((r.prob || 0) * 100);
    var color = pct >= 80 ? 'ok' : (pct >= 60 ? 'mid' : 'no');
    var label = pct >= 85 ? '发音很棒！' : (pct >= 70 ? '不错，再练练个别词' : '再多听几遍，慢慢读');
    var wordsHtml = (r.words || []).map(function (w) {
      var wp = Math.round((w.prob || 0) * 100);
      var c = wp >= 80 ? 'ok' : (wp >= 60 ? 'mid' : 'no');
      var phones = (w.phones || []).map(function (p) {
        var pp = Math.round((p.prob || 0) * 100);
        return '<span class="sp-phone ' + (pp >= 80 ? 'ok' : 'no') + '">' + esc(p.ipa) + '</span>';
      }).join('');
      return '<div class="sp-word-score ' + c + '"><b>' + esc(w.text) + '</b> <span>' + wp + '%</span>' +
        '<div class="sp-phones">' + phones + '</div></div>';
    }).join('');
    return '<div class="rc-fb sp-fb ' + color + '"><div class="sp-big">' + pct + '%</div><b>' + label + '</b>' +
      '<div class="rc-meta">逐词发音（点上面的 🔊 再听示范）</div><div class="sp-word-grid">' + wordsHtml + '</div>' +
      '<div class="rc-speak-row"><button class="rc-btn rc-btn-green" id="spAgain">再读一遍</button></div></div>';
  }

  function render() {
    var h = host(); if (!h) return;
    h.innerHTML = C.view === 'practice' ? viewPractice() : viewHome();
    bind();
    C.cfg.onRender && C.cfg.onRender();
  }

  function bind() {
    $$('[data-spfilter]').forEach(function (e) {
      e.onclick = function () { C.filter = e.dataset.spfilter; render(); };
    });
    $$('[data-spid]').forEach(function (e) {
      e.onclick = function () {
        var it = C.cfg.getItems().filter(function (x) { return x.id === e.dataset.spid; })[0];
        if (!it) return;
        C.cur = it; C.view = 'practice'; C.lastResult = null; render();
      };
    });
    on('spBack', function () { C.view = 'home'; C.lastResult = null; render(); });
    on('spPrev', function () { move(-1); });
    on('spNext', function () { move(1); });
    on('spListen', function () { C.cfg.say(C.cur.sentence, false); });
    on('spListenSlow', function () { C.cfg.say(C.cur.sentence, true); });
    on('spStart', startRec);
    on('spStop', stopRec);
    on('spAgain', function () { C.lastResult = null; render(); });
    on('spRetry', function () { ensureScorer(); });
  }
  function $$(sel) { return Array.prototype.slice.call(host().querySelectorAll(sel)); }
  function on(id, fn) { var e = $(id); if (e) e.onclick = fn; }
  function move(d) {
    var items = C.cfg.getItems(), i = items.indexOf(C.cur);
    i = (i + d + items.length) % items.length;
    C.cur = items[i]; C.lastResult = null; render();
  }

  window.SpeakCore = {
    init: function (cfg) { C.cfg = cfg; },
    render: function () { C.view = 'home'; render(); },
    weakWords: function () {
      var s = rs();
      return Object.keys(s.weakWords).filter(function (k) { return !s.weakWords[k].cleared; });
    },
    stats: function () {
      var s = rs(), n = 0, sum = 0;
      Object.keys(s.scores).forEach(function (k) {
        var a = s.scores[k]; if (a.length) { n++; sum += a[a.length - 1].p; }
      });
      return { practiced: n, avg: n ? Math.round(sum / n) : 0, weak: window.SpeakCore.weakWords().length };
    }
  };
})();
