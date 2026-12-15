# 文明时间轴地球 · Civilization Timeline Globe

|
# 文明时间轴地球 · Civilization Timeline Globe


# 文明时间轴地球 · Civilization Timeline Globe

交互式 3D 地球 + 时间轴可视化。拖动底部时间轴，地球上的文明标记随年份出现、放大、淡出；点击标记查看时间范围、地理位置、可信度与来源。

> 本项目中的时间范围多为学术估算或传说推算，并非定论。每个文明条目带 `certainty` 字段标明可信度，请勿视为精确历史定论。

## 项目是什么 / 不是什么

- 是：3D 地球 + 时间轴的时空并置工具，用来直观感受同一时点上哪些文明并存。
- 不是：精确的历史地图，不画现代国界；不是文明优劣比较工具；不是定论性学术成果。

## 当前完成度（M1 原型）

| 功能 | 状态 |
|---|---|
| 可旋转 / 缩放地球，夜景纹理本地加载 | 已完成 |
| 时间轴：拖动、播放 / 暂停、1×/2×/4×、公元前分段显示 | 已完成 |
| 55 个文明标记随年份出现 / 鼎盛 / 衰落 | 已完成 |
| 传说/信史视觉区分（`传说估算` 半透明标记 + 扩散光环） | 已完成 |
| 点击标记弹出信息卡（时间范围、鼎盛期、区域、坐标、描述、certainty、来源） | 已完成 |
| 左侧大洲分组（中国单列 + 亚洲/欧洲/非洲/美洲并列，靠左竖排五栏，各自滚动；点击定位并弹卡，不遮挡地球） | 已完成 |
| 窄屏适配（≤600px 隐藏倍速与刻度，时间轴改为整行滑块） | 已完成 |
| 状态对比视图（各文明状态条） | 未做（后续版本） |
| 2D 降级模式 | 未做（后续版本） |
| 数据校验脚本 + GitHub Actions + PR 模板 + 贡献指南 + 许可 | 已完成（M3 骨架） |
| Vercel / GitHub 线上发布 | 待用户账号授权（M2） |

## 技术栈

- 3D 地球：globe.gl 2.46（基于 Three.js）
- 前端：React 19 + Vite 8
- 时间轴：原生 range 滑块 + 单一 `currentYear` state
- 数据：静态 JSON（`public/data/civilizations.json`），无后端
- 纹理：`public/textures/earth-night.jpg`（本地文件，不依赖外网）

## 本地运行

```bash
cd F:\AI-deepseek\3D地球文明发展史\civilization-globe
npm install
npm run dev        # http://localhost:5173
```

生产构建与预览：

```bash
npm run build
npm run preview    # http://localhost:4173
```

调试辅助：URL 可带 `?year=-2000`、`?select=xia` 直接定位到指定年份并打开对应文明信息卡。

## 目录结构

```
civilization-globe/
├── .github/
│   ├── workflows/validate-data.yml   # PR 自动校验 JSON + 构建
│   └── PULL_REQUEST_TEMPLATE.md
├── public/
│   ├── data/civilizations.json
│   └── textures/earth-night.jpg
├── scripts/
│   ├── validate-data.mjs             # 字段/枚举/范围/唯一性校验
│   └── merge-batch.mjs               # 合并 Hermes 批次并更正来源
├── src/
│   ├── App.jsx                    # 状态与年份计算（currentYear 单一驱动）
│   ├── main.jsx
│   ├── styles.css
│   └── components/
│       ├── Globe.jsx              # globe.gl 封装：点、光环、相机
│       ├── Timeline.jsx           # 时间轴 + 播放 + 倍速
│       └── CivilizationPanel.jsx  # 文明信息卡
├── index.html
├── package.json
├── vite.config.js
├── LICENSE                        # 代码 MIT / 数据 CC BY-SA 4.0
├── CONTRIBUTING.md
└── PLAN.md
```

数据校验：

```bash
node scripts/validate-data.mjs
```

## 数据格式

每条文明一条记录：

