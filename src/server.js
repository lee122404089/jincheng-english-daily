'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, 'data');
const STORE_DIR = process.env.STORE_DIR || path.join(ROOT, 'store');
const USERS_FILE = path.join(STORE_DIR, 'users.json');
const STATES_DIR = path.join(STORE_DIR, 'states');

for (const dir of [STORE_DIR, STATES_DIR]) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function readJson(file, fallback) {
  try {
    if (!fs.existsSync(file)) return fallback;
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    console.error('[readJson]', file, e.message);
    return fallback;
  }
}

function writeJson(file, value) {
  const tmp = file + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2), 'utf8');
  fs.renameSync(tmp, file);
}

const users = readJson(USERS_FILE, {});
const sessions = new Map();

function hashPassword(password, salt) {
  const s = salt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(password), s, 64).toString('hex');
  return { salt: s, hash };
}

function verifyPassword(password, salt, hash) {
  try {
    const got = crypto.scryptSync(String(password), salt, 64);
    const want = Buffer.from(hash, 'hex');
    return got.length === want.length && crypto.timingSafeEqual(got, want);
  } catch (_) {
    return false;
  }
}

function newToken() {
  return crypto.randomBytes(24).toString('hex');
}

function safeUser(u) {
  return { id: u.id, username: u.username, createdAt: u.createdAt };
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.woff2': 'font/woff2'
};

function send(res, code, body, type) {
  res.writeHead(code, {
    'Content-Type': type || 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', c => {
      size += c.length;
      if (size > 5 * 1024 * 1024) {
        reject(new Error('payload too large'));
        req.destroy();
      } else chunks.push(c);
    });
    req.on('end', () => {
      try {
        resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {});
      } catch (e) {
        reject(new Error('invalid json'));
      }
    });
    req.on('error', reject);
  });
}

function auth(req) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  const id = sessions.get(token);
  if (!id || !users[id]) return null;
  return { token, user: users[id] };
}

function stateFile(userId) {
  return path.join(STATES_DIR, String(userId).replace(/[^a-zA-Z0-9_-]/g, '') + '.json');
}

async function handleApi(req, res, url) {
  const route = url.pathname;
  const method = req.method;

  if (route === '/api/health' && method === 'GET') {
    return send(res, 200, { ok: true, time: Date.now() });
  }

  if (route === '/api/register' && method === 'POST') {
    const body = await parseBody(req);
    const username = String(body.username || '').trim().slice(0, 32);
    const password = String(body.password || '');
    if (!username || password.length < 4) {
      return send(res, 400, { error: '用户名不能为空，密码至少 4 位' });
    }
    if (Object.values(users).some(u => u.username.toLowerCase() === username.toLowerCase())) {
      return send(res, 409, { error: '该用户名已存在' });
    }
    const id = crypto.randomBytes(8).toString('hex');
    const { salt, hash } = hashPassword(password);
    users[id] = { id, username, salt, hash, createdAt: Date.now() };
    writeJson(USERS_FILE, users);
    const token = newToken();
    sessions.set(token, id);
    writeJson(stateFile(id), {});
    return send(res, 200, { token, user: safeUser(users[id]) });
  }

  if (route === '/api/login' && method === 'POST') {
    const body = await parseBody(req);
    const username = String(body.username || '').trim().toLowerCase();
    const password = String(body.password || '');
    const found = Object.values(users).find(u => u.username.toLowerCase() === username);
    if (!found || !verifyPassword(password, found.salt, found.hash)) {
      return send(res, 401, { error: '用户名或密码错误' });
    }
    const token = newToken();
    sessions.set(token, found.id);
    return send(res, 200, { token, user: safeUser(found) });
  }

  if (route === '/api/state' && method === 'GET') {
    const a = auth(req);
    if (!a) return send(res, 401, { error: '请先登录' });
    return send(res, 200, { state: readJson(stateFile(a.user.id), {}) });
  }

  if (route === '/api/state' && method === 'POST') {
    const a = auth(req);
    if (!a) return send(res, 401, { error: '请先登录' });
    const body = await parseBody(req);
    if (!body.state || typeof body.state !== 'object') {
      return send(res, 400, { error: '数据格式不正确' });
    }
    writeJson(stateFile(a.user.id), body.state);
    return send(res, 200, { ok: true, savedAt: Date.now() });
  }

  if (route === '/api/logout' && method === 'POST') {
    const a = auth(req);
    if (a) sessions.delete(a.token);
    return send(res, 200, { ok: true });
  }

  return send(res, 404, { error: 'not found' });
}

function serveStatic(req, res, url) {
  let rel = decodeURIComponent(url.pathname);
  if (rel === '/' || rel === '') rel = '/index.html';
  const full = path.normalize(path.join(ROOT, rel));
  if (!full.startsWith(ROOT + path.sep) && full !== path.join(ROOT, 'index.html')) {
    return send(res, 403, 'Forbidden', 'text/plain; charset=utf-8');
  }
  if (!fs.existsSync(full) || !fs.statSync(full).isFile()) {
    return send(res, 404, 'Not found', 'text/plain; charset=utf-8');
  }
  const ext = path.extname(full).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-cache'
  });
  fs.createReadStream(full).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) return await handleApi(req, res, url);
    return serveStatic(req, res, url);
  } catch (err) {
    console.error('[server]', err);
    if (!res.headersSent) send(res, 500, { error: err.message || 'server error' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`晋城初中英语·一课一练每日工作台 listening on 0.0.0.0:${PORT}`);
});
