'use strict';
// 把词库、样式、逻辑全部内联成一个可直接离线打开的 HTML 文件
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

const srcTags = [
  './data/grade7_old.js',      // 旧人教版 7A/7B（会被下面的新人教版覆盖）
  './data/grade8.js',
  './data/grade9.js',
  './data/zhenti.js',
  './data/nce_7a_new.js',      // 新人教版 7A（2025）覆盖旧版
  './data/nce_7b_new.js',      // 新人教版 7B 覆盖旧版
  './data/lianxi.js',          // 旧题库（用 = 赋值，必须在前）
  './data/new_lianxi_7a.js',   // 新人教版七上同步练习真题（用 push，必须在后）
  './data/new_fill_7a.js',     // 真实填空题
  './data/new_listen_7a.js',   // 课文原句听力题
  './data/word_meta.js',
  './data/word_meta_uk.js',
  './recite-core.js',
  './data/speak_data.js',
  './speak-core.js',
  './app.js'
];

for (const src of srcTags) {
  const tag = `<script src="${src}"></script>`;
  if (!html.includes(tag)) throw new Error('找不到标签: ' + tag);
  const code = fs.readFileSync(path.join(root, src), 'utf8').replace(/<\/script>/gi, '<\\/script>');
  // 用函数形式，避免 code 中的 $& $' 等被 String.replace 当作替换特殊符号
  html = html.replace(tag, () => `<script>\n${code}\n</script>`);
}

const out = path.join(root, '一课一练.html');
fs.writeFileSync(out, html, 'utf8');
console.log('已生成:', out);
console.log('大小:', (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1) + ' KB');