| 字段 | 含义 | 必填 |
|---|---|---|
| `id` | 唯一标识 | 是 |
| `name` | 文明名称 | 是 |
| `region` | 地理区域描述 | 是 |
| `lat` / `lng` | 标记经纬度 | 是 |
| `startYear` / `endYear` | 时间范围（公元前为负数） | 是 |
| `peakYears` | 鼎盛期区间 `[起, 止]` | 否 |
| `certainty` | `考古测年` / `信史纪年` / `传说估算` | 是 |
| `continent` | 分组用：`中国` / `亚洲` / `欧洲` / `非洲` / `美洲`；中国境内遗址一律归"中国"，与"亚洲"分开 | 是（缺则告警） |
| `color` | 标记颜色（十六进制） | 是 |
| `description` | 简要描述 | 是 |
| `sources` | 来源列表，至少一条 | 是 |

## 文明条目（55 条）

按起始年排序：

| 文明 | 大洲 | 时间范围 | 可信度 | 来源 |
|---|---|---|---|---|
| 良渚 | 中国 | 前 3300—前 2300 | 考古测年 | Li Liu & Xingcan Chen, The Archaeology of China, Cambridge University Press, 2012 |
| 古埃及 | 非洲 | 前 3100—前 2181 | 考古测年 | Ian Shaw (ed.), The Oxford History of Ancient Egypt, Oxford University Press, 2000 |
| 两河流域 | 亚洲 | 前 2900—前 2000 | 考古测年 | The Cambridge Ancient History, Vols. I–II, Cambridge University Press |
| 黄帝 | 中国 | 前 2700—前 2600 | 传说估算 | 《史记·五帝本纪》；夏商周断代工程简本 2000 |
| 米诺斯 | 欧洲 | 前 2700—前 1450 | 考古测年 | J. Lesley Fitton, Minoans, British Museum Press, 2002 |
| 印度河流域文明 | 亚洲 | 前 2600—前 1900 | 考古测年 | G. L. Possehl, The Indus Civilization: A Contemporary Perspective, AltaMira Press, 2002 |
| 玛雅（前古典期） | 美洲 | 前 2500—公元 250 | 考古测年 | R. J. Sharer & L. P. Traxler, The Ancient Maya (6th ed.), Stanford University Press, 2006 |
| 尧舜禹 | 中国 | 前 2350—前 2070 | 传说估算 | 《尚书·尧典》；夏商周断代工程简本 2000 |
| 夏 | 中国 | 前 2070—前 1600 | 考古测年 | Li Liu & Xingcan Chen, The Archaeology of China, Cambridge University Press, 2012 |
| 赫梯 | 亚洲 | 前 1650—前 1180 | 信史纪年 | Trevor Bryce, The Kingdom of the Hittites, new ed., Oxford University Press, 2005 |
| 迈锡尼 | 欧洲 | 前 1600—前 1100 | 考古测年 | Oliver Dickinson, The Aegean Bronze Age, Cambridge University Press, 1994 |
| 商 | 中国 | 前 1600—前 1046 | 信史纪年 | Li Feng, Early China: A Social and Cultural History, Cambridge University Press, 2013 |
| 腓尼基 | 亚洲 | 前 1200—前 539 | 信史纪年 | María Eugenia Aubet, The Phoenicians and the West, 2nd ed., Cambridge University Press, 2001 |
| 奥尔梅克 | 美洲 | 前 1200—前 400 | 考古测年 | Michael D. Coe, Javier Urcid & Rex Koontz, Mexico: From the Olmecs to the Aztecs, 8th ed., Thames & Hudson, 2019 |
| 西周 | 中国 | 前 1046—前 771 | 信史纪年 | Li Feng, Landscape and Power in Early China, 1045-771 BC, Cambridge University Press, 2006 |
| 以色列与犹大王国 | 亚洲 | 前 930—公元 70 | 信史纪年 | J. Maxwell Miller & John H. Hayes, A History of Ancient Israel and Judah (2nd ed.), Westminster John Knox Press, 2006 |
| 亚述（新亚述帝国） | 亚洲 | 前 911—前 609 | 信史纪年 | Mario Liverani, Assyria: The Imperial Mission, Eisenbrauns, 2017 |
| 迦太基 | 非洲 | 前 814—前 146 | 信史纪年 | Richard Miles, Carthage Must Be Destroyed, Penguin, 2010 |
| 斯基泰 | 欧洲 | 前 800—前 200 | 考古测年 | Barry Cunliffe, The Scythians: Nomad Warriors of the Steppe, Oxford University Press, 2019 |
| 古希腊 | 欧洲 | 前 800—公元 146 | 信史纪年 | John V. A. Fine, Jr., The Ancient Greeks: A Critical History, Harvard University Press (Belknap), 1983 |
| 东周（春秋战国） | 中国 | 前 770—前 256 | 信史纪年 | Cho-yun Hsu, Ancient China in Transition, 722-222 B.C., Stanford University Press, 1965 |
| 古罗马 | 欧洲 | 前 753—公元 476 | 信史纪年 | Mary Beard, SPQR: A History of Ancient Rome, Profile Books, 2015 |
| 库施（纳帕塔—麦罗埃） | 非洲 | 前 750—公元 350 | 信史纪年 | László Török, The Kingdom of Kush: Handbook of the Napatan-Meroitic Civilization, Brill, 1997 |
| 新巴比伦（迦勒底王朝） | 亚洲 | 前 626—前 539 | 信史纪年 | Paul-Alain Beaulieu, A History of Babylon, 2200 BC–AD 75, Wiley-Blackwell, 2018 |
| 波斯阿契美尼德 | 亚洲 | 前 550—前 330 | 信史纪年 | Pierre Briant, From Cyrus to Alexander: A History of the Persian Empire, Eisenbrauns, 2002 |
| 孔雀王朝 | 亚洲 | 前 322—前 185 | 信史纪年 | Romila Thapar, Asoka and the Decline of the Mauryas, 3rd ed., Oxford University Press, 2012 |
| 塞琉古王国 | 亚洲 | 前 312—前 63 | 信史纪年 | John D. Grainger, The Rise of the Seleukid Empire (323-223 BC), Pen & Sword, 2014 |
| 帕提亚（安息帝国） | 亚洲 | 前 247—公元 224 | 信史纪年 | Vesta Sarkhosh Curtis & Sarah Stewart (eds.), The Age of the Parthians (The Idea of Iran, Vol. II), I.B. Tauris, 2007 |
| 秦 | 中国 | 前 221—前 206 | 信史纪年 | Mark Edward Lewis, The Early Chinese Empires: Qin and Han, Belknap Press of Harvard University Press, 2007 |
| 匈奴 | 亚洲 | 前 209—公元 90 | 信史纪年 | Nicola Di Cosmo, Ancient China and Its Enemies, Cambridge University Press, 2002 |
| 西汉 | 中国 | 前 202—公元 8 | 信史纪年 | Mark Edward Lewis, The Early Chinese Empires: Qin and Han, Belknap Press of Harvard University Press, 2007 |
| 东汉 | 中国 | 公元 25—220 | 信史纪年 | Mark Edward Lewis, The Early Chinese Empires: Qin and Han, Belknap Press of Harvard University Press, 2007 |
| 贵霜帝国 | 亚洲 | 公元 30—375 | 信史纪年 | John M. Rosenfield, The Dynastic Arts of the Kushans, University of California Press, 1967 |
| 阿克苏姆 | 非洲 | 公元 100—940 | 信史纪年 | David W. Phillipson, Ancient Ethiopia: Aksum, Its Antecedents and Successors, British Museum Press, 1998 |
| 三国 | 中国 | 公元 220—280 | 信史纪年 | Mark Edward Lewis, China Between Empires, Belknap Press of Harvard University Press, 2009 |
| 萨珊波斯 | 亚洲 | 公元 224—651 | 信史纪年 | Touraj Daryaee, Sasanian Persia: The Rise and Fall of an Empire, I.B. Tauris, 2009 |
| 两晋 | 中国 | 公元 265—420 | 信史纪年 | Mark Edward Lewis, China Between Empires, Belknap Press of Harvard University Press, 2009 |
| 笈多王朝 | 亚洲 | 公元 320—550 | 信史纪年 | Upinder Singh, A History of Ancient and Early Medieval India: From the Stone Age to the 12th Century, Pearson, 2008 |
| 拜占庭帝国 | 欧洲 | 公元 330—1453 | 信史纪年 | Warren Treadgold, A History of the Byzantine State and Society, Stanford University Press, 1997 |
| 南北朝 | 中国 | 公元 420—589 | 信史纪年 | Mark Edward Lewis, China Between Empires, Belknap Press of Harvard University Press, 2009 |
| 隋 | 中国 | 公元 581—618 | 信史纪年 | Denis Twitchett (ed.), The Cambridge History of China, Vol. 3, Cambridge University Press, 1979 |
| 唐 | 中国 | 公元 618—907 | 信史纪年 | Mark Edward Lewis, China's Cosmopolitan Empire: The Tang Dynasty, Belknap Press of Harvard University Press, 2009 |
| 阿拔斯哈里发 | 亚洲 | 公元 750—1258 | 信史纪年 | Hugh Kennedy, The Prophet and the Age of the Caliphates, 4th ed., Routledge, 2022 |
| 吴哥（高棉帝国） | 亚洲 | 公元 802—1431 | 信史纪年 | Charles Higham, The Civilization of Angkor, University of California Press, 2001 |
| 五代十国 | 中国 | 公元 907—979 | 信史纪年 | Denis Twitchett & Paul Jakov Smith (eds.), The Cambridge History of China, Vol. 5 Part 1, Cambridge University Press, 2009 |
| 北宋 | 中国 | 公元 960—1127 | 信史纪年 | Dieter Kuhn, The Age of Confucian Rule, Belknap Press of Harvard University Press, 2009 |
| 南宋 | 中国 | 公元 1127—1279 | 信史纪年 | Dieter Kuhn, The Age of Confucian Rule, Belknap Press of Harvard University Press, 2009 |
| 马里帝国 | 非洲 | 公元 1235—1600 | 信史纪年 | Nehemia Levtzion, Ancient Ghana and Mali, Methuen, 1973 |
| 埃塞俄比亚帝国 | 非洲 | 公元 1270—1974 | 信史纪年 | Taddesse Tamrat, Church and State in Ethiopia 1270–1527, Clarendon Press, 1972 |
| 元 | 中国 | 公元 1271—1368 | 信史纪年 | Herbert Franke & Denis Twitchett (eds.), The Cambridge History of China, Vol. 6, Cambridge University Press, 1994 |
| 奥斯曼帝国 | 亚洲 | 公元 1299—1922 | 信史纪年 | Caroline Finkel, Osman’s Dream: The History of the Ottoman Empire, Basic Books, 2006 |
| 阿兹特克 | 美洲 | 公元 1325—1521 | 信史纪年 | M. E. Smith, The Aztecs (2nd ed.), Blackwell Publishing, 2003 |
| 明（南京） | 中国 | 公元 1368—1421 | 信史纪年 | Frederick W. Mote, Imperial China 900-1800, Harvard University Press, 1999 |
| 明（北京） | 中国 | 公元 1421—1644 | 信史纪年 | Frederick W. Mote, Imperial China 900-1800, Harvard University Press, 1999 |
| 印加帝国 | 美洲 | 公元 1438—1533 | 信史纪年 | John V. Murra, The Economic Organization of the Inka State, JAI Press, 1980 |
| 莫卧儿帝国 | 亚洲 | 公元 1526—1857 | 信史纪年 | John F. Richards, The Mughal Empire, New Cambridge History of India I.5, Cambridge University Press, 1993 |
| 江户幕府 | 亚洲 | 公元 1603—1868 | 信史纪年 | John W. Hall (ed.), The Cambridge History of Japan, Vol. 4: Early Modern Japan, Cambridge University Press, 1991 |
| 清 | 中国 | 公元 1644—1912 | 信史纪年 | 《清史稿》本纪一至二十五，中华书局点校本；Willard J. Peterson (ed.), The Cambridge History of China, Vol. 9, Part 1, Cambridge University Press, 2016 |
| 俄罗斯帝国 | 欧洲 | 公元 1721—1917 | 信史纪年 | Dominic Lieven, Empire: The Russian Empire and Its Rivals, Yale University Press, 2000 |

