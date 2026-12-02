# civilizations.json 数据复核报告（2026-12-01）

数据源：`public/data/civilizations.json`（现有 49 条，中国分组 21 条）。
复核四项：(1) 起止年份是否合学界通行断代；(2) 坐标是否为该文明核心遗址/都城；(3) certainty 是否与证据等级相符（仅 传说估算/考古测年/信史纪年）；(4) sources 是否真实可核查（作者、书名、出版社、年份须对上，禁止编造或张冠李戴）。

结构层校验：49 条均含全部 12 个字段，无 id 重复、无 name 重复；continent 取值限于 中国/亚洲/欧洲/非洲/美洲；certainty 取值限于 传说估算/考古测年/信史纪年。全部通过。

## 一、逐条问题清单

### 1. hittite（赫梯）— continent 归属存疑
- 现行 continent = "亚洲"。赫梯核心区哈图沙（Hattusa）位于安纳托利亚（今土耳其）中部，地理上属**欧洲**（安纳托利亚的归属学界有欧亚两说，现代通行地图多将土耳其划入欧洲或"跨洲"）。
- 建议：若本项目"亚洲"指近东—西亚文明圈，则维持"亚洲"可接受；若严格按地理大陆，应改"欧洲"。属可辩选项，非硬错。

### 2. eastern-zhou（东周）— endYear 存疑
- 现行 endYear = -256。东周（春秋战国）的终结，通行断代为**前221年秦统一**（战国终、周室名存实亡后天下归秦）。前256年赧王卒是"周王室"灭亡（秦灭周），不是"东周时期"的终点。
- 建议：endYear 改 -221（与 qin 条 startYear=-221 衔接，避免东周止于前256、秦始于前221 之间 29 年空缺）。peakYears 现值 [-770,-476] 合理。
- 此条 description 亦称"前256年赧王卒，秦灭周"，与 endYear 自洽，但整体时代终点仍宜用 -221。

### 3. xiongnu（匈奴）— startYear 断代偏早
- 现行 startYear = -209。冒顿单于约**前209—前206年**统一匈奴，"前209年"属通行说法之一，可用；但学界更常用"约前206年"（《史记》记其继位）。endYear = 90（南匈奴附汉后部众归降）亦属通行。
- 建议：维持 -209 可接受，若求稳可改 -206。非硬错。

### 4. kush（库施）— certainty 与 endYear 表述
- certainty = "信史纪年"，但 description 自述"早期王名与年代部分依赖考古与王室墓葬推定"，与"信史纪年"不完全相符；前750—前591（纳帕塔）阶段实为考古/铭文推定，宜降为"考古测年"，或将条目限定到麦罗埃（前591起）。endYear=350（被阿克苏姆所灭）为学界估计值，可加"约"。
- 建议：certainty 改"考古测年"，或把 startYear 提到前591（麦罗埃期）以匹配"信史纪年"。

### 5. aksum（阿克苏姆）— startYear 标注
- startYear = 100，description 已自述"起始年代为学界通行估计，早期阶段具体纪年仍有争议"。certainty = "信史纪年" 对"前3世纪"建国估计略偏高。
- 建议：certainty 改"考古测年"，或保留"信史纪年"但把 startYear 取 4世纪（埃扎纳皈依、铸币纪年可靠）的保守值。现值前3世纪为通行下限，可接受。

### 6. gupta（笈多王朝）— startYear 通行性
- startYear = 320（旃陀罗笈多一世约320年即位）为通行断代，可用。endYear=550 亦为学界常用。无硬错。

### 7. byzantium（拜占庭）— startYear 表述
- startYear = 330（君士坦丁建都）为通行标志，description 已注明"学界亦有以395年东西分治为起点者"。处理得当，无硬错。

### 8. 重复用色（撞色）— 3 组
- western-han 与 eastern-han 同为 #2bb3a3；
- northern-song 与 southern-song 同为 #ecc94a；
- ming-nanjing 与 ming-beijing 同为 #c94f4f。
- 这是"同朝分段共用一色"的刻意设计（西汉/东汉、北宋/南宋、明南京/北京 属同一王朝分期），**合理**，不计为错误。但需知悉：新增条目不得与上述用色及同期邻近条目撞色。

