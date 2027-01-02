# Ming Studio · 名笺世界版

CreateWithHao.com

[Open the World Edition · 打开世界版](https://createwithhao.github.io/app-ming-studio-world/) · [Download for offline use · 下载离线版](https://github.com/CreateWithHao/app-ming-studio-world/raw/refs/heads/main/Ming-Studio-World.html) · [Original Chinese edition · 原版](https://createwithhao.github.io/app-ming-studio/)

Find a name in **50 languages**, beginning with Chinese. Tap the underlined language to change the naming language and scenery. Search in English, Chinese or the language’s own script. The globe in the upper right switches the page between the same **50 languages**. It keeps your name, target language, current selection and background. Your page language is remembered locally. The naming language starts in Chinese on a new visit.

Try **Sophia Taylor** with the female option. In Mandarin, the first suggestion is **戴思雅** (*Dài Sīyǎ*). On the card, switch to French and try saying *Bonjour, je m’appelle Sophie.* Switching back restores your choice for this session. For another example, enter **明月** as the given name and **王** as the surname. In English, **Luna Wang** carries over the image of the moon.

- Enter your given name and surname in the order you use. If you only have one name, select **I have one name**. Choose your gender option. **Open to all** favors names used across genders and can also suggest names typically associated with one gender.
- Give your own pronunciation or meaning if you wish. The app recognizes the translated themes in the active interface, plus selected keywords in other languages. The 48 additional interfaces show localized themes alongside detailed Chinese and English glosses.
- Compare three suggestions, or **Show more** to see nine. You can prioritize sound or meaning when a theme is available. Tap the name’s audio button or its introduction to try the pronunciation with a supported local voice.
- Names are processed locally. Switching languages does not send the name to a translation service. The PNG includes the selected Chinese name or the chosen given name in another language. Copies of a full name may include your original surname. No name history is stored after a fresh load.

## 名笺世界版

默认取中文名。点击标题中带下划线的语言，或在姓名卡上切换，便可把同一个原名放到不同语言里试一试。界面和取名都支持 50 种语言。背景随取名语言变化。右上角的地球按钮切换界面语言，保留已填姓名、取名语言、当前选择和背景。刷新后记住界面语言，取名语言默认回到中文。

选择「女」，用 Sophia Taylor 可以得到「戴思雅」。切换到法语，可以试读 *Bonjour, je m’appelle Sophie.* 如果你的名字是「王明月」，试着把「明月」填入名、「王」填入姓，切换到英语。Luna Wang 把「月」的意象带到了另一个语言环境中。

- 姓与名默认都要填写，顺序可调。仅在主动勾选「我只有一个名字」时省略姓氏。性别选项参考常见用法，选择「不限／非二元」时优先考虑中性名，也会提供其他用法。
- 可以自己提供读音、含义和希望体现的特质。支持用当前界面中的意象词匹配含义。新增的 48 种界面用当地语言解释意象，详细词义保留中英文对照。译文尚未逐项经过母语审校。
- 每次先显示三个候选，展开后共九个。识别到相关主题时，可切换「综合」「原音」「寓意」。姓名卡附当地语言自我介绍，可复制或用本地语音试听。
- 中文推荐保留已知汉字姓氏或选相近的中文姓。其他语言推荐名，展示与原姓或其拉丁拼写的搭配。外语导出图片仅含所选的名、释义和自我介绍，中文导出图片含所选中文全名。

## Coverage · 能力范围

The Chinese engine selects and screens combinations of characters. The other 49 language lists contain **1,275 records across 1,144 distinct written forms**. A form can belong to several languages. The catalog is curated and finite. Names, spelling variants, usage and gender associations vary across regions. A reading is an example, and a theme can be a cultural association or an image. Ask someone familiar with the language before making a lasting choice.

中文沿用汉字组合与普通话谐音筛查。另有 49 种语言的 1,275 条名字记录，按拼写去重为 1,144 种。同一名字可能在多个地区使用。词源和意象有区别，读音与性别习惯也会因地域而异。语料已做结构检查与来源抽查，尚未逐名完成母语审校。此处提供日常称呼灵感，不对正式姓名格式或所有方言的谐音作保证。

[Research · 产品调研](RESEARCH.md) · [Asia · 亚洲](languages/asia.md) · [Europe · 欧洲](languages/europe.md) · [Africa, West & Central Asia · 非洲、西亚及中亚等](languages/africa.md) · [Language list · 语种列表](languages/index.js)


## Run locally · 本地运行

Open the downloaded `Ming-Studio-World.html` in your browser to use the app offline. To preview the source version, run the following command from the repository directory. 下载单文件后，用浏览器打开即可离线使用。开发预览可在仓库目录运行下列命令，然后访问 [localhost:8000](http://localhost:8000/)。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

To rebuild the offline edition after a change, run the command below. 修改源码后，在仓库目录运行以下命令即可更新离线版。

```sh
node --test tests/*.test.cjs
python3 build_offline.py
```

## Credits · 素材署名

Choosing a Chinese name draws from [99 images](photos.js). The other 49 languages have [490 photographs](scenes.js), 10 per language, of places connected with those languages. The scenes are a selection of places, and languages cross borders. Selecting a naming language starts a brief transition while its next image loads. Each gallery shuffles independently and avoids consecutive repeats. Switching the interface language leaves the scene in place. The corner caption opens a larger view with title, author, original file and license. Assets are bundled locally for offline use.

取中文名时使用原有的 [99 幅作品](photos.js)。其他 49 种取名语言共选入 [490 幅风景摄影](scenes.js)，每种语言 10 幅，各自随机轮换，避免连续重复。选定新的取名语言时立即开始过渡，图片加载完成后与图注一起显示。切换界面语言时背景保持不变。例如取英文名时会看到新西兰、加拿大与澳大利亚的风景。语言与地区的关联仅用于选景。点角落的图注可查看作者、原作和许可。所有图像都已打包进离线版。

The additional photographs come from Wikimedia Commons. Each entry in [the image credits](scenes.js) identifies the original file, author or required credit and license. The photographs were resized and converted to WebP, with framing adapted to the screen. Each distributed image retains the terms indicated on its own entry, including the same ShareAlike license where applicable. Public domain entries link to their source status. [Commons reuse guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia).

新照片来自 Wikimedia Commons，按各自的许可缩放、转为 WebP 并适应屏幕取景。每张照片的许可独立列出，要求相同方式共享的照片沿用其标注的同一许可。公有领域作品链接到原始声明。

Language labels for the additional interfaces come from [Unicode CLDR 47](https://github.com/unicode-org/cldr/tree/release-47) via ICU 77.1. [Unicode License v3](vendor/CLDR-LICENSE.txt).

US English pronunciation data comes from CMUdict. The bundled fonts have individual SIL Open Font License notices. 部分美式英语读音取自 CMUdict，字体许可随文件提供。[CMUdict](CMUdict-LICENSE.txt) · [DM Sans](fonts/DM-Sans-OFL.txt) · [Instrument Serif](fonts/Instrument-OFL.txt) · [Ming Text](fonts/Ming-Text-OFL.txt)

[**AnyAscii 0.3.3**](https://github.com/anyascii/anyascii) supplies approximate, editable readings for additional scripts. Its JavaScript modules are packaged together as a browser script with the [ISC license](vendor/any-ascii-LICENSE.txt). Names with ambiguous characters or unwritten vowels may need a Latin reading from the user. 跨文字读音参考来自 AnyAscii，自动转写可能不准确，以本人提供的读音为准。
