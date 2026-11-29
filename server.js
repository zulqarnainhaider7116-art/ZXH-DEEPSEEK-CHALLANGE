require('dotenv').config();
const express = require('express');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');

const app = express();
const ROOT = __dirname;
const DATA_FILE = process.env.VERCEL ? '/tmp/zxh-deepseek-data.json' : path.join(ROOT, 'zxh-data.json');
const JWT_SECRET = process.env.JWT_SECRET || 'ZXH-LOCAL-ONLY-CHANGE-JWT-SECRET';
app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));

const seed = {
  projects: [
    { id: 1, title: 'MYRA APK', description: 'Next-gen Android ecosystem.' },
    { id: 2, title: 'ZXH Ludo', description: 'Multiplayer gaming platform.' },
    { id: 3, title: 'ZXH Official Tools', description: 'A collection of developer and utility tools.' }
  ],
  contacts: []
};
function readData() {
  try { return { ...seed, ...JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')) }; }
  catch { return JSON.parse(JSON.stringify(seed)); }
}
function writeData(data) {
  try { fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2)); return true; }
  catch { return false; }
}

app.get('/api/health', (req, res) => res.json({ success: true, service: 'ZXH DeepSeek Challenge', status: 'online' }));
app.get('/api/projects', (req, res) => res.json(readData().projects));
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  if (![name, email, message].every(v => typeof v === 'string' && v.trim())) return res.status(400).json({ error: 'All fields required' });
  const data = readData();
  data.contacts.unshift({ id: Date.now(), name: name.trim(), email: email.trim(), message: message.trim(), date: new Date().toISOString() });
  if (!writeData(data)) return res.status(500).json({ error: 'Could not save message.' });
  res.status(201).json({ success: true, message: 'Message received.' });
});
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body || {};
  const expectedUser = process.env.ADMIN_USERNAME || 'zulqarnain';
  const expectedPass = process.env.ADMIN_PASSWORD || 'ZXH2024';
  if (username !== expectedUser || password !== expectedPass) return res.status(401).json({ error: 'Unauthorized' });
  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '2h' });
  res.json({ token });
});
function auth(req, res, next) {
  const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  try { req.admin = jwt.verify(token, JWT_SECRET); next(); }
  catch { res.status(401).json({ error: 'Unauthorized' }); }
}
app.get('/api/messages', auth, (req, res) => res.json(readData().contacts));
app.post('/api/projects', auth, (req, res) => {
  const { title, description } = req.body || {};
  if (!title || !description) return res.status(400).json({ error: 'Title and description required.' });
  const data = readData();
  const item = { id: Date.now(), title: String(title), description: String(description) };
  data.projects.push(item);
  if (!writeData(data)) return res.status(500).json({ error: 'Could not save project.' });
  res.status(201).json(item);
});

// Serve the committed root-level site; do not depend on the malformed "public " directory.
app.get('/', (req, res) => res.sendFile(path.join(ROOT, 'index.html')));
app.get('/admin.html', (req, res) => res.sendFile(path.join(ROOT, 'admin.html')));
app.use('/css', express.static(path.join(ROOT, 'css')));
app.use('/js', express.static(path.join(ROOT, 'js')));
app.get('/favicon.ico', (req, res) => res.status(204).end());

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log('ZXH DeepSeek challenge listening on ' + port));
}
module.exports = app;