中国段自黄帝起至清止共 21 条（含良渚共 22 条归“中国”分组），逐朝拆分并细分到都城遗址（有熊/新郑、陶寺/襄汾、二里头/偃师、殷/安阳、镐京、洛邑王城、咸阳、长安、洛阳、建康、大兴、临安、应天、紫禁城、京师）；589 年、280 年、1127 年、1421 年、1644 年等改朝换代年两条并存，为纪年双计口径。外国条目由 Hermes 供数、豆包外部核查来源后合并（Fine 误记与波斯误引已在 merge-batch 更正中修正）。

分组口径：中国 22 / 亚洲（中国以外）17 / 欧洲 7 / 非洲 6 / 美洲 3，共 55 条；时间轴范围前 3500—公元 1840。界面左侧按此五栏竖排并列（宽屏 ≥901px），每栏各自滚动、当年存在的排最前面，其余按距今年远近排；≤900px 收为底部横向条带并可整体收起。

## 背景音乐

右下角胶囊控件：播放/暂停 + 音量滑杆，默认 42%。曲目《编钟 · 洞箫 · 雨声 · 弦乐》，100 秒循环：

- 编制：曾侯乙编钟音色、洞箫、自然雨声、弦乐群与竖琴、大提琴低音铺底
- 结构：雨声与远处钟鸣起 → 洞箫长音进入 → 弦乐由远及近推起，编钟与竖琴合奏（高潮约 40–60 秒）→ 回落至雨声与一声远钟
- 动态实测（10 秒窗口 RMS）：开场 −48.6 dB → 中段 −23.1 dB → 收尾 −40.9 dB / −41.9 dB，整体峰值 −8.1 dB，无削波
- 音量：滑杆 42% 约等于安静室内 40–60 dB 听感区间；浏览器禁止自动播放，必须点击才出声
- 文件：`public/audio/civ-theme.mp3（文件名须保持 ASCII，改名会导致 404 被 SPA 回退成 HTML）`（1.17 MB，96 kbps 立体声；源 WAV 100 秒 16 MB 保留在仓库，部署时忽略）

