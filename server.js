const http = require('node:http');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const PORT = Number(process.env.PORT || 3333);
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const DB_PATH = process.env.DB_PATH || path.join(DATA_DIR, 'agroplanner.sqlite');

fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new DatabaseSync(DB_PATH);
db.exec(`
  CREATE TABLE IF NOT EXISTS app_state (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    state_json TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

const getState = db.prepare('SELECT state_json, updated_at FROM app_state WHERE id = 1');
const saveState = db.prepare(`
  INSERT INTO app_state (id, state_json, updated_at)
  VALUES (1, ?, CURRENT_TIMESTAMP)
  ON CONFLICT(id) DO UPDATE SET
    state_json = excluded.state_json,
    updated_at = CURRENT_TIMESTAMP
`);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon'
};

function getNetworkUrls() {
  const interfaces = os.networkInterfaces();
  const urls = [];

  for (const addresses of Object.values(interfaces)) {
    for (const address of addresses || []) {
      if (address.family === 'IPv4' && !address.internal) {
        urls.push(`http://${address.address}:${PORT}`);
      }
    }
  }

  return urls;
}

function send(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(body);
}

function sendJson(res, status, data) {
  send(res, status, JSON.stringify(data), {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store'
  });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.setEncoding('utf8');
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 5_000_000) {
        reject(new Error('Payload grande demais'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

function serveStatic(req, res) {
  const requestPath = new URL(req.url, `http://${req.headers.host}`).pathname;
  const safePath = requestPath === '/' ? '/index.html' : requestPath;
  const filePath = path.normalize(path.join(ROOT, safePath));

  if (!filePath.startsWith(ROOT) || filePath.includes(`${path.sep}data${path.sep}`)) {
    return send(res, 403, 'Acesso negado', { 'content-type': 'text/plain; charset=utf-8' });
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      return send(res, 404, 'Arquivo nao encontrado', { 'content-type': 'text/plain; charset=utf-8' });
    }

    const ext = path.extname(filePath).toLowerCase();
    send(res, 200, content, {
      'content-type': MIME_TYPES[ext] || 'application/octet-stream',
      'cache-control': ext === '.html' ? 'no-store' : 'public, max-age=60'
    });
  });
}

async function handleApi(req, res) {
  if (req.method === 'GET' && req.url === '/api/health') {
    return sendJson(res, 200, { ok: true, app: 'FS22 AgroPlanner' });
  }

  if (req.method === 'GET' && req.url === '/api/info') {
    return sendJson(res, 200, {
      ok: true,
      port: PORT,
      localUrl: `http://localhost:${PORT}`,
      networkUrls: getNetworkUrls(),
      database: DB_PATH
    });
  }

  if (req.method === 'GET' && req.url === '/api/state') {
    const row = getState.get();
    return sendJson(res, 200, {
      state: row ? JSON.parse(row.state_json) : null,
      updatedAt: row?.updated_at || null
    });
  }

  if (req.method === 'PUT' && req.url === '/api/state') {
    const body = await readBody(req);
    const payload = JSON.parse(body || '{}');
    if (!payload || typeof payload.state !== 'object' || Array.isArray(payload.state)) {
      return sendJson(res, 400, { error: 'Estado invalido' });
    }

    const stateJson = JSON.stringify(payload.state);
    saveState.run(stateJson);
    return sendJson(res, 200, { ok: true, updatedAt: new Date().toISOString() });
  }

  sendJson(res, 404, { error: 'Rota nao encontrada' });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.url.startsWith('/api/')) {
      return await handleApi(req, res);
    }
    serveStatic(req, res);
  } catch (err) {
    sendJson(res, 500, { error: err.message || 'Erro interno' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`FS22 AgroPlanner online em http://localhost:${PORT}`);
  const networkUrls = getNetworkUrls();
  if (networkUrls.length) {
    console.log('Acesse no celular pela mesma rede Wi-Fi:');
    networkUrls.forEach(url => console.log(`- ${url}`));
  }
  console.log('Acesso direto, sem login. Use apenas em rede confiavel.');
  console.log(`Banco SQLite: ${DB_PATH}`);
});
