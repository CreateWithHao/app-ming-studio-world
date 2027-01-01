(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const strings = {
    page: ['Page language', '界面语言'],
    brand: ['Ming Studio', '名笺'],
    create: ['Edit name', '修改原名'],
    back: ['Create a name', '起名'],
    formatLabel: ['Change name order', '切换姓名顺序'],
    givenFirst: ['Given name, then family name', '名在前，姓在后'],
    familyFirst: ['Family name, then given name', '姓在前，名在后'],
    familyLabel: ['Family name', '姓'],
    familyPronLabel: ['How do you say your family name?', '姓怎么读？'],
    familyError: ['Enter your family name.', '请填写你的姓。'],
    genderLabel: ['Gender', '性别'],
    selectGender: ['Select gender', '请选择性别'],
    female: ['Female', '女'],
    male: ['Male', '男'],
    neutral: ['Open to all', '不限／非二元'],
    genderError: ['Choose a gender option to continue.', '请选择性别选项。'],
    familyPronError: [
      'Add the sound of your family name in Latin letters.',
      '请用拉丁字母补充姓的读音。',
    ],
    cardTab: ['Name card', '姓名卡'],
    how: ['How it works', '取名方法'],
    title: ['Your name, in', '为你取个'],
    edition: ['World edition · 50 languages', '世界版 · 50 种语言'],
    picker: ['Name language', '选择取名语言'],
    search: ['Search in English or the local script', '搜索中文、英文或当地语言'],
    noLanguage: ['No match. Try the English or local language name.', '没有匹配的语言，试试中文或英文名称。'],
    featured: ['Start here', '常用语言'],
    others: ['More languages', '其他语言'],
    results: ['Search results', '搜索结果'],
    single: ['I have one name', '我只有一个名字'],
    singleLabel: ['Your name', '名字'],
    familySpelling: ['Your family name in Latin letters', '姓氏的拉丁字母拼写'],
    withFamily: ['With your surname', '搭配你的姓'],
    priority: ['Match priority', '推荐侧重'],
    balanced: ['Balance', '综合'],
    bySound: ['Sound', '原音'],
    byMeaning: ['Meaning', '寓意'],
    association: ['Possible association', '可能的联想'],
    alternative: ['An alternative with a different sound.', '这个候选提供了另一种读音。'],
    copyIntro: ['Copy introduction', '复制自我介绍'],
    hearIntro: ['Listen to the introduction', '听自我介绍'],
    classic: ['Original edition', '名笺原版'],
    sources: ['Name references', '名字资料'],
    love: ['Love', '爱'],
    joy: ['Joy', '喜悦'],
    nature: ['Nature', '自然'],
    hope: ['Hope', '希望'],
    try: ['Try', '试试'],
    meaning: ['What does your name mean?', '你的名字有什么含义？'],
    optional: ['Optional', '选填'],
    tune: ['Pronunciation & meaning', '读音与寓意'],
    pronLabel: ['How do you say your name?', '你的名字怎么读？'],
    pronHint: [
      'Write the sounds in Latin letters. Separate syllables with hyphens.',
      '用拉丁字母写出近似读音，音节之间可加短横线。',
    ],
    traitLabel: ['A quality you’d like to express', '你希望名字体现哪种特质？'],
    any: ['No preference', '不限'],
    wisdom: ['Wisdom', '智慧'],
    strength: ['Strength', '力量'],
    grace: ['Grace', '优雅'],
    peace: ['Peace', '安宁'],
    light: ['Light', '光明'],
    sample: ['Example name card', '示例姓名卡'],
    for: ['A name for ', '给 '],
    forEnd: ['', ' 的名字'],
    surname: ['Family name', '姓'],
    personal: ['Given name', '名'],
    hear: ['Listen', '听读音'],
    copy: ['Copy', '复制'],
    save: ['Save card', '保存名笺'],
    share: ['Save or share', '保存或分享'],
    saved: ['Your card has been downloaded.', '名笺图片已下载。'],
    shared: ['Card shared.', '名笺已分享。'],
    saveError: [
      'Couldn’t save the image. Please try again.',
      '图片保存失败，请重试。',
    ],
    details: ['Pronunciation & sources', '读音与出处'],
    copied: ['Copied.', '已复制。'],
    manualCopy: ['Select and copy: ', '可选中复制：'],
    audioMissing: [
      'No local voice for this language is available on this device.',
      '此设备暂时没有该语言的本地语音。',
    ],
    why: ['Why this name?', '推荐理由'],
    choices: ['Suggested names', '候选名字'],
    more: ['Show more', '查看更多'],
    fewer: ['Show less', '收起'],
    sourceLink: ['Name origin', '查看原名词源'],
    sound: ['Sound match', '近音对应'],
    english: ['US English reading (CMUdict)', '美式英语参考读音（CMUdict）'],
    known: ['Suggested reading', '参考读音'],
    user: ['Your reading', '你提供的读音'],
    estimated: ['Estimated reading', '推测读音'],
    meaningKnown: ['Recorded meaning', '原名释义'],
    meaningUser: ['Your meaning', '你提供的含义'],
    unknown: [
      'We matched the sounds of your name. Add its meaning to refine the suggestions.',
      '这个名字按读音选字。补充原名的寓意后，可以进一步匹配字义。',
    ],
    yesTrait: [
      'The selected quality is reflected in the given name.',
      '名字用字包含所选特质。',
    ],
    noTrait: [
      'There was no close sound match expressing the selected quality.',
      '近音候选中未匹配到所选特质。',
    ],
    nameError: ['Enter your given name.', '请填写你的名。'],
    pronError: [
      'Please add a pronunciation using Latin letters, such as so-fee-ah.',
      '请补充拉丁字母读音，例如 so-fee-ah。',
    ],
    ready: ['Your name suggestions are ready.', '候选名字已生成。'],
    selection: ['Selected name', '当前姓名'],
    close: ['Close', '关闭'],
  };
  let ui = 'en';
  try {
    const saved = localStorage.getItem('ming-world-ui');
    if (Object.hasOwn(NameLanguages, saved)) ui = saved;
  } catch {}
  let lang, local, pagePicker;
  function setLocale() {
    lang = Number(ui === 'zh');
    const row = PageText[ui];
    local = row && {
      ...row, brand: 'Ming Studio',
      givenFirst: row.personal + ' · ' + row.familyLabel,
      familyFirst: row.familyLabel + ' · ' + row.personal,
      nameError: row.personal + ' · ' + row.required, familyError: row.familyLabel + ' · ' + row.required,
      genderError: row.selectGender, familyPronError: row.pronError, genderLabel: row.selectGender,
      results: row.search, featured: row.picker, back: row.generate, familySpelling: row.familyPronLabel,
      priority: row.tune, choices: row.cardTab, ready: row.cardTab, share: row.save, shared: row.saved,
      manualCopy: row.copy + ' · ', for: '', forEnd: '', copyIntro: row.copy, hearIntro: row.hear,
      pronHint: '', surname: row.familyLabel,
    };
  }
  setLocale();
  const t = (key) => local ? local[key] : strings[key][lang];
  const svg = (id) =>
    '<svg class="icon" aria-hidden="true"><use href="#' + id + '"/></svg>';
  const esc = (value) =>
    String(value ?? '').replace(
      /[&<>"']/g,
      (c) =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;',
        })[c],
    );
  let target = 'zh';
  let request = {
      name: 'Sophia',
      familyName: 'Taylor',
      gender: 'female',
      order: 'given-first',
    },
    data = WorldEngine.generate(request, target);
  // Remember a comparison only until the next submission or page refresh.
  const picks = new Map();
  const choiceKey = (code, input) => code + '-' + (input.focus || 'balanced');
  let example = true,
    index = 0,
    expanded = false,
    errorKey = '';
  let manualOrder = false;
  function syncNameFields() {
    if (!manualOrder && !$('name').value && !$('family-name').value)
      $('name-format').value = ['zh', 'ja', 'ko', 'hu', 'vi'].includes(ui) ? 'family-first' : 'given-first';
    const order = $('name-format').value;
    const family = $('family-field');
    const single = $('single').checked;
    family.hidden = single;
    $('family-name').required = !single;
    $('name-format').parentElement.hidden = single;
    $('source-fields').classList.toggle('single', single);
    $('given-field').querySelector('label').textContent = t(single ? 'singleLabel' : 'personal');
    updateTarget();
    $('name-format').title = t('formatLabel');
    const fields = $('source-fields');
    if (order === 'family-first') fields.prepend(family);
    else fields.append(family);
    for (const button of document.querySelectorAll('.examples button')) {
      button.textContent = originalDisplayName({
        order: single ? 'single' : order,
        manualOrder,
        name: button.dataset.given,
        familyName: button.dataset.family,
      });
    }
  }
  function originalDisplayName(input) {
    if (input.order === 'single') return input.name;
    const parts = [input.name, input.familyName];
    const joined = parts.every((part) =>
      /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]+$/u.test(part),
    );
    if (input.manualOrder ? input.order === 'family-first' : joined) parts.reverse();
    return parts.join(joined ? '' : ' ');
  }
  function clearError() {
    $('error').textContent = '';
    errorKey = '';
    for (const id of [
      'name',
      'family-name',
      'gender',
      'family-reading',
      'pronunciation',
    ]) {
      $(id).removeAttribute('aria-invalid');
      $(id).removeAttribute('aria-describedby');
    }
  }
  $('single').addEventListener('change', syncNameFields);
  $('name-format').addEventListener('change', () => {
    manualOrder = true;
    syncNameFields();
  });
  $('name-form').addEventListener('input', clearError);
  const langName = (code) => LanguageLabels[ui]?.[code] || NameLanguages[code][lang];
  const displayName = () => {
    if (!lang) return langName(target);
    const short = { en: '英文', ja: '日文', ko: '韩文', fr: '法文', es: '西班牙文', de: '德文', ru: '俄文', it: '意大利文' };
    return (short[target] || langName(target)) + '名';
  };
  function updateTarget() {
    globalThis.MingBackground.update(target, ui, local);
    const title = displayName();
    $('target-title').textContent = title;
    $('cover-title').classList.toggle('long-title', title.length > (lang ? 4 : 8));
    $('target').setAttribute('aria-label', title + ' · ' + t('picker'));
    $('card-language').querySelector('span').textContent = langName(target);
    $('card-language').setAttribute('aria-label', langName(target) + ' · ' + t('picker'));
    $('generate-label').textContent = local ? t('generate') : lang ? '寻找我的' + title : 'Find my ' + title + ' name';
    $('family-help').hidden = $('single').checked;
    $('family-help').querySelector('label').textContent = t(target === 'zh' ? 'familyPronLabel' : 'familySpelling');
    $('family-reading').placeholder = target === 'zh' ? 'tah-nah-kah' : 'Zhang';
  }

  const aliases = {
    zh: '汉语 中文 华语 普通话 中国 Mandarin zhongwen 汉字',
    en: '英语 英国 美国 yingyu yingwen', ja: '日文 日本 nihongo riyu',
    ko: '韩文 韩国 한국 朝鲜语 hangul', fr: '法文 法国 francais',
    es: '西语 西班牙文 español castellano mexico', pt: '葡语 巴西 brasil brazil',
    de: '德文 德国', ru: '俄文 俄罗斯', fa: 'farsi 伊朗', hi: '印度 हिन्दी हिंदी',
    fil: 'tagalog 菲律宾', tr: '土耳其文', id: '印尼文 印度尼西亚语', ar: '阿语 阿拉伯文',
    bn: 'bangla', no: 'bokmål', hu: 'magyar', he: 'עברית', uz: 'uzbek',
  };
  const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').trim();
  function listLanguages() {
    const query = normalize($('search-language').value);
    const codes = Object.keys(NameLanguages);
    const active = pagePicker ? ui : target;
    const selected = codes.filter((code) =>
      [code, langName(code), ...NameLanguages[code].slice(0, 3), aliases[code] || ''].some((word) => normalize(word).includes(query)));
    const sorted = (a, b) => langName(a).localeCompare(langName(b), ui);
    const group = (ids, title) => {
      if (!ids.length) return '';
      return `<h3>${title}</h3><div class="language-grid">` + ids.map((code) => {
        const native = NameLanguages[code][2];
        const label = pagePicker ? native : langName(code);
        let subtitle = pagePicker ? langName(code) : native;
        if (normalize(subtitle) === normalize(label)) subtitle = NameLanguages[code][code === 'en' ? 1 : 0];
        return `<button type="button" data-code="${code}" aria-pressed="${code === active}">
          <span><bdi>${label}</bdi><small><bdi>${subtitle}</bdi></small></span>${code === active ? svg('tick') : ''}
        </button>`;
      }).join('') + '</div>';
    };
    const featured = pagePicker ? [ui, ...codes.filter(c => c !== ui).slice(0,7)] : codes.slice(0,8);
    $('language-options').innerHTML = query
      ? group(selected.sort((a,b) => Number(b === query) - Number(a === query) || sorted(a,b)), t('results')) || `<p role="status">${t('noLanguage')}</p>`
      : group(featured, pagePicker ? 'Ming Studio · 50' : t('featured')) + group(codes.filter(c => !featured.includes(c)).sort(sorted), t('others'));
    $('language-options').scrollTop = 0;
  }
  for (const trigger of document.querySelectorAll('[data-picker]')) {
    trigger.addEventListener('click', () => {
      pagePicker = trigger.id === 'lang';
      $('picker-title').textContent = t(pagePicker ? 'page' : 'picker');
      $('search-language').value = '';
      listLanguages();
      $('languages').showModal();
      if (matchMedia('(pointer: fine)').matches) $('search-language').focus();
    });
  }
  $('dismiss-languages').onclick = () => $('languages').close();
  $('search-language').oninput = listLanguages;
  $('search-language').addEventListener('keydown', (event) => {
    if (event.isComposing || !['Enter','ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const first = $('language-options').querySelector('button');
    if (event.key === 'Enter') first?.click();
    else first?.focus();
  });
  $('language-options').addEventListener('click', (event) => {
    const code = event.target.closest('[data-code]')?.dataset.code;
    if (!code) return;
    $('languages').close();
    if (pagePicker) {
      if (ui === code) return;
      ui = code;
      try { localStorage.setItem('ming-world-ui', ui); } catch {}
      setLocale();
      updateLanguage();
      return;
    }
    if (code === target) return;
    target = code;
    clearError();
    updateTarget();
    if (!$('name-card').hidden) openCard(request, example);
  });
  $('match-controls').addEventListener('click', (event) => {
    const focus = event.target.dataset.focus;
    if (!focus || focus === request.focus) return;
    openCard({ ...request, focus }, example);
    event.target.focus({ preventScroll: true });
  });

  function updateEditButton() {
    const label = t(example ? 'back' : 'create');
    $('create-tab').querySelector('span').textContent = label;
    $('create-tab').setAttribute('aria-label', label);
  }

  function updateLanguage() {
    document.documentElement.lang = lang ? 'zh-Hans' : ui;
    document.documentElement.dir = WorldEngine.rtl.has(ui) ? 'rtl' : 'ltr';
    document.body.classList.toggle('localized', Boolean(local));
    document.title =
      t('brand') +
      ' · ' + t('edition');
    document
      .querySelectorAll('[data-t]')
      .forEach((el) => (el.textContent = t(el.dataset.t)));
    $('lang').lastElementChild.textContent = lang ? '中文' : ui.toUpperCase();
    $('lang').setAttribute('aria-label', t('page') + ' · ' + NameLanguages[ui][2]);
    $('lang').title = t('page');
    $('card-tab').setAttribute('aria-label', t('cardTab'));
    updateEditButton();
    $('search-language').placeholder = t('search');
    $('search-language').setAttribute('aria-label', t('search'));
    $('dismiss-languages').setAttribute('aria-label', t('close'));
    $('meaning').placeholder = local ? [t('wisdom'), t('light'), t('peace')].join(' · ') : lang
      ? '例如 智慧、光明、希望'
      : 'e.g. light, wisdom, or peace';
    $('pronunciation').placeholder = 'so-fee-ah';
    $('close').setAttribute('aria-label', t('close'));
    document.querySelector('.help').setAttribute('aria-label', t('how'));
    $('error').textContent = errorKey ? t(errorKey) : '';
    syncNameFields();
    if (!$('name-card').hidden) render();
  }
  // Outside the two full gloss languages, identify themes as associations.
  // Keep the detailed Chinese and English dictionary text available separately.
  function localReason(r) {
    const given = request.order === 'single' ? 0 : 1;
    const chinese = r.code === 'zh';
    const word = (label, value) => value ? '<p>' + label + ' · <bdi>' + esc(value) + '</bdi></p>' : '';
    const themes = (ch) => NameEngine.hanThemes(ch).map(t).filter(Boolean).slice(0, 2).join(' · ');
    const gloss = chinese ? '<div class="breakdown">' + r.characters.map((c, i) =>
      '<div class="char-row"><span class="char-badge" lang="zh-Hans">' + esc(c.hanzi) +
      '</span><p>' + (i < given ? t('surname') : themes(c.hanzi) || esc(c.zh)) + '</p></div>').join('') + '</div>'
      : word(t('association'), t(r.theme));
    const matched = chinese ? r.meaningCharacters.join(' · ') : r.matchedMeaning && (r.echo || t(r.theme));
    const sound = chinese ? r.soundPairs.slice(given && data.familyReadingSource !== 'hanzi' ? 1 : 0)
      .map(p => p.from + ' → ' + p.to).join(' · ') :
      r.score >= .45 ? data.pronunciation + ' → ' + (r.reading || r.name) : '';
    const notes = chinese ? r.characters.slice(given).map(c => word(esc(c.hanzi), c.zh + ' · ' + c.en)).join('') :
      word(esc(r.name), r.zh + ' · ' + r.en);
    return gloss + word(t('bySound'), sound) + word(t('match'), matched) +
      (r.matchedTrait ? word(t('traitLabel'), t(request.trait)) : '') +
      (!matched && !r.matchedTrait ? '<p>' + t(sound ? 'unknown' : 'alternative') + '</p>' : '') +
      (!chinese && given ? word(t('withFamily'), r.full) : '') +
      '<details class="notes"><summary>' + t('details') + svg('chevron') + '</summary>' +
      word(t('reading'), data.pronunciation) + notes + '</details>';
  }
  function chineseReason(r) {
    const single = request.order === 'single';
    const given = r.characters.slice(single ? 0 : 1);
    const key = request.name.normalize('NFKC').trim().toLowerCase();
    const profile = Object.hasOwn(globalThis.NameProfiles, key)
      ? globalThis.NameProfiles[key]
      : null;
    const origin =
      profile && data.source !== 'user'
        ? ' <a href="' +
          esc(profile.sourceUrl) +
          '" target="_blank" rel="noreferrer">' +
          t('sourceLink') +
          ' ↗</a>'
        : '';
    const meaning = esc(lang ? data.meaningZh || data.meaning : data.meaning);
    const meaningLabel =
      data.source === 'known' ? t('meaningKnown') : data.source === 'association' ? t('association') : t('meaningUser');
    const matched = r.meaningCharacters.join(lang ? '、' : ' and ');
    const sounds = r.soundPairs.slice(
      single || data.familyReadingSource === 'hanzi' ? 0 : 1,
    );
    const echo = sounds
      .map(({ from, to }) => {
        const letter = given.find((c) => c.pinyin === to);
        return esc(from) + ' → ' + esc(letter.hanzi) + ' ' + esc(to);
      })
      .join(' · ');
    let reason =
      data.source === 'association'
        ? (lang ? (matched ? '「' + esc(matched) + '」与原名的意象相呼应。' : '这个名字以近音为主。') :
            (matched ? esc(matched) + ' echoes an association of the original name.' : 'This choice favors sound.'))
        : data.source === 'unknown'
        ? t('unknown')
        : matched
          ? lang
            ? `「${esc(matched)}」呼应了${data.source === 'known' ? '原名' : '你写下'}的寓意「${meaning}」。`
            : `${esc(matched)} ${r.meaningCharacters.length === 1 ? 'echoes' : 'echo'} the meaning ${data.source === 'known' ? 'of your name' : 'you provided'}, “${meaning}”.`
          : lang
            ? `这个名字以近音为主，未直接表达「${meaning}」的含义。`
            : `This choice favors sound. It doesn’t directly express “${meaning}”.`;
    if (
      matched &&
      given.length === 2 &&
      r.meaningCharacters.length === 1
    ) {
      const other = given.find((c) => c.hanzi !== matched);
      reason += lang
        ? '「' + esc(other.hanzi) + '」则取「' + esc(other.zh) + '」之意。'
        : ' ' + esc(other.hanzi) + ' means “' + esc(other.en) + '”.';
    }
    const familySource = {
      hanzi: lang ? '沿用原姓' : 'Original surname retained',
      user: lang ? '你提供的姓氏读音' : 'Your family-name reading',
      estimated: lang ? '姓氏参考读音' : 'Suggested surname reading',
    };
    const notes = [
      !single && familySource[data.familyReadingSource] +
        ' · ' +
        esc(request.familyName) +
        (data.familyReadingSource === 'hanzi'
          ? ''
          : ' → ' + esc(r.characters[0].hanzi)) +
        ' (' +
        esc(r.characters[0].pinyin) +
        ')',
      t(data.soundSource) + ' · ' + esc(data.pronunciation),
      r.meaningAddition &&
        (lang ? '取义用字' : 'Chosen for meaning') +
          ' · ' +
          esc(r.meaningAddition),
      r.omittedSounds?.length &&
        (lang ? '省略的原名音节' : 'Omitted syllables') +
          ' · ' +
          esc(r.omittedSounds.join(' · ')),
      (data.source === 'unknown' ? '' : meaningLabel + ' · ' + meaning) +
        origin,
    ].filter(Boolean);
    return '<div class="breakdown">' +
      r.characters
        .map(
          (c, i) =>
            '<div class="char-row"><span class="char-badge' +
            (c.hanzi.length > 1 ? ' compound' : '') +
            '" lang="zh-Hans">' +
            esc(c.hanzi) +
            '</span><p>' +
            (i || single ? esc(lang ? c.zh : c.en) : t('surname')) +
            '</p></div>',
        )
        .join('') +
      '</div>' +
      (echo
        ? '<p class="pairs">' + t('sound') + ' &nbsp; ' + echo + '</p>'
        : '') +
      '<p>' +
      reason +
      (request.trait ? ' ' + t(r.matchedTrait ? 'yesTrait' : 'noTrait') : '') +
      '</p>' +
      '<details class="notes"><summary>' +
      t('details') +
      svg('chevron') +
      '</summary>' +
      notes.map((note) => '<p>' + note + '</p>').join('') +
      '</details>';
  }
  function worldReason(r) {
    const meaning = esc(lang ? data.meaningZh : data.meaning);
    const usage = {
      f: ['Usually feminine', '常用于女性'],
      m: ['Usually masculine', '常用于男性'],
      u: ['Used across genders', '不同性别均有使用'],
    };
    const where = r.matchedTrait
      ? (lang ? `与所选的「${t(request.trait)}」相呼应。` : `It reflects your choice of ${t(request.trait).toLowerCase()}.`)
      : r.echo
        ? (lang ? `「${esc(r.echo)}」是原名中保留下来的意象。` : `The connection comes from ${esc(r.echo)} in your name, ${meaning}.`)
      : r.matchedMeaning
        ? (lang ? `与「${meaning}」的意象相近。` : `It shares a theme with “${meaning}”.`)
        : meaning && data.hasThemes
          ? (lang ? `与「${meaning}」没有直接的含义对应。` : `There’s no direct link to “${meaning}”.`)
          : '';
    const sound = data.pronunciation && r.score >= .45
      ? `<p class="pairs">${t(data.estimated ? 'estimated' : 'sound')} &nbsp; <bdi>${esc(data.pronunciation)}</bdi> → <bdi>${esc(r.reading || r.name)}</bdi></p>`
      : r.matchedMeaning || r.matchedTrait ? '' : `<p>${t('alternative')}</p>`;
    const family = request.order === 'single' ? '' :
      `<p>${t('withFamily')} &nbsp; <bdi dir="${direction()}">${esc(r.full)}</bdi></p>`;
    const note = {
      ja: ['One possible reading of these characters is shown.','同一组汉字可能有多种读音，这里选取其中一种。'],
      ko: ['If shown, the hanja illustrate one possible meaning.','释义所列汉字为示例，同一读音可对应不同的字。'],
      vi: ['Keep the tone marks when writing this name.','书写时请保留名字的声调符号。'],
      th: ['This is a given name. A Thai nickname is often a separate choice.','这里推荐的是正式的名，泰语昵称通常另取。'],
    }[target];
    return `<div class="gloss"><span>${esc(lang ? r.zh : r.en)}</span><small>${usage[r.gender][lang]}</small></div>
      ${sound}${where ? '<p>' + where + '</p>' : ''}${family}
      ${note ? '<p class="locale-note">' + note[lang] + '</p>' : ''}`;
  }
  const direction = () => WorldEngine.rtl.has(target) ? 'rtl' : 'ltr';
  function render() {
    const r = data.results[index];
    const chinese = target === 'zh';
    $('match-controls').hidden = !data.hasThemes;
    $('match-controls').setAttribute('aria-label', t('priority'));
    document.querySelectorAll('[data-focus]').forEach((el) =>
      el.setAttribute('aria-pressed', String((request.focus || 'balanced') === el.dataset.focus)));
    const leading = [0, 1, !expanded && index >= 3 ? index : 2];
    const choice = (i) => `<button type="button" data-index="${i}" aria-pressed="${i === index}">
      <bdi lang="${target}">${esc(data.results[i].name)}</bdi></button>`;
    const extra = data.results.map((_, i) => i).filter((i) => !leading.includes(i));
    const plate = chinese ? r.characters.map((c) =>
      `<div class="glyph"><b lang="zh-Hans">${esc(c.hanzi)}</b><i>${esc(c.pinyin)}</i></div>`).join('') :
      `<bdi class="foreign-name" lang="${target}">${esc(r.name)}</bdi>
       ${r.reading && r.reading !== r.name ? '<span class="reading">' + esc(r.reading) + '</span>' : ''}`;
    const title = example ? t('sample') + ' · ' : t('for');
    $('result').classList.toggle('international', !chinese);
    $('result').innerHTML = `
      <div class="choices" role="group" aria-label="${t('choices')}">${leading.map(choice).join('')}</div>
      <div class="choices" id="extra-choices" role="group" aria-label="${t('choices')}" ${expanded ? '' : 'hidden'}>
        ${extra.map(choice).join('')}
      </div>
      <button type="button" id="expand-choices" aria-expanded="${expanded}" aria-controls="extra-choices">
        ${t(expanded ? 'fewer' : 'more')}${svg('chevron')}
      </button>
      <div class="nameplate" dir="${direction()}" aria-label="${esc(r.name)}">${plate}</div>
      <h2 id="card-heading" class="card-caption">${title}<bdi>${esc(originalDisplayName(request))}</bdi>${example ? '' : t('forEnd')}</h2>
      <div class="card-actions">
        <button type="button" id="hear">${svg('sound')}${t('hear')}</button>
        <button type="button" id="copy-name">${svg('copy')}${t('copy')}</button>
        <button type="button" id="save-card">${svg('save')}${t(NameCard.canShare ? 'share' : 'save')}</button>
      </div>
      <p class="inline-status" id="action-status" role="status"></p>
      <div class="introduction">
        <button type="button" id="say-hello" aria-label="${t('hearIntro')}">
          ${svg('sound')}<span><bdi lang="${target}" dir="${direction()}">${esc(r.intro)}</bdi>
          ${r.introReading ? '<small>' + esc(r.introReading) + '</small>' : ''}</span>
        </button>
        <button type="button" id="copy-intro" aria-label="${t('copyIntro')}">${svg('copy')}</button>
      </div>
      <details id="reason" open>
        <summary>${t('why')}${svg('chevron').replace('class="icon"', 'class="icon fold"')}</summary>
        ${local ? localReason(r) : chinese ? chineseReason(r) : worldReason(r)}
      </details>`;
    if (!chinese) {
      fitName();
      document.fonts.ready.then(fitName);
    }
  }

  function fitName() {
    const hero = document.querySelector('.foreign-name');
    if (!hero) return;
    hero.style.fontSize = '';
    const available = hero.parentElement.clientWidth;
    if (available && hero.scrollWidth > available)
      hero.style.fontSize = Math.max(26, Math.floor(parseFloat(getComputedStyle(hero).fontSize) * available / hero.scrollWidth)) + 'px';
  }
  window.addEventListener('resize', fitName);

  function showView(card) {
    window.speechSynthesis?.cancel();
    $('create-tab').hidden = !card;
    $('card-tab').hidden = card;
    $('create-panel').hidden = card;
    $('name-card').hidden = !card;
    document.body.classList.toggle('showing-card', card);
    updateEditButton();
    $(card ? 'name-card' : 'card-tab').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  $('create-tab').addEventListener('click', () => showView(false));
  $('card-tab').addEventListener('click', () => {
    if (data.results[0].code !== target) openCard(request, example);
    else {
      showView(true);
      render();
    }
  });
  document
    .querySelector('.brand')
    .addEventListener('click', () => showView(false));
  function openCard(next, preview = false) {
    const output = WorldEngine.generate(next, target);
    const errors = {
      name: ['nameError', 'name'],
      familyName: ['familyError', 'family-name'],
      gender: ['genderError', 'gender'],
      familyPronunciation: ['familyPronError', 'family-reading'],
      pronunciation: ['pronError', 'pronunciation'],
    };
    clearError();
    if (output.error) {
      if (!$('name-card').hidden) showView(false);
      const [message, id] = errors[output.error];
      errorKey = message;
      $('error').textContent = t(message);
      const field = $(id);
      if (field.closest('#tuning')) $('tuning').open = true;
      field.setAttribute('aria-invalid','true');
      field.setAttribute('aria-describedby','error');
      field.focus();
      return;
    }
    request = next;
    example = preview;
    data = output;
    index = picks.get(choiceKey(target, next)) || 0;
    expanded = false;
    showView(true);
    render();
    $('announce').textContent = t('ready') + ' ' + data.results[index].name;
  }
  $('name-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const single = $('single').checked;
    const next = {
      order: single ? 'single' : $('name-format').value,
      manualOrder,
      familyName: single ? '' : $('family-name').value.trim(),
      familyPronunciation: single ? '' : $('family-reading').value.trim(),
      name: $('name').value.trim(),
      gender: $('gender').value,
      pronunciation: $('pronunciation').value.trim(),
      locale: ui,
      meaning: $('meaning').value.trim(),
      trait: $('trait').value,
      focus: 'balanced',
    };
    picks.clear();
    openCard(next);
  });
  document.querySelector('.examples').addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;
    if (!$('single').checked) $('family-name').value = e.target.dataset.family;
    $('family-reading').value = '';
    $('name').value = e.target.dataset.given;
    $('pronunciation').value = '';
    $('meaning').value = '';
    clearError();
    if (!$('gender').value) $('gender').focus();
    else document.querySelector('.generate').focus();
  });
  $('result').addEventListener('click', async (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    const r = data.results[index];
    if (button.id === 'expand-choices') {
      expanded = !expanded;
      render();
      $('expand-choices').focus({ preventScroll: true });
      return;
    }
    if (button.dataset.index !== undefined) {
      window.speechSynthesis?.cancel();
      index = Number(button.dataset.index);
      picks.set(choiceKey(target, request), index);
      render();
      document
        .querySelector('[data-index="' + index + '"]')
        .focus({ preventScroll: true });
      $('announce').textContent =
        t('selection') + ' ' + data.results[index].name;
      return;
    }
    if (button.id === 'save-card') {
      const status = $('action-status');
      status.textContent = '';
      button.disabled = true;
      try {
        const outcome = await NameCard.save(r, Boolean(lang));
        if (outcome !== 'cancelled') status.textContent = t(outcome);
      } catch {
        status.textContent = t('saveError');
      } finally {
        button.disabled = false;
      }
    }
    if (button.id === 'copy-name' || button.id === 'copy-intro') {
      const value = button.id === 'copy-intro' ? r.intro :
        target === 'zh' ? r.hanzi + ' · ' + r.pinyin : r.full;
      try {
        await navigator.clipboard.writeText(value);
        $('action-status').textContent = t('copied');
      } catch {
        $('action-status').textContent = t('manualCopy') + value;
      }
    }
    if (button.id === 'hear' || button.id === 'say-hello') {
      const aliases = { zh: ['zh','cmn'], no: ['no','nb','nn'], fil: ['fil','tl'], he: ['he','iw'], id: ['id','in'] };
      const allowed = aliases[target] || [target];
      const voice = window.speechSynthesis?.getVoices().find((v) =>
        v.localService && allowed.includes(v.lang.toLowerCase().split(/[-_]/)[0]) &&
        (target !== 'zh' || !/cantonese|yue|粤|廣東|-hk|-mo/i.test(v.name + v.lang)));
      if (!voice) {
        $('action-status').textContent = t('audioMissing');
        return;
      }
      const spoken = target === 'ja' ? NameKana[r.name] : r.name;
      const message = new SpeechSynthesisUtterance(button.id === 'hear' ? spoken :
        NameLanguages[target][3].replace('#', spoken));
      message.lang = voice.lang;
      message.voice = voice;
      message.rate = 0.82;
      const status = $('action-status');
      status.textContent = '';
      message.onerror = (e) => {
        if (!['canceled','interrupted'].includes(e.error)) status.textContent = t('audioMissing');
      };
      speechSynthesis.cancel();
      speechSynthesis.speak(message);
    }
  });
  window.speechSynthesis?.getVoices();

  document.querySelector('[data-method]').addEventListener('click', () => {
    const parts = local ? [
      [local.page, local.help1], [local.tune, local.help2], ['Ming Studio', local.help3],
    ] : lang ? [
      ['先选一种语言', '右上角的地球图标切换界面语言。点标题切换取名语言和背景。默认取中文名，姓名卡上也能直接换语言。原名按自己的习惯填写，可用中间的箭头切换顺序。单名者请勾选「我只有一个名字」。'],
      ['原音和寓意', '中文名用近音的姓和汉字组合，同时筛查部分普通话谐音。其他语言在当地使用的名字中匹配，保留你的姓或其拉丁拼写。可在「读音与寓意」中手动更正。'],
      ['怎样选择', '首选兼顾发音和联想。有对应的寓意时，可以调高原音或寓意的优先级。性别选项参考当地常见用法。选「不限」时优先展示中性名，也可能包含其他用法。读法与文化联想因人而异。'],
      ['把名字念出来', '点例句练习自我介绍。发音使用设备本地可用的语音，实际读法可能因方言或多音字不同。正式使用前，建议向熟悉当地语言的人确认。'],
      ['关于名笺', '姓名在本机处理。外语名片只导出选中的名和释义，中文名片包含推荐的中文姓氏。背景随取名语言切换，点图注可查看授权。'],
    ] : [
      ['Choose a language', 'The globe changes the interface language. Tap the title or the name card to change the naming language and scenery. Start in Chinese or try 49 other languages. Enter your names in either order. If you have a single name, check “I have one name”.'],
      ['Sound and meaning', 'For Chinese, we match the surname and combine characters by sound and meaning, screening for some awkward Mandarin homophones. Other languages use a curated list of given names with your surname or its Latin spelling. You can correct the reading and meaning.'],
      ['Make it yours', 'When we recognize a theme, you can favor sound or meaning. Gender reflects common usage. “No preference” favors shared names and can include other choices. Regional associations and readings vary.'],
      ['Try an introduction', 'Tap the sentence to hear it using an on-device voice where available. Speech may miss a name’s particular reading. Ask a speaker familiar with the local culture before adopting a name.'],
      ['About this edition', 'Names are processed on your device. A saved card leaves off your original surname, except for a surname used in a Chinese name. Tap the caption to see the image credits and license.'],
    ];
    const base = 'https://github.com/CreateWithHao/app-ming-studio-world';
    $('method-body').innerHTML = parts.map(([h,p]) => `<h3>${h}</h3><p>${p}</p>`).join('') +
      `<p><a target="_blank" rel="noreferrer" href="${base}/tree/main/languages">${t('sources')} ↗</a>
      · <a href="https://createwithhao.github.io/app-ming-studio/" target="_blank" rel="noreferrer">${t('classic')} ↗</a></p>`;
    $('method-dialog').showModal();
  });
  $('close').addEventListener('click', () => $('method-dialog').close());
  updateLanguage();
})();