## 光环同步钟声

某文明在时间轴上**首次进入鼎盛期**时，程序用 Web Audio 合成一声极轻的青铜钟，与该文明在地球上亮起的标记同步：

- 音色：四个非谐分音的加法合成（频率比 1 / 2.03 / 2.72 / 4.12），指数衰减 0.85–2.4 秒，模拟青铜钟的敲击感；不用采样、不加载外部音频
- 音高：每个文明按 id 哈希固定映射到 −4 至 +7 半音，同一文明每次同一个音，不同文明互相区分
- 触发：仅在状态由「存在/消失」变为「鼎盛」时响，初始载入不响；两次之间至少间隔 320ms，单次变化最多 3 声，快速拖动时间轴不会连环炸响
- 门控：**仅在背景音乐开启时**发声，关掉音乐后不单独响
- 音量：随主音量比例缩放（42% 时约为背景音的三成）
- 视觉联动：响钟同时该文明标记放大到 1.55 倍并抬高，1.6 秒后回落

## 调试参数

URL 可带 `?year=-2000`、`?select=xia` 定位年份与信息卡；另有 `?play=1`（自动播放时间轴）、`?speed=4`（初始倍速）、`?music=on`（尝试自动开音乐，可能被浏览器拦截）、`?chime=1`（把响钟次数写入 `<body data-chimes>`，供无头测试读取）。

## 已知问题

- 时间轴快速拖动时标记是瞬时切换，没有逐帧过渡动画。
- 光环（ring）在静态截图里通常拍不到，因为它的半径随时间从 0 扩散。
- 打包单文件约 2.2 MB（Three.js 占大头），未做代码分割；首屏加载约 1–2 秒。
- 移动端仅在 Chrome 500px 宽度验证过布局，真机尚未测试。

## 后续

M2：真机测试、Vercel 部署（待账号授权）。
M3：GitHub 开源 + 分支保护（骨架已完成，待建仓）。
M4：背景音乐已上线；状态对比视图、2D 降级模式待做。



