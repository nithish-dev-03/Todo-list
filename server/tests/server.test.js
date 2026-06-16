const http = require('http');
const server = require('../server'); // starts listening on config.port

function getBaseUrl() {
  const addr = server.address();
  const port = addr && addr.port ? addr.port : 5000;
  return `http://localhost:${port}`;
}

afterAll(() => {
  server.close();
});

test('GET /api/todos returns JSON array', (done) => {
  http.get(`${getBaseUrl()}/api/todos`, (res) => {
    expect(res.statusCode).toBe(200);
    let raw = '';
    res.on('data', (chunk) => (raw += chunk));
    res.on('end', () => {
      const data = JSON.parse(raw);
      expect(Array.isArray(data)).toBe(true);
      done();
    });
  }).on('error', (err) => done(err));
});
