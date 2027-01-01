(() => {
  'use strict';

  const width = 1080;
  const height = 1440;
  const ink = '#1c3937';
  const paper = '#faf6eb';
  const song = 'MingText, "Songti SC", "Noto Serif CJK SC", serif';

  function landscape(ctx) {
    ctx.fillStyle = '#c76043';
    ctx.beginPath();
    ctx.arc(787, 1081, 37, 0, 2 * Math.PI);
    ctx.fill();
    // Interpolate a few ridgelines and roughen the edge like a dry brush.
    const ridges = [
      [1125, 1140, 1090, 1110, 1060, 1095, 1120, 1100, 1130, 1070, 1080],
      [1205, 1170, 1150, 1190, 1180, 1120, 1160, 1140, 1155, 1190, 1170],
      [1135, 1190, 1170, 1210, 1235, 1240, 1280, 1250, 1220, 1200, 1145],
      [1220, 1250, 1240, 1300, 1310, 1290, 1265, 1210, 1225, 1160, 1140],
      [1165, 1220, 1230, 1260, 1300, 1320, 1310, 1290, 1260, 1280, 1260],
    ];
    const washes = ['#bacbc3', '#87a9a3', '#567f7a', '#335d58', ink];
    ridges.forEach((points, layer) => {
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 2) {
        const position = (x / width) * (points.length - 1);
        const i = Math.min(Math.floor(position), points.length - 2);
        const y = points[i] + (points[i + 1] - points[i]) * (position - i);
        const side = x + layer * 117;
        const edge =
          9 * Math.sin(side / 21) +
          4 * Math.cos(side / 7) +
          3 * Math.sin(side * side);
        ctx.lineTo(x, y + edge);
      }
      ctx.lineTo(width, height);
      const mist = ctx.createLinearGradient(0, 1110, 0, 1360);
      mist.addColorStop(0, washes[layer]);
      mist.addColorStop(1, layer === ridges.length - 1 ? ink : paper);
      ctx.fillStyle = mist;
      ctx.fill();
    });
  }

  async function draw(result, zh) {
    await Promise.all([
      document.fonts.load('400 60px Instrument'),
      document.fonts.load('400 200px MingText', result.name + '名笺'),
      document.fonts.load('400 36px DM'),
    ]);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, width, height);
    landscape(ctx);
    ctx.fillStyle = 'rgba(143, 115, 78, 0.055)';
    for (let i = 0; i < 24000; i++) {
      ctx.fillRect(
        Math.random() * width,
        Math.random() * height,
        Math.random() * 6,
        1,
      );
    }

    ctx.textBaseline = 'middle';
    ctx.fillStyle = ink;
    ctx.font = '64px Instrument, serif';
    ctx.fillText('Ming Studio', 86, 76);
    ctx.font = '26px DM, sans-serif';
    ctx.fillText('CreateWithHao.com', 86, 133);
    ctx.fillStyle = '#a93725';
    ctx.fillRect(895, 73, 99, 57);
    ctx.textAlign = 'center';
    ctx.fillStyle = paper;
    ctx.font = '40px ' + song;
    ctx.fillText('名笺', 945, 102);
    ctx.fillStyle = ink;
    ctx.fillRect(86, 168, 908, 2);

    if (result.code === 'zh') drawChinese(ctx, result, zh);
    else drawWorld(ctx, result);
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('PNG export failed'));
      }, 'image/png');
    });
  }

  function drawChinese(ctx, result, zh) {
    // Center the whole name, including both characters of a compound surname.
    const letters = Array.from(result.hanzi);
    const size = Math.min(246, 840 / letters.length);
    ctx.font = size + 'px ' + song;
    letters.forEach((character, i) => {
      const offset = i - (letters.length - 1) / 2;
      ctx.fillText(character, width / 2 + size * 1.09 * offset, 370);
    });
    ctx.font = '60px Georgia, "Times New Roman", serif';
    ctx.fillText(result.pinyin, width / 2, 562, 900);

    const count = result.characters.length;
    result.characters.forEach((c, i) => {
      const y = 820 + (i - (count - 1) / 2) * 112;
      ctx.fillStyle = '#a8afa2';
      ctx.fillRect(86, y - 56, 908, 1);
      ctx.textAlign = 'center';
      ctx.fillStyle = ink;
      ctx.font = '56px ' + song;
      ctx.fillText(c.hanzi, 158, y);
      ctx.textAlign = zh ? 'left' : 'right';
      ctx.font = '35px ' + song;
      ctx.fillText(c.zh, zh ? 264 : 994, y, 237);
      ctx.textAlign = zh ? 'right' : 'left';
      ctx.font = '36px DM, sans-serif';
      ctx.fillText(c.en, zh ? 994 : 264, y, 457);
    });
  }

  function drawWorld(ctx, result) {
    const [language, , native] = NameLanguages[result.code];
    const font = 'DM, sans-serif';
    const nativeFont = 'Instrument, "Songti SC", serif';
    // Draw the whole string so connected scripts and combining marks stay intact.
    function line(value, y, maxSize, typeface, maxWidth = 910) {
      ctx.font = maxSize + 'px ' + typeface;
      const ratio = Math.min(1, maxWidth / ctx.measureText(value).width);
      if (ratio < 1) ctx.font = Math.floor(maxSize * ratio) + 'px ' + typeface;
      ctx.fillText(value, width / 2, y, maxWidth);
    }
    ctx.fillStyle = '#a33724';
    line(language === native ? language : language + '  ·  ' + native, 243, 38, font);
    ctx.fillStyle = ink;
    ctx.direction = WorldEngine.rtl.has(result.code) ? 'rtl' : 'ltr';
    line(result.name, result.reading ? 425 : 475, 192, nativeFont);
    line(result.intro, 907, 54, font);
    ctx.direction = 'ltr';
    if (result.reading) line(result.reading, 570, 48, font);
    ctx.fillStyle = '#a8afa2';
    ctx.fillRect(180, 638, 720, 1);
    ctx.fillStyle = ink;
    line(result.en, 702, 40, font);
    line(result.zh, 769, 38, song);
  }

  // Touch devices can save the PNG to Photos through the native share sheet.
  const canShare = Boolean(
    navigator.maxTouchPoints && navigator.canShare && navigator.share,
  );
  async function save(result, zh) {
    const blob = await draw(result, zh);
    const filename = result.name + ' · ' + NameLanguages[result.code][0] + ' · Ming Studio.png';
    if (canShare) {
      const file = new File([blob], filename, { type: blob.type });
      if (navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file] });
          return 'shared';
        } catch (error) {
          if (error.name === 'AbortError') return 'cancelled';
          // A browser may reject sharing if the user activation expired during export.
        }
      }
    }
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    return 'saved';
  }

  globalThis.NameCard = { save, canShare };
})();
