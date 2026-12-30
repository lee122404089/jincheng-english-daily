// 发音评分引擎加载器：从 API 模块导入，挂到 window 供 speak-core.js 使用
import { createScorer, to16k, LANGUAGES } from './pronunciada-api.mjs';
window.Pronunciada = { createScorer: createScorer, to16k: to16k, LANGUAGES: LANGUAGES };
window.dispatchEvent(new Event('pronunciada-ready'));
