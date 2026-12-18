import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';

const base = process.argv[2] || 'http://127.0.0.1:3100';
const preview = process.argv.includes('--preview');
const live = process.argv.includes('--live');
const canonical = 'https://www.adsilo.in/';
const checks = [];
async function get(path, host = 'www.adsilo.in') {
  if (live) {
    const url = new URL(path, base);
    if (host !== 'www.adsilo.in') url.host = host;
    return fetch(url, { redirect: 'manual' });
  }
  // Node fetch normalizes Host to the connection origin. Raw HTTP is needed
  // to exercise the production domain locally without changing DNS.
  return new Promise((resolve, reject) => {
    http.get(new URL(path, base), { headers: { Host: host } }, response => {
      const chunks = [];
      response.on('data', chunk => chunks.push(chunk));
      response.on('error', reject);
      response.on('end', () => resolve(new Response(Buffer.concat(chunks), {
        status: response.statusCode, headers: response.headers,
      })));
    }).on('error', reject);
  });
}
function pass(message) { checks.push(message); }
const home = await get('/');
assert.equal(home.status, 200);
const html = await home.text();
const head = html.slice(0, html.indexOf('</head>'));
assert.equal((head.match(/<title>/g) || []).length, 1);
assert.match(head, /AI Consulting, Software &amp; Automation in India \| AdSilo/);
assert.match(head, /name="description"/);
// Next normalizes the root sla¶»§q«^