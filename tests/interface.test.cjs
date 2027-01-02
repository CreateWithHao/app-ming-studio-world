const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const { join } = require('node:path');
const { createHash } = require('node:crypto');
require('../languages');
require('../languages/ui');
require('../languages/display');
require('../scenes');
require('../photos');
require('../engine');

const codes = Object.keys(NameLanguages).sort();
test('page choices match the naming catalog, including translated name themes', () => {
  assert.deepEqual([...Object.keys(PageText), 'en', 'zh'].sort(), codes);
  const keys = Object.keys(PageText.fr).sort();
  for (const [code, labels] of Object.entries(PageText)) {
    assert.deepEqual(Object.keys(labels).sort(), keys);
    assert.deepEqual(Object.keys(LanguageLabels[code]).sort(), codes);
    for (const value of Object.values(labels)) assert.ok(value.trim() && !/[<>"]/.test(value));
    for (const key of ['moon', 'wisdom', 'light', 'peace', 'flower']) {
      assert.ok(NameEngine.semanticTags(labels[key], code).includes(key), code + ' ' + key);
    }
  }
});

test('every naming language has its own set of credited local backgrounds', () => {
  assert.deepEqual([...Object.keys(WorldScenes), 'zh'].sort(), codes);
  const seen = new Set(MingPhotos.map(photo => photo.source));
  const hashes = new Set();
  const dir = join(__dirname, '..', 'scenes');
  for (const [code, photos] of Object.entries(WorldScenes)) {
    assert.equal(photos.length, 10, code);
    for (const photo of photos) {
      assert.ok(photo.id.startsWith(code));
      assert.equal(photo.file, 'scenes/' + photo.id + '.webp');
      assert.ok(photo.author && photo.caption && photo.title);
      assert.match(photo.source, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      assert.ok(!seen.has(photo.source));
      seen.add(photo.source);
      if (photo.license === 'Public domain') assert.equal(photo.licenseUrl, photo.source + '#Licensing');
      else {
        assert.match(photo.license, /^CC(?:0| BY(?:-SA)? [\d.]+)/);
        assert.match(photo.licenseUrl, /^https:\/\/creativecommons\.org\//);
      }
      const buffer = readFileSync(join(__dirname, '..', photo.file));
      assert.equal(buffer.toString('ascii', 8, 12), 'WEBP');
      hashes.add(createHash('sha256').update(buffer).digest('hex'));
    }
  }
  assert.equal(hashes.size, Object.values(WorldScenes).flat().length);
  assert.equal(hashes.size, readdirSync(dir).filter(f => f.endsWith('.webp')).length);
});
