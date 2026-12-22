// The read-only MCP server (worker/mcp.ts) over an index built by tools/build-mcp-index.mjs
// from a tiny dist: sitemap pages only, Markdown twins preferred, off-site URLs refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mcp } from '../worker/mcp';

const dist = mkdtempSync(join(tmpdir(), 'mcp-dist-'));
const O = 'https://example.test';
writeFileSync(join(dist, 'sitemap.xml'), `<urlset><url><loc>${O}/</loc></url><url><loc>${O}/questions/write-my-cv/</loc></url><url><loc>${O}/about/</loc><lastmod>2026-09-30</lastmod></url><url><loc>${O}/mcp-server/</loc></url></urlset>`);
writeFileSync(join(dist, 'llms.txt'), '# Example Site\n\n> Answers about using AI.\n');
writeFileSync(join(dist, 'llms-full.txt'), '# Example Site\n\nEvery page in full.\n');
writeFileSync(join(dist, 'index.md'), '# Example Site\n\nAnswers about using AI at work.\n');
mkdirSync(join(dist, 'questions'));
writeFileSync(join(dist, 'questions', 'write-my-cv.md'), '---\ntitle: "Can you use AI to write my CV?"\nverdict: yes-with-care\nupdated: 2026-10-04\n---\n\n# Can you use AI to write my CV?\n\nYes, with care. Every job and date must be real. The constructor of a CV is you.\n\n## How to do it well\n\nTailor it to the advert.\n');
writeFileSync(join(dist, 'questions', 'draft-only.md'), '# Not in the sitemap\n\nSecret draft about CVs.\n');
mkdirSync(join(dist, 'about'));
writeFileSync(join(dist, 'about', 'index.html'), '<html><head><title>About us</title><meta name="description" content="Who runs the site."></head><body><nav>menu</nav><main><h1>About us</h1><p>Run by a small UK company.</p></main></body></html>');
mkdirSync(join(dist, 'mcp-server'));
writeFileSync(join(dist, 'mcp-server', 'index.html'), '<html><head><title>Connect the MCP server</title></head><body><main><h1>Connect the MCP server</h1><p>Paste the address into Claude.</p></main></body></html>');
execFileSync('node', [fileURLToPath(new URL('../tools/build-mcp-index.mjs', import.meta.url)), dist]);

const env = {
  SITE_URL: O,
  ASSETS: { fetch: async (r: Request) => { const f = join(dist, new URL(r.url).pathname); return existsSync(f) ? new Response(readFileSync(f)) : new Response('not found', { status: 404 }); } },
};
async function rpc(method: string, params?: unknown) {
  const res = await mcp(new Request(`${O}/mcp`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) }), env);
  return (await res.json() as { result: any; error?: { message: string } });
}
const tool = async (name: string, args: unknown) => (await rpc('tools/call', { name, arguments: args })).result;

test('build writes the index, the discovery card and the llms.txt line', () => {
  const ix = JSON.parse(readFileSync(join(dist, 'mcp-index.json'), 'utf8'));
  assert.deepEqual(ix.pages.map((p: { path: string }) => p.path), ['/', '/questions/write-my-cv/', '/about/', '/mcp-server/']);
  assert.equal(JSON.parse(readFileSync(join(dist, '.well-known', 'mcp.json'), 'utf8')).endpoint, `${O}/mcp`);
  for (const f of ['llms.txt', 'llms-full.txt']) {
    const t = readFileSync(join(dist, f), 'utf8');
    assert.match(t, /\[MCP server\]\(https:\/\/example\.test\/mcp\)/);
    assert.match(t, /\[Connect the MCP server\]\(https:\/\/example\.test\/mcp-server\/\)/);
    assert.match(t, /\[MCP discovery card\]\(https:\/\/example\.test\/\.well-known\/mcp\.json\)/);
  }
});

test('a rebuild does not add the AI agents lines twice, and a link to the help page alone does not count', () => {
  writeFileSync(join(dist, 'llms-full.txt'), '# Example Site\n\nSee https://example.test/mcp-server/ for setup.\n');
  execFileSync('node', [fileURLToPath(new URL('../tools/build-mcp-index.mjs', import.meta.url)), dist]);
  execFileSync('node', [fileURLToPath(new URL('../tools/build-mcp-index.mjs', import.meta.url)), dist]);
  for (const f of ['llms.txt', 'llms-full.txt']) assert.equal(readFileSync(join(dist, f), 'utf8').split('## AI agents').length, 2, f);
});

