// Run with node --test tests/sofia-directory.test.mjs. Keep tests outside the installed plugin.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../plugins/sofia/', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');

test('Sofia skills keep file transfers in the user interface', () => {
  const skills = readdirSync(new URL('skills/', root), { withFileTypes: true });
  for (const { name } of skills.filter(entry => entry.isDirectory())) {
    const text = read(`skills/${name}/SKILL.md`);
    // The reservation API returns a server-authored command and a signed upload URL.
    assert.doesNotMatch(text, /\b(?:create_media_upload|confirm_media_upload|uploadUrl)\b/i, name);
    assert.doesNotMatch(text, /\b(?:curlExample|curl|wget)\b|!`|^\s*```(?:bash|sh|shell|zsh)\b/im, name);
  }
  for (const name of ['sofia-publish', 'sofia-campaign']) {
    assert.match(read(`skills/${name}/SKILL.md`), /\bshow_media_upload\b[\s\S]*?\bfind_media\b/);
  }
  assert.match(read('skills/sofia-publish/SKILL.md'), /\buserUploadUrl\b/);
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
