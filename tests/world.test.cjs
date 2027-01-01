const test = require('node:test');
const assert = require('node:assert/strict');
for (const src of ['profiles', 'english-readings', 'vendor/any-ascii', 'languages',
  'languages/asia', 'languages/africa', 'languages/europe', 'engine', 'world']) {
  require('../' + src);
}

const { generate } = WorldEngine;
const sophia = { name: 'Sophia', familyName: 'Taylor', gender: 'female' };
const codes = Object.keys(NameLanguages);

test('the catalog covers all target languages and includes local readings', () => {
  assert.equal(codes.length, 50);
  assert.deepEqual(codes.filter((code) => !WorldNames[code]), ['zh']);
  for (const [code, raw] of Object.entries(WorldNames)) {
    assert.ok(NameLanguages[code]);
    const entries = raw.trim().split('\n').map((row) => row.split('|'));
    const names = new Set();
    for (const row of entries) {
      const [gender, name, reading, theme, en, zh] = row;
      assert.equal(row.length, 6, code);
      assert.match(gender, /^[fmu]$/);
      assert.ok(name && theme && en && zh, code);
      if (!/\p{Script=Latin}/u.test(name)) assert.match(reading, /\p{Script=Latin}/u, name);
      assert.ok(!names.has(name.normalize()), name);
      names.add(name.normalize());
    }
  }
});

test('all languages, gender choices and match modes produce nine distinct usable choices', () => {
  for (const code of codes) {
    for (const gender of ['male','female','neutral']) {
      for (const focus of ['balanced','sound','meaning']) {
        const { results } = generate({ ...sophia, gender, focus }, code);
        const id = [code, gender, focus].join(' ');
        assert.equal(new Set(results.map((r) => r.name)).size, 9, id);
        for (const r of results) {
          assert.ok(r.intro.includes(r.name) && !r.intro.includes('#'), id);
          assert.ok(r.full.includes(r.name), id);
          assert.ok(!r.intro.includes('Taylor'), id);
          if (!/\p{Script=Latin}/u.test(r.name)) assert.ok(r.introReading.includes(r.reading), id);
          if (code === 'ja') assert.match(NameKana[r.name], /^\p{Script=Hiragana}+$/u);
          if (code !== 'zh' && gender !== 'neutral')
            assert.ok(r.gender === 'u' || r.gender === gender[0], id);
        }
      }
    }
  }
});

test('only an explicit single name skips the family requirement and never invents a surname', () => {
  for (const code of codes) {
    assert.equal(generate({ ...sophia, familyName: '' }, code).error, 'familyName');
    assert.equal(generate({ ...sophia, gender: '' }, code).error, 'gender');
    for (const r of generate({ ...sophia, order: 'single' }, code).results) {
      assert.equal(r.full, r.name);
      if (code === 'zh') {
        assert.ok(r.characters.length <= 2);
        assert.equal(r.pinyin.slice(0,1), r.characters[0].pinyin[0].toUpperCase());
        assert.equal(r.pinyin.replaceAll("'", '').toLowerCase(), r.characters.map(c => c.pinyin).join(''));
      }
    }
  }
  assert.equal(generate({ name: '', familyName: '', order: 'family-first' }).error, 'familyName');
});

test('default Mandarin and family-first display rules stay consistent', () => {
  assert.equal(generate(sophia).results[0].name, '戴思雅');
  for (const familyName of ['Wu','Woo']) {
    assert.ok(generate({ ...sophia, familyName }).results.every(r => r.full.startsWith('吴')));
  }
  for (const code of ['ja','ko','vi','hu']) {
    assert.ok(generate(sophia, code).results.every(r => r.full === 'Taylor ' + r.name));
  }
  for (const code of ['es','en','ar','de']) {
    assert.ok(generate(sophia, code).results.every(r => r.full === r.name + ' Taylor'));
  }
});

test('native script input, spelling overrides and concrete images influence ranking', () => {
  const input = { ...sophia, name: '明月', familyName: '王' };
  assert.equal(generate(input, 'en').results[0].full, 'Luna Wang');
  assert.equal(generate({ ...input, familyPronunciation: 'Wong' }, 'en').results[0].full, 'Luna Wong');
  assert.equal(generate({ ...sophia, name: 'نور', familyName: 'حسن' }, 'en').results[0].full, 'Lucy Hasan');
  for (const [name, familyName] of [['민준','김'],['सुमन','शर्मा'],['Анна','Иванова'],['نور','علي'],['花','山田']]) {
    assert.equal(generate({ ...sophia, name, familyName }).results.length, 9);
  }
  assert.equal(generate({ ...sophia, pronunciation: 'luh-na', focus: 'sound' }, 'en').results[0].name, 'Luna');
  for (const meaning of ['moon','月亮','luna','قمر','달']) {
    assert.equal(generate({ ...sophia, meaning, focus: 'meaning' }, 'en').results[0].name, 'Luna');
  }
  assert.equal(generate({ ...sophia, focus: 'meaning' }, 'ja').results[0].theme, 'wisdom');
  assert.equal(generate({ ...sophia, focus: 'meaning' }, 'ar').results[0].theme, 'wisdom');
  assert.ok(generate({ ...sophia, trait: 'peace', focus: 'meaning' }, 'zh').results[0].matchedTrait);
  assert.equal(generate({ ...sophia, pronunciation: '123' }, 'fr').error, 'pronunciation');
});
