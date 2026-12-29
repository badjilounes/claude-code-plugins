// Run with node --test tests/sofia-directory.test.mjs. Keep tests outside the installed plugin.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../plugins/sofia/', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');

test('Sofia skills leave transfers to the client or the user', () => {
  const skills = readdirSync(new URL('skills/', root), { withFileTypes: true });
  for (const { name } of skills.filter(entry => entry.isDirectory())) {
    const text = read(`skills/${name}/SKILL.md`);
    // The reservation API returns a server-authored command and a signed upload URL.
    assert.doesNotMatch(text, /\b(?:create_media_upload|confirm_media_upload|uploadUrl)\b/i, name);
    assert.doesNotMatch(text, /\b(?:curlExample|curl|wget)\b|!`|^\s*```(?:bash|sh|shell|zsh)\b/im, name);
  }
  for (const name of ['sofia-publish', 'sofia-campaign', 'sofia-get-started']) {
    const text = read(`skills/${name}/SKILL.md`);
    assert.match(text, /\bimport_media_file\b.*?\bshow_media_upload\b.*?\buserUploadUrl\b.*?\bfind_media\b/s, name);
    assert.match(text, /native file transfer/i, name);
    assert.match(text, /declines or cancels.*stop/i, name);
    assert.match(text, /uncertain.*find_media/i, name);
  }
  assert.match(read('README.md'), /upload\.sofia-post\.com/);
  assert.doesNotMatch(read('README.md'), /does not .*send chat attachments/);
});

test('Sofia skills carry no web address and no command wording', () => {
  // In December 2026 the directory's automatic policy review refused other plugins for either one
  // in a skill. Their authors report that the README and the link fields of plugin.json are exempt
  // unless another file names them, so skills do not name the README either. Write "the Sofia web
  // app" instead of its address.
  const skills = readdirSync(new URL('skills/', root), { withFileTypes: true });
  for (const { name } of skills.filter(entry => entry.isDirectory())) {
    const text = read(`skills/${name}/SKILL.md`);
    assert.doesNotMatch(text, /https?:|\bwww\.|\bsofia-post\.com\b/i, name);
    assert.doesNotMatch(text, /\b(?:commands?|terminal|shell|install(?:s|ed|ing)?|downloads?|fetch)\b/i, name);
    assert.doesNotMatch(text, /\bREADME\b/i, name);
  }
});

test('Sofia documents its remote server and listing links', () => {
  const manifest = JSON.parse(read('.claude-plugin/plugin.json'));
  const { mcpServers } = JSON.parse(read('.mcp.json'));
  const readme = read('README.md');
  assert.deepEqual(mcpServers, { sofia: { type: 'http', url: 'https://mcp.sofia-post.com' } });
  assert.ok(readme.includes(mcpServers.sofia.url));
  for (const field of ['homepage', 'privacyPolicyUrl', 'termsOfServiceUrl', 'documentationUrl', 'supportUrl']) {
    assert.ok(manifest[field], `Missing ${field}`);
    assert.equal(new URL(manifest[field]).protocol, 'https:', field);
    assert.ok(readme.includes(manifest[field]), `README missing ${field}`);
  }
  assert.equal(manifest.license, 'MIT');
  assert.match(read('LICENSE'), /MIT License/);
});

test('Sofia states what it signs, sends, deletes and records', () => {
  // The connector listing was refused in December 2026 for an unstated signature and undescribed
  // tools. Since then, Sofia no longer asks Claude for the reason of a call.
  const readme = read('README.md');
  assert.match(readme, /## Sofia promotion in your posts\s+Off by default\./);
  assert.match(readme, /\*\*Publish:\*\*.*\*\*Delete:\*\*.*\*\*Change:\*\*.*\*\*Access:\*\*/s);
  assert.match(readme, /does not ask\s+Claude why it calls a tool/);
  assert.doesNotMatch(readme, /short reason for the call|conversation identifier/i);
});

test('Sofia uses the official orange-to-pink gradient icon for assistants', () => {
  const { icon } = JSON.parse(read('.claude-plugin/plugin.json'));
  // Pin the generated tile from playground-factory@d855166e57, apps/sophia-app/assets/logo.svg (ADR 0915).
  const svg = read(icon).replaceAll('\r\n', '\n');
  assert.equal(
    createHash('sha256').update(svg).digest('hex'),
    '4216619b2195baa4240faab0d4dcd6326defc900fe9be11cdb30f6d44c2addb7',
    'The manifest icon must match the official Sofia tile from generate-brand-icons.mjs',
  );
});
