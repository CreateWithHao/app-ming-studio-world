# Ming Studio · 名笺世界版

CreateWithHao.com

[Open the World Edition · 打开世界版](https://createwithhao.github.io/app-ming-studio-world/) · [Download for offline use · 下载离线版](https://github.com/CreateWithHao/app-ming-studio-world/raw/refs/heads/main/Ming-Studio-World.html) · [Original Chinese edition · 原版](https://createwithhao.github.io/app-ming-studio/)

Find a name in **50 languages**, beginning with Chinese. Tap the underlined language to change it. Search in English, Chinese or the language’s own script. The interface is available in English and Simplified Chinese.

Try **Sophia Taylor** with the female option. In Mandarin, the first suggestion is **戴思雅** (*Dài Sīyǎ*). On the card, switch to French and try saying *Bonjour, je m’appelle Sophie.* Switching back restores your choice for this session. For another example, enter **明月** as the given name and **王** as the surname. In English, **Luna Wang** carries over the image of the moon.

- Enter your given name and surname in the order you use. If you only have one name, select **I have one name**. Choose your gender option. **Open to all** favors names used across genders and can also suggest names typically associated with one gender.
- Give your own pronunciation or meaning if you wish. Meaning keywords work best in English or Chinese. The app recognizes a small number of additional common terms.
- Compare three suggestions, or **Show more** to see nine. You can prioritize sound or meaning when a theme is available. Tap the name’s audio button or its introduction to try the pronunciation with a supported local voice.
- Names are processed locally. Switching languages does not send the name to a translation service. The PNG includes the selected Chinese name or the chosen given name in another language. Copies of a full name may include your original surname. No name history is stored after a fresh load.

## 名笺世界版

默认取中文名。点击标题中带下划线的语言，或在姓名卡上切换，便可把同一个原名放到不同语言里试一试。界面支持中文和英文，取名支持 50 种语言。

选择「女」，用 Sophia Taylor 可以得到「戴思雅」。切换到法语，可以试读 *Bonjour, je m’appelle Sophie.* 如果你的名字是「王明月」，试着把「明月」填入名、「王」填入姓，切换到英语。Luna Wang 把「月」的意象带到了另一个语言环境中。

- 姓与名默认都要填写，顺序可调。仅在主动勾选「我只有一个名字」时省略姓氏。性别选项参考常见用法，选择「不限／非二元」时优先考虑中性名，也会提供其他用法。
- 可以自己提供读音、含义和希望体现的特质。含义关键词以中英文为主，另识别部分其他语言的常用词。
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

Each cycle of 99 images opens with a work of art, a glimpse of daily life and a view of technology in a random order. The collection ranges from Suzhou prints and garden courtyards to high-speed rail and radio astronomy. Tap the caption to read a short note about each image, with credits, source and license. A few works are shown in detail.

每轮 99 幅背景，开头三幅分别呈现文化、生活与科技，顺序随机。从苏州版画、园林茶席到高铁与射电望远镜，都配有中英文图注。点击角落的图注可翻阅作品，查看双语赏析、原作和许可。部分作品选取局部。[Image credits · 图像清单](photos.js)

US English pronunciation data comes from CMUdict. The bundled fonts have individual SIL Open Font License notices. 部分美式英语读音取自 CMUdict，字体许可随文件提供。[CMUdict](CMUdict-LICENSE.txt) · [DM Sans](fonts/DM-Sans-OFL.txt) · [Instrument Serif](fonts/Instrument-OFL.txt) · [Ming Text](fonts/Ming-Text-OFL.txt)

[**AnyAscii 0.3.3**](https://github.com/anyascii/anyascii) supplies approximate, editable readings for additional scripts. Its JavaScript modules are packaged together as a browser script with the [ISC license](vendor/any-ascii-LICENSE.txt). Names with ambiguous characters or unwritten vowels may need a Latin reading from the user. 跨文字读音参考来自 AnyAscii，自动转写可能不准确，以本人提供的读音为准。
