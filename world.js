(() => {
  'use strict';
  const catalog = new Map();
  const indexed = new Map();
  const key = (s) => s.normalize('NFKC').trim().toLowerCase();
  const latin = (s) => /\p{Script=Latin}/u.test(s);
  const folded = (s) => anyAscii(s.normalize('NFC')).toLowerCase().replace(/[^a-z]/g, '');
  const label = (s) => s[0].toUpperCase() + s.slice(1);
  const familyFirst = new Set(['zh', 'ko', 'ja', 'vi', 'hu']);
  const rtl = new Set(['ar', 'fa', 'he', 'ur']);
  for (const [code, text] of Object.entries(WorldNames)) {
    const rows = text.trim().split('\n').map((line) => {
      const [gender, name, reading, theme, en, zh] = line.split('|');
      const item = { gender, name, reading, theme, en, zh };
      const k = key(name);
      if (!indexed.has(k)) indexed.set(k, []);
      indexed.get(k).push(item);
      return item;
    });
    catalog.set(code, rows);
  }

  // Personal readings always win. The short list fills gaps where letters alone
  // tend to omit vowels or suggest a reading from the wrong writing tradition.
  const readings = new Map(Object.entries({
    '山田': 'Yamada', '佐藤': 'Sato', '鈴木': 'Suzuki', '田中': 'Tanaka',
    '中村': 'Nakamura', '高橋': 'Takahashi', '渡辺': 'Watanabe', '伊藤': 'Ito',
    '小林': 'Kobayashi', '加藤': 'Kato', '山本': 'Yamamoto', '松本': 'Matsumoto',
    '김': 'Kim', '박': 'Park', '이': 'Lee', '최': 'Choi', '정': 'Jeong', '강': 'Kang',
    '유': 'Yoo', '오': 'Oh', '何': 'He', '曾': 'Zeng', '单': 'Shan', '區': 'Ou',
    'علي': 'Ali', 'احمد': 'Ahmad', 'أحمد': 'Ahmad', 'حسن': 'Hasan', 'خالد': 'Khalid',
    'حسين': 'Hussein', 'محمد': 'Muhammad', 'محمود': 'Mahmoud', 'عبدالله': 'Abdullah',
    'عمر': 'Omar', 'يوسف': 'Yusuf', 'عائشة': 'Aisha', 'فاطمة': 'Fatima', 'مريم': 'Maryam',
    'القاسم': 'Al Qasim', 'خان': 'Khan', 'علی': 'Ali', 'أمين': 'Amin', 'الهاشمي': 'Al Hashimi',
    'ديفيد': 'David', 'صوفيا': 'Sofia', 'דוד': 'David', 'כהן': 'Cohen',
    'לוי': 'Levi', 'शर्मा': 'Sharma', 'सिंह': 'Singh', 'कुमार': 'Kumar', 'ਪ੍ਰੀਤ': 'Preet',
  }));
  function estimate(text) {
    const parts = text.split(/\s+/u).map((word) => {
      if (readings.has(word)) return readings.get(word);
      return anyAscii(word).replace(/([a-z])([A-Z])/g, '$1-$2').replace(/[^a-z -]/gi, '');
    });
    return parts.join(' ').trim();
  }

  // A shared spelling is not enough to choose between competing meanings.
  function sourceOf(input) {
    const k = key(input.name);
    const profile = NameProfiles[k];
    const records = indexed.get(k) || [];
    const han = /^\p{Script=Han}+$/u.test(input.name);
    const japanese = han && /^[\p{Script=Han}]{2,}$/u.test(input.familyName) &&
      readings.has(input.familyName);
    let association;
    if (han && !japanese) {
      const tags = NameEngine.hanThemes(input.name);
      if (tags.length) association = { tags, en: input.name, zh: input.name };
    } else if (records.length && records.every((r) => r.theme === records[0].theme)) {
      const { en, zh, theme } = records[0];
      association = { en, zh, tags: [theme] };
    }
    const spelling = !latin(input.name) && (!han || japanese) && records[0]?.reading;
    const reading = input.pronunciation || profile?.pronunciation || spelling ||
      (Object.hasOwn(EnglishReadings, k) && EnglishReadings[k]) || estimate(input.name);
    return { profile, association, reading };
  }

  // Use the original Chinese generator intact where it already knows the reading.
  function chinese(input, source) {
    const request = { ...input, association: source.association };
    const guess = !input.pronunciation && !source.profile?.pronunciation && !latin(input.name);
    if (guess) request.pronunciation = source.reading;
    let data = NameEngine.generate(request);
    if (data.error === 'familyPronunciation' && !input.familyPronunciation) {
      const familyPronunciation = estimate(input.familyName);
      if (familyPronunciation) {
        data = NameEngine.generate({ ...request, familyPronunciation });
        if (!data.error) data.familyReadingSource = 'estimated';
      }
    }
    if (guess) data.soundSource = 'estimated';
    data.results.forEach((r) => {
      r.name = r.full = r.hanzi;
      r.reading = r.pinyin;
    });
    return data;
  }

  // Approximate the beginning, ending and sequence separately. Neither spelling
  // nor a reading cue is a phonetic transcription, so scores stay internal.
  function sounds(s) {
    return folded(s).replace(/ph/g, 'f').replace(/ck|qu|c(?=[aou])/g, 'k')
      .replace(/ee|ie/g, 'i').replace(/oo/g, 'u').replace(/([aeiou])h/g, '$1')
      .replace(/(.)\1+/g, '$1');
  }
  function distance(a, b) {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (const x of a) {
      let prev = row[0]++;
      for (let i = 1; i <= b.length; i++) {
        const old = row[i];
        row[i] = Math.min(prev + (x === b[i-1] ? 0 : 1), old + 1, row[i-1] + 1);
        prev = old;
      }
    }
    return row[b.length];
  }
  function compare(a, b) {
    if (!a || !b) return 0;
    const sequence = 1 - distance(a, b) / Math.max(a.length, b.length);
    return 0.46 * sequence + 0.44 * NameEngine.soundSimilarity(a, b) +
      (a.at(-1) === b.at(-1) ? 0.1 : 0);
  }

  function withFamily(input, code, name) {
    if (input.order === 'single') return name;
    let family = input.familyName;
    if (input.familyPronunciation && latin(input.familyPronunciation)) {
      family = input.familyPronunciation;
    } else if (latin(name) && !latin(family)) {
      const possible = estimate(family);
      if (/^[a-z -]+$/i.test(possible) && /[aeiouy]/i.test(possible)) {
        family = possible.split(' ').filter((s) => /[a-z]/i.test(s))
          .map((s) => label(s.replace(/-/g, '').toLowerCase())).join(' ');
      }
    }
    const join = (code === 'ja' && /^[\p{Script=Han}\p{Script=Kana}\p{Script=Hira}]+$/u.test(family)) ||
      (code === 'ko' && /^\p{Script=Hangul}+$/u.test(family));
    return (familyFirst.has(code) ? [family, name] : [name, family]).join(join ? '' : ' ');
  }

  function generate(fields, code = 'zh') {
    const input = { familyName: '', name: '', meaning: '', trait: '', focus: 'balanced', ...fields };
    if (input.order === 'single') input.familyName = '';
    if (input.order === 'family-first' && !/\p{L}/u.test(input.familyName)) return { error: 'familyName' };
    if (!/\p{L}/u.test(input.name)) return { error: 'name' };
    if (input.order !== 'single' && !/\p{L}/u.test(input.familyName)) return { error: 'familyName' };
    if (!['male', 'female', 'neutral'].includes(input.gender)) return { error: 'gender' };
    if (input.pronunciation && !latin(input.pronunciation)) return { error: 'pronunciation' };
    if (input.order !== 'single' && input.familyPronunciation && !latin(input.familyPronunciation))
      return { error: 'familyPronunciation' };
    const source = sourceOf(input);
    let data;
    if (code === 'zh') {
      data = chinese(input, source);
    } else {
      const { profile, association, reading } = source;
      const sound = sounds(reading);
      if (input.pronunciation && !sound) return { error: 'pronunciation' };
      const tags = input.meaning ? NameEngine.semanticTags(input.meaning, input.locale) :
        profile?.tags.length ? profile.tags : association?.tags || [];
      const matchGender = input.gender === 'neutral' ? '' : input.gender[0];
      const rows = catalog.get(code).filter((r) => !matchGender || r.gender === matchGender || r.gender === 'u');
      const spelling = input.pronunciation || !latin(input.name) ? '' : sounds(input.name);
      const weight = { sound: 0.04, balanced: 0.33, meaning: 1.45 }[input.focus];
      const concrete = ['moon', 'star', 'sea', 'sun', 'flower', 'forest', 'river', 'dawn', 'mountain'];
      const rank = rows.map((row) => {
        const target = sounds(row.reading || row.name);
        const score = Math.max(compare(sound, target), input.pronunciation ? 0 :
          compare(spelling, latin(row.name) ? sounds(row.name) : target) * 0.94);
        const matchedMeaning = tags.includes(row.theme);
        const matchedTrait = input.trait === row.theme;
        const bonus = matchedTrait ? 1 : !matchedMeaning ? 0 :
          concrete.includes(row.theme) ? 1 : row.theme === 'nature' ? 0.42 : 0.76;
        const priority = score + bonus * weight +
          (input.focus === 'meaning' && matchedTrait ? 1.5 : 0) +
          (!matchGender && row.gender === 'u' ? 0.32 : 0);
        return { ...row, full: withFamily(input, code, row.name), score, priority, matchedMeaning, matchedTrait };
      }).sort((a, b) => b.priority - a.priority);
      // A sound-only match shouldn't crowd a good thematic option off the first page.
      if (input.focus === 'balanced') {
        const related = rank.findIndex((r) => r.matchedTrait || r.matchedMeaning);
        if (related >= 3) rank.splice(2, 0, ...rank.splice(related, 1));
      }
      data = {
        pronunciation: reading, estimated: !input.pronunciation && !profile?.pronunciation,
        meaning: input.meaning || profile?.meaning || association?.en || '',
        meaningZh: input.meaning || profile?.meaningZh || association?.zh || '',
        hasThemes: rank.some((r) => r.matchedTrait || r.matchedMeaning),
        results: rank.slice(0, 9),
      };
    }
    if (data.error) return data;
    for (const row of data.results) {
      row.code = code;
      row.intro = NameLanguages[code][3].replace('#', row.name);
      row.introReading = IntroReadings[code]?.replace('#', row.reading);
      if (row.matchedMeaning && !input.meaning && /^\p{Script=Han}+$/u.test(input.name))
        row.echo = [...input.name].find((ch) => NameEngine.hanThemes(ch).includes(row.theme));
    }
    return data;
  }

  globalThis.WorldEngine = { generate, rtl };
})();