test('pages without a date of their own take the sitemap lastmod', () => {
  const ix = JSON.parse(readFileSync(join(dist, 'mcp-index.json'), 'utf8'));
  assert.equal(ix.pages.find((p: { path: string }) => p.path === '/about/').updated, '2026-09-30');
  assert.equal(ix.pages.find((p: { path: string }) => p.path === '/questions/write-my-cv/').updated, '2026-10-04');
});

test('initialize and tools/list describe a read-only server', async () => {
  const init = (await rpc('initialize', { protocolVersion: '2025-06-18' })).result;
  assert.equal(init.serverInfo.title, 'Example Site');
  const { tools } = (await rpc('tools/list')).result;
  assert.deepEqual(tools.map((t: { name: string }) => t.name), ['search_site', 'get_page', 'list_pages']);
  assert.ok(tools.every((t: { annotations: { readOnlyHint: boolean } }) => t.annotations.readOnlyHint));
});

test('search finds sitemap pages only', async () => {
  const r = await tool('search_site', { query: 'can I use AI for my CV' });
  assert.equal(r.structuredContent.results[0].url, `${O}/questions/write-my-cv/`);
  assert.ok(!JSON.stringify(r).includes('Secret draft'));
});

test('words that are Object.prototype keys are ordinary search terms', async () => {
  const r = await tool('search_site', { query: 'constructor' });
  assert.equal(r.structuredContent.results[0].url, `${O}/questions/write-my-cv/`);
  assert.equal((await tool('search_site', { query: 'tostring hasownproperty' })).structuredContent.count, 0);
});

test('get_page returns the Markdown twin with its fields, and refuses other sites', async () => {
  const r = await tool('get_page', { url: '/questions/write-my-cv' });
  assert.equal(r.structuredContent.fields.verdict, 'yes-with-care');
  assert.match(r.structuredContent.markdown, /## How to do it well/);
  assert.equal((await tool('get_page', { url: 'https://other.test/questions/write-my-cv/' })).isError, true);
  assert.equal((await tool('get_page', { url: '/questions/draft-only/' })).isError, true);
});

test('pages without a Markdown twin fall back to their HTML main text', async () => {
  const r = await tool('get_page', { url: `${O}/about/` });
  assert.equal(r.structuredContent.title, 'About us');
  assert.match(r.structuredContent.markdown, /small UK company/);
  assert.doesNotMatch(r.structuredContent.markdown, /menu/);
});

test('list_pages pages through a section', async () => {
  const r = await tool('list_pages', { section: 'questions' });
  assert.equal(r.structuredContent.total, 1);
  assert.equal((await tool('list_pages', { section: 'nope' })).isError, true);
});

// Our own servers skip the count, so a check run from them never reaches it. This calls a tool as anyone else would, with
// stand-ins for the bindings this site really has (wrangler.jsonc). visibilitytoai's calls failed this way, 2026-12-22.
test('a tool call from an outside visitor is answered and counted once, without the IP or user agent', async () => {
  const conf = readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8');
  const bindings = (key: string) => [...(conf.match(new RegExp(`"${key}"\\s*:\\s*\\[([\\s\\S]*?)\\]`))?.[1] ?? '').matchAll(/"binding"\s*:\s*"(\w+)"/g)].map(m => m[1]);
  const rows: unknown[][] = [];
  const d1 = { prepare: () => ({ bind: (...values: unknown[]) => ({ run: async () => { rows.push(values); } }) }) };
  assert.ok(bindings('d1_databases').length, 'wrangler.jsonc has a D1 binding');
  const live = { ...env, ...Object.fromEntries([...bindings('analytics_engine_datasets').map(b => [b, { writeDataPoint() {} }]), ...bindings('d1_databases').map(b => [b, d1])]) };
  const visit = async (ip: string) => (await (await mcp(new Request(`${env.SITE_URL}/mcp`, { method: 'POST', headers: { 'content-type': 'application/json', 'CF-Connecting-IP': ip, 'cf-ipcountry': 'GB', 'user-agent': 'Claude-User' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'list_pages', arguments: {} } }) }), live as never)).json()) as { result?: { isError?: boolean } };
  const r = await visit('203.0.113.9');
  assert.ok(r.result && !r.result.isError);
  assert.equal(rows.length, 1);
  assert.deepEqual(rows[0].slice(1), ['mcp_call', '/mcp', 'GB', JSON.stringify({ tool: 'list_pages', client: 'claude', error: false })]);
  await visit('65.21.52.116');
  assert.equal(rows.length, 1, 'our own calls are not counted');
});