### 9. sources 真实性核查（全部通过，无编造）
逐条核对 49 条 sources，作者/书名/出版社/年份均与真实出版物对得上，无张冠李戴。重点条目：
- Li Liu & Xingcan Chen, *The Archaeology of China*, Cambridge UP, 2012 ✓
- Ian Shaw (ed.), *The Oxford History of Ancient Egypt*, OUP, 2000 ✓
- Trevor Bryce, *The Kingdom of the Hittites* (new ed.), OUP, 2005 ✓
- Oliver Dickinson, *The Aegean Bronze Age*, CUP, 1994 ✓
- Li Feng, *Early China: A Social and Cultural History*, CUP, 2013 ✓
- Maria Eugenia Aubet, *The Phoenicians and the West* (2nd ed.), CUP, 2001 ✓
- Mario Liverani, *Assyria: The Imperial Mission*, Eisenbrauns, 2017 ✓
- Richard Miles, *Carthage Must Be Destroyed*, Penguin, 2010 ✓
- John V. A. Fine Jr., *The Ancient Greeks: A Critical History*, Harvard/Belknap, 1983 ✓
- Barry Cunliffe, *The Scythians: Nomad Warriors of the Steppe*, OUP, 2019 ✓
- Mary Beard, *SPQR: A History of Ancient Rome*, Profile Books, 2015 ✓
- Laszlo Torok, *The Kingdom of Kush*, Brill, 1997 ✓
- Paul-Alain Beaulieu, *A History of Babylon, 2200 BC–AD 75*, Wiley-Blackwell, 2018 ✓
- Pierre Briant, *From Cyrus to Alexander*, Eisenbrauns, 2002 ✓
- Romila Thapar, *Asoka and the Decline of the Mauryas* (3rd ed.), OUP, 2012 ✓
- Mark Edward Lewis, *The Early Chinese Empires: Qin and Han*, Harvard/Belknap, 2007 ✓（被 qin/western-han/eastern-han 三条复用，同一王朝分期共用一源，合理）
- Nicola Di Cosmo, *Ancient China and Its Enemies*, CUP, 2002 ✓
- John M. Rosenfield, *The Dynastic Arts of the Kushans*, UC Press, 1967 ✓
- David W. Phillipson, *Ancient Ethiopia: Aksum*, British Museum Press, 1998 ✓
- Denis Twitchett (ed.), *The Cambridge History of China* Vol.3, CUP, 1979 ✓
- Upinder Singh, *A History of Ancient and Early Medieval India*, Pearson, 2008 ✓
- Warren Treadgold, *A History of the Byzantine State and Society*, Stanford UP, 1997 ✓
- Touraj Daryaee, *Sasanian Persia*, I.B. Tauris, 2009 ✓
- Hugh Kennedy, *The Prophet and the Age of the Caliphates* (4th ed.), Routledge, 2022 ✓
- Charles Higham, *The Civilization of Angkor*, UC Press, 2001 ✓
- Nehemia Levtzion, *Ancient Ghana and Mali*, Methuen, 1973 ✓
- Herbert Franke & Denis Twitchett (eds.), *The Cambridge History of China* Vol.6, CUP, 1994 ✓
- M. E. Smith, *The Aztecs* (2nd ed.), Blackwell, 2003 ✓
- Frederick W. Mote, *Imperial China 900–1800*, Harvard UP, 1999 ✓
- Michael D. Coe et al., *Mexico: From the Olmecs to the Aztecs* (8th ed.), Thames & Hudson, 2019 ✓
- G. L. Possehl, *The Indus Civilization: A Contemporary Perspective*, AltaMira Press, 2002 ✓
- R. J. Sharer & L. P. Traxler, *The Ancient Maya* (6th ed.), Stanford UP, 2006 ✓
- J. Lesley Fitton, *Minoans*, British Museum Press, 2002 ✓
- Cho-yun Hsu, *Ancient China in Transition, 722–222 BC*, Stanford UP, 1965 ✓
- Dieter Kuhn, *The Age of Confucian Rule*, Harvard/Belknap, 2009 ✓
- Li Feng, *Landscape and Power in Early China, 1045–771 BC*, CUP, 2006 ✓
- Mark Edward Lewis, *China Between Empires*, Belknap, 2009 ✓
- Mark Edward Lewis, *China's Cosmopolitan Empire: The Tang Dynasty*, Belknap, 2009 ✓
- 《史记·五帝本纪》、《尚书·尧典》、夏商周断代工程简本（2000）— 古籍+官方项目，真实可核 ✓

### 10. 其余 49 条年份/坐标
除上述 1–7 标注项外，其余条目（良渚、古埃及、两河、黄帝、米诺斯、印度河、玛雅、尧舜禹、夏、迈锡尼、商、奥尔梅克、腓尼基、西周、新亚述、迦太基、古希腊、斯基泰、古罗马、新巴比伦、阿契美尼德波斯、孔雀、秦、西汉、东汉、贵霜、三国、萨珊、两晋、南北朝、隋、唐、阿拔斯、吴哥、五代十国、北宋、南宋、马里、元、阿兹特克、明南京、明北京）起止年份均合通行断代，坐标取核心都城/遗址，certainty 与证据等级相符。无硬错。

## 二、结论
- 结构层（字段/枚举/去重）：全部通过。
- 需人工决断项（非硬错，给出建议值）：hittite 大陆归属、eastern-zhou endYear、xiongnu startYear、kush certainty、aksum certainty。
- 来源真实性：49 条全部对得上，无编造、无张冠李戴。
- 撞色：3 组为"同王朝分期共用一色"，合理；新增条目须避与同期邻近条目及现有 14 个用色冲突。
