## 🧪 待 Andy 驗收（2026-12-14，LH_BUILD 鳳梨酥，**沒 commit**）
- 熊貓人 → 專有名詞包（v10-rescue.json main→name；name 4,450／main 213,257），已重打包＋verify。
- 區塊對調：「標籤＆情境」搬到 AI 建議面板最下方（index.html ~637，原保留位置）；「保留」搬到歌詞工具列下方（index.html ~557），空狀態字改「點詞彙保留」。
  CSS：panels.css .context-section 改 border-top；.saved-pool-section 改高度跟內容、最多 42%；responsive.css 手機 sheet／鍵盤收起規則改套保留；panels.css 編輯器鍵盤規則改藏保留。
  JS：ai-generate.js lhAiRefJump（只有歌詞才開左面板）、lhAiRefPulse（情境閃框不看左面板）；tour.js 兩步互換面板（保留→lyrics、標籤情境→ai）。
  測試更新：layout（底部面板、鍵盤保留區收起、觸控掃描清單）、tags-inline、lyrics-editor → 91 過。
- 導覽文字編輯頁：~/Desktop/功能導覽文字.html（js/tour.js LH_TOURS 4 組 18 步＋按鈕字）。
- Andy 改好的 ~/Downloads/功能導覽文字.json 已寫回 js/tour.js（11 處；「運腳地圖」→「韻腳地圖」），tour.spec 6 過。LH_BUILD 太陽餅。

## ✅ 港澳用語包 v10-hk（2026-12-14，LH_BUILD 花生捲冰淇淋）
- Andy：港澳詞獨立成一包，不放中國用語、不放主詞庫。港澳用詞 4 檔 1,627 詞全進 hk（含原判專有名詞的 添好運 天星碼頭）→ judgments/v10-rescue.json 'hk'；apply_adjust.py ⑧ 認 hk；make_packs.py PACK_INFO 加 hk（cn 說明改「中國大陸的用語、譯名」）、addons 順序 pro／poem／cn／hk／name。
- 現況 240,240：main 213,258／pro 13,578／cn 5,464／hk 1,627／name 4,449／poem 1,864。前端照 index.json 自動列，不用改程式。
- README、FAQ（index.html ~371）、NOTICE-v10.txt 改「五個附加詞庫包」；tests/lexicon-packs.spec.mjs:678 加 v10-hk。測試 112 過、verify 過。

## ✅ 第二輪補審＋港澳用詞已套用（2026-12-14）
- 併入：~/Downloads/4字.txt（Duet 4 字 38,480：刪 27,393）→ judgments/v10-shanjie-duet.json；救回檢查.txt（1,249）＋刪除抽查-救回.json（12/12，33）＋Andy 抽查頁匯出的港澳用詞 2字／3字／4字／救回檢查（1,627，優先）→ judgments/v10-rescue.json（main／pro／poem／cn／name）。
- apply_adjust.py ⑧ 段加一行：救回名單裡還在詞庫的詞也照檔改分類（港澳 4 字原在 main → cn／name）。
- v1.0 **240,240**：main 213,282／pro 13,578／cn 7,053／name 4,463／poem 1,864。make_packs 重打包（主詞庫 9 片）；lexicon:verify 過。
- README 詞庫段改「共約 24 萬：主詞庫約 21 萬＋四包約 2.7 萬」；FAQ「約 24 萬詞」不變。
- 抽查頁 ~/Downloads/抽查.html 的「4 字抽查」「救回檢查抽查」兩頁沒匯出（喜不喜歡、瘦了 等仍是刪）；要救就匯出 抽查救回_*.ndjson 再併。
- 原 judgments 備份：scratchpad（session 暫存）。

## ✅ 善解補審已套用（2026-12-12，LH_BUILD 鹹酥雞，**沒 commit／push**）
- Claude Duet 逐詞判定（2 字 40,462／3 字 29,934／專有名詞 44,971，Andy 從 ~/Downloads 交回）→ tools/lexicon/judgments/v10-shanjie-duet.json；音譯規則 jev_shanjie.is_trans＋judgments/v10-trans-keep.json（69 留）。
- tools/lexicon/v10/apply_adjust.py 檔尾 ⑦ 段套用：刪 82,058（Duet 80,063＋音譯 1,995）。v1.0 264,721：main 243,256／pro 11,288／cn 4,946／name 3,384／poem 1,847。make_packs.py 重打包（v10.03a5c604af）；lex.pack verify 過。
- README、index.html FAQ「約 35 萬詞」→「約 24 萬詞」。
- 哎呀雙押：v0.96 291 → v1.0 251（共同 223，多的 28 個都是正常詞：來吧 代駕 怪咖 開趴 宅家 排插 賴打…）。
- 測試：lexicon-packs／wordlist-cache／golden／slang／word-space／rhyme-journey／prefs-tabs 112 過（word-space 黑洞吸入速度那項偶發，重跑過）；lexicon:test 265 過。
- 中間檔：~/.cache/lucky-hawaii/lexicon/v10/scores-s.ndjson、shanjie-judge.json；tools/lexicon/v10/jev_shanjie.py、jev_shanjie_judge.py、filter-s2／s3.html（備用）。~/Desktop/善解補審/ 可刪。
- 救回（12/12 Andy）：apply_adjust.py ⑧ 段＋judgments/v10-rescue.json（從 gen1.ndjson 撈注音）——在家 太大 該打 → main 243,259；deleted-all 排除救回的詞。make_packs 已重打包。LH_BUILD 蚵仔麵線。
- Andy 釐清標準：要刪的是「輸入法碎字」（我不 是裝 是要 的想 再不 的不——沒前後文就不成立的片段），不是動詞＋名詞。
- **第二輪 Duet 待交回**：~/Desktop/善解補審2/（README 含新標準；4字.ndjson 38,480＝善解獨有 4 字、扣音譯規則；救回檢查.ndjson 17,850＝Andy 當初最終匯出刪的詞，只回要救的）。回來後：4字 → 併進 v10-shanjie-duet.json（⑦ 段照用）；救回 → 加進 v10-rescue.json（⑧ 段）；重跑 apply_adjust → make_packs → verify＋詞庫測試。
- 給 Andy 的刪除抽查：~/Desktop/刪除抽查.html（Duet 判刪常用度最高 300＋隨機 200；點詞＝救回，localStorage lhRescuePick，匯出 刪除抽查-救回.json {main:[…]} → 併進 v10-rescue.json）。哈們（謝和弦迷因）已救回。

## 🔍 v0.96 vs v1.0「哎呀」雙押比對（2026-12-12，只分析沒改程式）
- 2 字雙押（ㄞ＋ㄧㄚ 寬韻）：v0.96 291 個 → v1.0 413 個；共同 223、v1.0 多 190、少 68。
- 多出的 190 個**全部** src=s（只出自善解）：音譯人名（萊娜 黛塔 賽拉 凱莎）＋不成詞片段（孩砸 外賈 甩牙 賣捌）。
- 主詞庫 340k 裡 src=s 有 169,308（兩字 57,766）＝冷僻感主因。待 Andy 決定怎麼收（規則篩，不用 AI 額度）。比對腳本結果：scratchpad aiya.json（暫存）。
- 根因：jev_score.py KEEP_PCT=60「前 60% 無條件保留、不送 Jev」；pct 是全詞庫統一排名，善解兩字詞分數天生偏高 → merged 裡兩字善解獨有 122,814 有 47% 落在前 60%，**v1.0 的 57,766 個兩字善解詞全都沒審過**。combo_rules 的拆解詞規則只抓姓氏稱謂／量詞／虛字等句型（多半 ≥3 字），抓不到「孩砸」這種兩字。
- 190 詞人工分類：音譯名 92（pct 9–59，中位 29）、片段 76（10–94，中位 45）、好詞 22（8–89，中位 20）→ 常用度擋不住音譯名，片段只能部分分開。提案：音譯字規則→專有名詞包；兩字善解獨有前 60% 補送 Jev（便宜，不耗 Claude 額度）。待 Andy 決定。

## ✅ 1.0 已 commit（2026-12-12，5c12b56，LH_BUILD 大腸包小腸）— 待 Andy 在 Terminal push
- 版本 0.99.1 → 1.0（js/safety.js LH_APP_VERSION、index.html ?v=1.0、拿掉 beta）。
- i 頁（index.html about-intro）加「如果好韻器有幫上忙，歡迎贊助支持我繼續開發～」→ donate.html。
- FAQ「詞庫從哪裡來？」改成白話三段＋「完整來源與授權」連到目前詞庫包 NOTICE.txt（js/search-ui.js renderAboutPackNotice 改成只設連結；css/responsive.css ~362）。
- README 拿掉「未經同意請勿轉傳」。全套 1,313 過；5 項樣式守門測試加入 Andy 指定的 wsDonate 動畫／transition 後過。
- 沒進 commit：App icon/、CLAUDE.md、PRODUCT.md、tools/lexicon/v10/（詞庫腳本，之後再決定要不要進 git）。
- 贊助網址只在 donate.html 改（Andy 之後給捐款頁網址）；應援科技待商家帳戶。

## 🔜 v1.0 詞庫收尾交接（2026-12-10 ⑥ 進行中）
**現況**：詞庫已定稿，352,065 詞，在 `~/.cache/lucky-hawaii/lexicon/v10/v1.0.ndjson`（欄位 w,z,u,pct,src,p,dest；dest＝main 347,727／pro 1,916／cn 1,678／name 442／poem 302）。來源＝gen1.ndjson（369,918）扣 Andy 最終匯出 `tools/lexicon/judgments/v10-final-export.json` 的 17,853 詞（程式 `tools/lexicon/v10/apply_final.py`，可重跑）。**網站還沒接，沒 commit／push。**
完整快照（含全部中間檔與當輪腳本）：`~/.cache/lucky-hawaii/lexicon/v10-v1.0-20261209/`（308 MB，scripts/ 內 trim.py、build3.py、r2rules.py、prune.py 是第二、三輪救回與建議刪的規則，留作紀錄）。

**進度（2026-12-09 Opus）**：①②③ 完成——定稿與紀錄在 `tools/lexicon/v10/final/`（已 gitignore）：v1.0.ndjson、v1.0-stats.json、low40-jev-scores.ndjson（20,329 筆）、v1.0-deleted-all.txt（227,796＝gen1＋最終）；清理清單 Andy 同意全刪、已刪。Andy 決定：照 1→6 順序；上網站後預設 v1.0、四個包預設關、**v0.96 從選單拿掉**（只留紀錄）。
④ 進行中：樂詞網 140 份 CSV 已下載到 `~/.cache/lucky-hawaii/lexicon/naer/`；`tools/lexicon/v10/naer.py` 產生 naer/index.json（95 學科、957,952 學名，詞→學科清單）＋cn-pairs.json（大陸譯名 63,024 組）。報告 naer_report.py → naer/report.json。Andy 決定：主→專業、專業→主 不用；中國用語只留常用度前 10% 在主詞庫，其餘 Claude 逐個審（大多是台灣也用的詞，只移真大陸用語）。
⑤' 異體字（Andy 要求）：variant_scan.py → final/variant-cands.json 1,618（繁簡共用字對＋罕用同音字）；審核 judgments/v10-variant-review.json（罕用字對 93 組白名單、常用字對保留 73 詞如 每週二 點菸 祕境 升華）。
**套用 apply_adjust.py**：final/v1.0-andy.ndjson（Andy 原定稿 352,065）→ final/v1.0.ndjson **350,713**（刪 1,352＝異體 1,340＋樂詞網 34、移中國用語 300，judgments/v10-naer-cn.json）；deleted-all 重建（含本步）。dest：main 346,128／cn 1,941／pro 1,905／name 437／poem 302。可重跑。
⑤ 維基譯名：wiki_cn.py（只用國名／地名／人名／學科 CGroup＋ZhConversion＋zh-tw 表，不用影視動漫分組）→ final/wiki-cn-cands.json；judgments/v10-wiki-cn.json：cn（候選扣 keep 124）＋force_cn（前 10% 裡 Andy 審過要移的 118，含悉尼；Andy 指定留主詞庫的 30 個如 信息 數據 視頻 塑料 澳大利亞）。apply_adjust.py 已含。現況 350,713：main 344,912／cn 3,157／pro 1,905／name 437／poem 302。
⑤ 熱門名詞：wiki-top/（zh 維基 2023-01～2026-11 每月前 1000 條）→ wiki_top.py → final/wiki-top-cands.json 4,997（多為陸韓劇、演員、時事）。Claude 兩輪人工挑「台灣人熟悉」的好萊塢／日韓港台演員、歌手、作品、運動員、名人 → judgments/v10-wiki-top.json **1,202 個**（熱門 684＋日本 518）（注音用詞庫拼＋人工校：朴→ㄆㄧㄠˊ、沈→ㄕㄣˇ、馴→ㄒㄩㄣˊ…；片名改台灣譯名：霍爾的移動城堡、星際效應、追殺比爾、怪醫豪斯、新好男孩、破產姊妹、千黛亞、小羅納度）。日本名人：tools/lexicon/v10/wiki_jp.rq（Wikidata SPARQL，日本籍＋有中文維基，依語言版本數排序；改走 SPARQL 避開維基 API 限流）11,307 人→扣已有 4,323→Claude 挑 518（漫畫家、演員、歌手、導演、作家、武將、首相、運動員；注音校：麿ㄇㄛˊ、堀ㄎㄨ、柏ㄅㄛˊ、糸ㄙ…），apply_adjust.py ④ 加進 name 包（src wiki，u/pct/p 為 null，⑥ 轉包時要補 p）。
⑥ 上網站（12/10，LH_BUILD 碗粿→肉圓，**沒 commit／push**）：
- 授權：只出自 v0.96（chewing／mcbopomofo／vanguard-tw／善解都沒收）的 4,558 詞疑似教育部 CC BY-ND → apply_adjust.py ⑤ 移出；Andy 交 Claude 審，留 653 個台灣通俗詞／俗諺／國名（judgments/v10-bynd-keep.json，to_main：榛子 拷貝紙 哪根蔥），移出 3,905 存 final/v1.0-bynd.ndjson＋rescue-data.js。另 117 個是 臺佈舖脣祕污 寫法、主詞庫已有通行寫法 → 不留。
- 12/10 早先 348,010：main 341,280／cn 3,093／pro 1,859／name 1,633／poem 145。make_packs.py → data/packs/v10（15 片）＋v10-pro/poem/cn/name；index.json default v10、addons（parent v10）。
- 前端：js/wordlist.js 附加包（lh:lexAddons、lhSetLexAddon ~243 行、組 buf ~347 行）；js/search-ui.js renderLexAddons ~173 行；index.html #lexAddonSection；js/safety.js 白名單。
- NOTICE-v10.txt 補寫已移出教育部獨有詞；data/packs/v096/NOTICE.txt 補回 BY-ND 標示（0.98.46 精簡時被刪）。lex/pack.py verify 接受 v10 系列（不在 packs.json）→ 驗證通過。
- 測試：helpers.mjs 加 stubLegacyManifest／bootPage legacyLexicon（測 v096 舊快取路徑）；lexicon-packs、wordlist-cache 改 v10 預設＋新增附加包開關測試 → 31 過；lexicon:test 265 過；全套 1,345：先 8 項舊預設失敗（寫死 v096 網址／預設），已改 error-visibility、line-analysis-ui、rhyme-map-ui（閘門 regex 含 packs/v10）、slang（預設 v10）、word-space 篩選測試範例字 心→愛（新詞庫「心」第 1 級只剩一個星系）→ 這 5 支 157 全過。
- Andy 潤過留詞名單（v10-bynd-keep.json：keep 609＋add 10 句完整俗語）。
- ⑥ 去重（Andy 12/10「同一個詞只留最主流的版本」）：judgments/v10-dedupe.json＋apply_adjust.py 檔尾 ⑥ 段。半句俗語 132 句補成完整句、刪不能單獨用的半句 190；症／病 55 組留台灣說法（刪 62）；國名現代全稱刪 51（短名都在主詞庫，歷史國名留）；成語對調 1,022 組刪彆扭的 688（Claude 逐組審，兩種都通的留）；台／臺一律留台；異體字留常用度高的；大寫數字純數字寫法刪。
- 現況 **346,779**：main 340,073／cn 3,086／poem 140／pro 1,859／name 1,621。LH_BUILD 肉圓。verify 過；golden／lexicon-packs／slang／word-space／rhyme-journey 96 過。
- README.md 重寫（12/10）＋「贊助」節（12/12 Ko-fi · Portaly）。
- **白洞 DONATE（12/12，LH_BUILD 刈包）**：虛無底部一行飄動灰字「贊助我~ 贊助我>_< 拜託贊助我~」（js/word-space.js ~506 .ws-donate、css/panels.css ~3320 wsDonate 11 秒飄動），新分頁開 **donate.html**（新檔，白洞＋Ko-fi／Portaly 兩張卡；**贊助網址只在這頁改**，Andy 之後會換成真正的捐款頁網址）。README「贊助」節連到線上 donate.html。應援科技是個人帳戶先不放。測試 word-space.spec.mjs 檔尾兩項，28 過。仍沒 commit／push（網站還是 0.99.1／v0.96）。
- 待：「說法不同」（帕金森病／症這類）只處理了症／病；其他同義異名要普查得靠 Jev。

**Andy 交代的 6 項（依序）**
1. **定稿詞庫搬進專案**：把 v1.0.ndjson 放進 Lucky Hawaii 資料夾（建議 `data/packs/v10/` 或 `tools/lexicon/v10/final/`，先問 Andy 放哪、是否進 git；41 MB 較大）。
2. **留存兩份紀錄**：①「原本常用度後 40%、且最後留在 v1.0 裡」那批詞的 Jev 評分（scores.ndjson 共 219,831 筆，用 v1.0.ndjson 的 w 過濾）；②最終版 `v1.0-deleted.txt`。⚠️ 目前 v1.0-deleted.txt 只有最後一步刪的 17,853；**完整被刪清單＝gen1-deleted.txt（209,943，第一代）＋這 17,853＝227,796，要合併成一份**再存。
3. **清潔專案目錄**：刪除過程產生的暫時測試檔與階段性詞彙分類。專案內未追蹤項目：`tools/lexicon/reports/v096-low/`（4.8 MB，階段分類結果）、`reports/jev-calib/`、`reports/jev-calib-ex/`、`judgments/jev-calibration.tsv`、`jev_calib.py`、`.planning/HANDOFF-詞庫分類.md`；`tools/lexicon/v10/` 整個還沒進 git（程式要留：make_review_data.py、apply_final.py、combo_*.py、saying_score.py、jev_score.py、merge.py、tag.py、shanjie_parse.py、wiki_fetch.py；`review-data.js`／`filter-data.js` 是產物已 gitignore；`sonnet/` 內 STANDARD.md、keep/prune/rescue2/rescue3.txt 是決策紀錄，建議留、delete-list.txt 可刪）。**刪前逐項先給 Andy 看清單**（大改動前暫存規則）。
4. **樂詞網專業名詞向量分類庫**：國家教育研究院樂詞網學術名詞（data.gov.tw、CSV、依學科、政府資料開放授權、含兩岸對照），建向量分類庫（用來判斷詞屬哪個專業領域／判專業包）。尚未下載，Andy 已同意下載比對。
5. **維基百科比對名詞翻譯＋import 熱門名詞**：用中文維基（CGroup 906 模組＋ZhConversion.php＋Conversiontable/zh-tw 已在 `~/.cache/lucky-hawaii/lexicon/wiki-conv/`）校正大陸／港澳譯名（悉尼、貝克漢姆這類現有對照表缺的）；再以維基瀏覽量找熱門名詞（人名、地名、作品）補進專有名詞包。授權 CC BY-SA 已同意。
6. **建詞庫放進網站＋授權補完**：轉成 `data/packs/v10/`（每片 24,000 行 `{"w","z","p"}`、meta.json、NOTICE.txt、授權全文，格式照 tools/lexicon/README.md 與現有 chewing 包）；更新 data/packs/index.json（packs.json 登錄）；NOTICE 要寫善解（唯音辭典 vchewing-dict-2，CC BY-SA 4.0）、維基（CC BY-SA）、v0.96 來源、樂詞網（政府資料開放授權）、OpenCC。v1.0 整體授權＝CC BY-SA。接上前先確認 p（次數）欄怎麼來（v096 有次數，善解新詞只有 u 分數）與主詞庫預設切換、pro／cn／poem／name 各包的開關。

**Andy 的取捨標準（之後所有詞庫判斷沿用）**
押韻看句尾：後面一定要接詞才完整的虛字片段刪（先不、不僅僅、就為）；能收尾的名詞、「…了／的／過」只留真像詞的（兩字詞幾乎全刪）。地名機構只留外地人都聽過的（影城／醫院／步道／園區／博物館大幅砍）。「行政院XX委員會」刪（行政院可單獨拆開），「客家委員會／中央選舉委員會」留。新xx 一般詞留、專名（新竹／新莊／新北、公司、單位）按知名度砍。疊字詞（好好笑、一堆堆）砍。髒話只留 媽的、他媽的（靠北、靠腰本來就在詞庫）。很紅的動漫、台詞、國名、地標、名人救回。保留區仍有約 181 個疊字詞（太太、小寶寶、熱騰騰）Andy 未表態。

## ⚠️ 下次開工先提醒 Andy
- **0.99 → 1.0 藍圖（2026-12-06 Andy）**：① 白洞 DONATE ✅ ② 詞庫 v1.0 ✅（本地）→ 待升 1.0 跑全套＋push。
- 行動裝置「重點跟隨」：點一下顯示韻腳也會叫出鍵盤，兩者衝突，還沒想到兩全辦法（只記不修）。

## 詞庫 1.0 準備（2026-12-06，沒動網站程式）
- 善解（BopoMola／shanjie）唯音辭典 vchewing-dict-2：CC BY-SA 4.0；txtMap 解析 54 萬繁體詞（含注音、log10 分數）；跟 v096 重疊 19.6 萬、新詞 34.6 萬（迷因好用，但混了美妝品名、程式術語、人名、異體字 靑衆，要過 R1–R3 規則＋人工）。解析腳本草稿在 session scratchpad（sj_parse.py），還沒進 tools/lexicon。
- **待 Andy 決定**：授權（SA 要求衍生詞庫也 CC BY-SA）；當獨立詞庫包，還是用它的分數幫 v096 重排＋補詞。
- v096 常用度：23.4 萬詞裡 8.6 萬 p=0（37%），後 30% 全是 0 分、無法再排。清單 tools/lexicon/reports/v096-low/：A 到處都沒有 22,800（多為文言、俗諺）、B 只有其他輸入法詞庫有 3,671、C 善解有 59,487（附善解分數，低到高）。等 Andy 看完 A 決定刪不刪。
- **Jev 判斷詞庫（2026-12-09，校準跑完）**：Andy 9 類＋prompt 定稿（閱讀詞、冷僻詞說明已照 Andy 改）。校準詞表 tools/lexicon/judgments/jev-calibration.tsv（Andy 63＋v096 分五段抽 137，Claude 標，含「無類」21 個人名／詞組片段）；腳本 tools/lexicon/jev_calib.py（金鑰 ~/.config/typesafe/key，每詞 3 題、25 詞／請求）；結果 tools/lexicon/reports/jev-calib/REPORT.md、raw.json。結論：分類只對 56%（Andy 例 65%），古字詞（看不到 Ext-A 字）、同義錯序（當垃圾桶）、中國用語 4/12 最差；但「看得懂」分數分好詞／難詞 AUC 0.94、聽得懂 0.87。用量 109K 輸入 tokens／200 詞（約 550／詞）。建議：Jev 只問看懂、聽懂（＋專業／古詩詞），古字用 Unicode 規則、同義錯序用「同字換序在詞庫裡且更常用」規則、中國用語另找辭典來源。待 Andy：看 console 這次花多少錢、同不同意分工、無類（人名、詞組片段）怎麼處理。
- **第十類 專有名詞（2026-12-09）**：jev_calib.py 加 c10（人名、地名、動植物物種名，台灣譯名；大陸譯名歸中國用語）；校準表改 7 個名詞為 10、加 4 組兩岸譯名對照（共 208）。重跑：整體 61%（Andy 71%），專有名詞 11/11，但大陸譯名（悉尼、新西蘭、老撾、貝克漢姆）全被判成專有名詞＋看懂 0.84–0.95 → 譯名分不出，要靠對照表。現有 OpenCC TWPhrases 只 825 行（有新西蘭、老撾，沒悉尼、貝克漢姆）；候選更大來源：中文維基地區詞轉換表（CC BY-SA）。
- **Jev 費用與穩定度（2026-12-09）**：價格 $0.042／百萬輸入 token、輸出免費（第三方整理，官方無價目頁）；兩輪校準約 24 萬 token ≈ 1 美分。同題重問 3 次只差 ±0.03，重複問不會變準，要變準只能改 prompt。估算：不重複約 58 萬詞（v096 23.4 萬＋善解新詞 34.6 萬）× 550 token ≈ 3.2 億 ≈ 13.5 美元，超過餘額 5 美元，要先瘦身 prompt／規則先篩。Andy 流程構想：Jev 全篩 → 達刪除標準的交 Claude 抓誤刪。
- **授權決定（2026-12-09 Andy）**：不在意 CC BY-SA，善解＋維基地區詞轉換表都用（v1.0 詞庫將是 CC BY-SA）。
- **舉例測試**：jev_calib.py --examples（Andy 例子附在各類說明，只算 Claude 標的 145 題，結果 reports/jev-calib-ex/）：分類 53%（無例子 55%），看懂／聽懂 AUC 0.886／0.87（無例子 0.882／0.864），token +53%。結論：舉例沒幫助，prompt 不加例子。
- **v1.0 詞庫流程（2026-12-09 進行中）**：程式在 tools/lexicon/v10/，資料在 ~/.cache/lucky-hawaii/lexicon/v10/。
  ① shanjie_parse.py：善解 txtMap → 542,210 繁體詞（shanjie.ndjson）。wiki_fetch.py：維基 CGroup 906 模組（wiki-conv/cgroup.json）＋ZhConversion.php＋Conversiontable/zh-tw。
  ② merge.py：合併 579,861 詞（merged.ndjson）；重複用善解分數，善解 ≤ -8.0（地板）且 v096 有次數才用 v096（分位數換算成善解刻度）。前 60% 無條件保留，後 40% 231,945 詞。
  ③ tag.py：規則標記（tagged.ndjson）：simp、rare（古字／異體）、cn（中國用語／大陸譯名，對照 6,902 組）、hk（港澳譯名）、swap（同字換序且主流常用 10 倍）、homo（同音差一字，只當提示，誤判多）。後 40%：rare 7,618、swap 3,836、cn 374、hk 216、simp 72。注意：前 60% 也有 cn 4,934、hk 1,378（善解帶進來的大陸詞，如 悉尼、視頻），Andy 12/09 決定：照樣無條件保留在主詞庫。
  ④ jev_score.py：瘦身 6 類（一般、專業、極專業、古詩詞、中國用語、專有名詞）＋聽懂＋看懂，40 詞／請求；校準 77%、321 token／詞、看懂 AUC 0.898。正式跑 219,831 詞估 2.97 美元（上限 4.5），已跑完（2026-12-09，70.3M token ≈ 2.95 美元，20 分鐘），scores.ndjson 219,831 筆，filter-data.js 已重建。
  ⑤ 滑桿工具：tools/lexicon/v10/filter.html（雙擊開，讀同資料夾 filter-data.js，由 make_filter_data.py 產生，已加 .gitignore）。總分＝(看懂×w＋聽懂×w＋Σ類別機率×類別分×w)/Σw，低於刪除線刪；保留的照最可能類別分去主詞庫／各開關包；規則標到的照「規則」下拉。設定存 localStorage，「匯出」下載 lexicon-v10-filter.json 給 Claude 查。預設值是 Claude 猜的。去向篩選鈕（主詞庫／專業包／古詩詞包／中國用語包／專有名詞包，標「保留 / 全部」）：列出該去向全部候選詞，規則判定的在最上，其餘照總分高到低，中間一條紅色刪除線，以下＝會被刪；「↓ 刪除線」跳過去；列表只畫可見列（主詞庫 16 萬列約 0.5 秒）。成語規則（Andy 12/09）：Jev 判古詩詞但 ≤4 字且無標點 → 類別顯示「成語」、去主詞庫（idiom[]）；古詩詞包候選 6,187→480。手動調整：每列 hover 出「保留／刪除」鈕（第一欄），改過的列左邊黃條＋「復原」；存 S.ovr（localStorage，重設不清、匯出含在 settings）；「手動 N」分頁列出全部。
  ⑥ 善解連打片段（你的、都不、我覺得…）：都在 0.96 裡但次數 0、善解分數排前 0.1% → 被「前 60% 無條件保留」保護。抓法提案：虛字規則（字尾 的了著過嗎呢吧…、字首 就都也才很會不沒在被我你他這那是有…，剩下部分也是詞）＋ 0.96 次數 0／沒收 → 候選 8,500（前 60% 佔 6,318），抽樣前段多為片段，誤抓如 不信任投票、都主教、被選舉人；漏 真的是、應該是（字尾「是」）。擬再用 Jev 問「是不是完整的詞」過濾（約 0.05 美元），進滑桿工具當規則「片段」。待 Andy 同意（要破例前 60%）。
  ⑦ 各包兩條線（12/09）：主詞庫只有刪除線（S.thr）；專業／古詩詞／中國用語／專有名詞包各有刪除線＋主詞庫線（S.pk，預設 55／85、55／90、55／100、55／80），高於主詞庫線改進主詞庫；包的列表有綠色主詞庫線＋紅色刪除線。去向鈕數字改「留在此 / 全部」。注意 Andy 舊設定裡專有名詞去向＝主詞庫，要改專有名詞包才有作用。
  ⑧ 第一代保存：~/.cache/lucky-hawaii/lexicon/v10-gen1-20261209/（合併詞表、規則標記、Jev 分數全份）。Andy：等他匯出後才做片段＋姓氏稱謂規則（第 1、2 步先篩，再丟 Jev）；姓氏＋稱謂（王婆婆、王班長、王司機）要一起抓，也破例前 60%。
  ⑨ 專業詞來源調查：唯音／善解沒有分領域詞庫包；可用國家教育研究院樂詞網學術名詞（data.gov.tw，依學科分、CSV、政府資料開放授權，含兩岸對照名詞）做專業詞分類＋兩岸對照；搜狗細胞詞庫有分類但是簡體／大陸用語。名詞知名度可考慮維基瀏覽量。
  ⑩ Andy 匯出（12/09）：~/Downloads/lexicon-v10-filter.json。權重 看懂70 聽懂100 類別50；刪除線 70；專業→主詞庫、極專業→專業包、專有名詞→專有名詞包；各包線 專業40/100、古詩詞50/80、中國60/100、專名70/76；手動 27 個。結果：後 40% 刪 209,943（約 9 成）、專業包 1,974、古詩詞 310、中國 1,789、專名 579。
  ⑪ 組合詞 Jev 問法測試（48 詞小題庫，scratchpad combo.py）：C「固定詞彙（字典會收錄）／臨時組合（一部分可換掉：換姓氏、顏色、地名、代名詞、加減虛字）」AUC 1.00、準 96%；A「完整單詞／組合詞彙」0.92 但 0.5 切只 60%（火車站、洗衣機也判組合）；B「不是基本詞彙而是組合」0.78。採用 C。規則 1、2 加：6 字以上一律送 Jev。
  ⑫ 第二代（12/09）：apply_export.py → gen1.ndjson（保留 369,918：主 365,266、專業 1,974、中國 1,789、專名 579、古詩詞 310；刪 209,943 → gen1-deleted.txt；匯出存 filter-export-gen1.json）。
     combo_rules.py → combo-cands.ndjson 27,096（長詞≥6、虛字、形容詞、程度副詞、地名、量詞、姓氏稱謂；前 60% 也查）。combo_score.py（Jev 兩題：固定／臨時組合 choice＋是不是名稱 noul，0.18 美元）→ combo-scores.ndjson。saying_score.py（俗語名句 noul，max≥0.3 的都問，0.03 美元）→ saying-scores.ndjson。
     保護：俗語 >0.5、0.96 次數 ≥50。Claude 抽查兩輪：加保護前誤判約 6%（俗語、固定詞、名作），加保護後約 2%（被字句、小精靈、四次元、小鬍子、好一會兒、一條通）。灰色：你好嗎、不會吧、到最後、小巷子 交 Andy。
     瀏覽頁 tools/lexicon/v10/review.html（make_review_data.py → review-data.js，已 gitignore）：已改純保留／刪除（無滑桿與刪除線，門檻固定 combo70/name70/俗語40/次數0），分頁 保留／刪除／Sonnet 救回／Sonnet 建議刪（sonnet/prune.txt，13,309 詞）／手動，預設刪 20,577、留 6,519，匯出 lexicon-v10-combo.json（settings 只剩 ovr）。Jev 餘額約 1.84 美元。
     二輪救回（12/09）：依 Andy 匯出 (20,464 刪) 放寬標準救回，再依兩輪回饋收斂 → sonnet/rescue2.txt（詞\t原因）→ make_review_data.py r[9] → review.html「二輪救回」分頁，預設保留（優先於建議刪；Andy 手動刪的詞不救）。已收斂：地名機構只留外地人都聽過的（影城 0、醫院 7、步道 6、園區 6、博物館 5、捷運站約 25）；的／了／過 兩字詞幾乎全砍；太X、很更最＋單字全砍；髒話只留 媽的、他媽的（靠北、靠腰 本來就在詞庫保留中）。新xx 556。
     三輪救回（12/09）：依 Andy 匯出 (1)（刪 17,312、手動留 33＝名人/組織/國名/動漫）→ sonnet/rescue3.txt 311 詞（委員會10、國名7、國際組織14、媒體公司19、國立大學42、假面騎士＋超人力霸王37、人工挑選182）→ make_review_data.py r[10] → review.html「三輪救回」分頁。二輪再修：新xx 專名砍 251（新竹/新莊/新北、公司、單位、人物）→ 剩 268；疊字詞砍 13；行政院XX 維持刪（本來就全在刪除）。待觀察：保留區仍有疊字詞約 181（太太、小寶寶、熱騰騰…）Andy 未表態。
     **v1.0 定稿（12/09 Andy 最終匯出）**：tools/lexicon/judgments/v10-final-export.json（刪 17,853）→ tools/lexicon/v10/apply_final.py → ~/.cache/lucky-hawaii/lexicon/v10/v1.0.ndjson 352,065 詞（主 347,727、專業 1,916、中國用語 1,678、專有名詞 442、古詩詞 302；欄位 w,z,u,pct,src,p,dest）＋v1.0-deleted.txt、v1.0-stats.json。快照 ~/.cache/lucky-hawaii/lexicon/v10-v1.0-20261209/。**還沒進網站**：data/packs/ 與 NOTICE（CC BY-SA）、分片格式（w,z,p）尚未產生。
     待做：v1.0 轉成網站詞庫包（data/packs/v10，每片 24,000 行 {"w","z","p"}）＋NOTICE/授權；樂詞網（台灣，Andy 同意下載比對）；維基瀏覽量（名詞知名度、補漏詞）。
  ⑬ Sonnet 救回（12/09 準備好，待 Andy /new 交給 Sonnet）：Andy 瀏覽頁匯出存 ~/.cache/.../v10/combo-export-andy1.json（組合 0.70、名稱 0.70、俗語 0.40、次數 0；手動保留 46＝當代迷因／政治語錄／鄉民用語，刪 3）。次數保護改成「次數 ≥1 且 ≥ 滑桿」才算（原本 0 會保護 0.96 有收但次數 0 的 1,603 個片段）。
     tools/lexicon/v10/sonnet/：STANDARD.md（判斷標準＋工作說明）、delete-list.txt（7,378 詞，make_sonnet_list.py 產生）。Sonnet 輸出 sonnet/keep.txt（詞\t原因）→ make_review_data.py → review.html「Sonnet 救回」分頁（結果欄 Sonnet・原因，Andy 可再改）。
  下一步：Andy 調滑桿 → 匯出 → Claude 查邊界＋抽查。舊的 reports/v096-low/結果（12/08 Claude 分的 6 份清單）可拿來對照。
- 潮流詞技能：已研究各平台，計畫待 Andy 確認（見對話）。
- 唯音：詞庫已放進 ~/Library/Containers/org.atelierInmu.inputmethod.vChewing/Data/Library/Application Support/vChewingFactoryData/；Andy 要裝 ~/Downloads/vChewing-macOS-5.1.3-signed.pkg（目前 4.8.1）。

## 0.99.1（2026-12-06，代號 大腸包小腸）
- 說明與回饋版本號空白：開過「i」頁後，複本的 .about-ver 在 DOM 前面，querySelector 只寫到它 → js/search-ui.js lhPrefsSelectTab 改寫全部 .about-ver。prefs-tabs 測試補（拿掉修正會失敗）。
- 偏好設定分頁內容整塊的粉紅焦點框拿掉：css/base.css `.prefs-panel:focus-visible { outline: none; }`（分頁鈕、控制項的焦點框還在）。

## 0.99（2026-12-06，代號 碗粿）——7 項修正，全套測試後 push
- 宇宙保留詞連線：js/word-space.js `_lhSpKeptChords` 落單的保留詞連到最近一顆（`lone`）；進宇宙 2 顆保留詞就算（`pins.length > 1`）。
- 宇宙控制鈕：只有一個宇宙、保留／更新／取消沒出現時 → 一排 [◀][骰子][AI][▶]（css/panels.css `:has(.ws-cn-mid[hidden])` 那行）。
- 骰子／AI 數量：`_lhSpConN` = min(AI 一次建議幾個, 總詞數/4，至少 2)。
- FAQ：只在說明與回饋分頁（toggleAbout 拿掉 `.about-faq`）；自我介紹＋署名包成 `.about-intro`，說明與回饋藏起來、只在「i」顯示。FAQ 答案跟 `.about-notice` 同一款框（css/responsive.css）。
- 萬用字元：js/search.js `searchGrouped`（子音／子音介音／萬用字元共用），ㄌㄧ*、li*、*ㄢ 整個音節比對。
- 聲韻顯示：解析只看輸入（`queryIsBopomofo` 不再看 inputMode）；按鈕只管顯示，title 改「切換聲韻顯示」；「找到 N 個字」前的韻母跟著拼音（js/results.js `_lhRhymeTags`）。golden 9 檔更新（拼音標題列、im-* 兩案例）、新增 wild-zy-li／wild-py-bi。
- iPad（>900、非 dock）：面板收起時交界線貼查詢區外側，拖了吃掉收起那邊留的位置（js/panels.js `_lhPaneRoomCap`／`_lhPaneRoomSet`，存 lh:panelW 的 rl／rr，最少留 1rem）；CSS panels.css「面板收起時，交界線貼在查詢區外側」。門檻：≤900 底部 sheet；>900 三直排；dock（自由排版）＝≥1400＋滑鼠。
- 新測試：render.spec（萬用字元、聲韻顯示）、prefs-tabs（FAQ）、dock.spec（iPad 拖寬）、word-space.spec（1/4、保留詞連線、一排）。
- push：Claude 這邊讀不到鑰匙圈（-25308），Andy 要在自己的 Terminal 推。

## 0.98.49（2026-12-05，代號 肉粽）——SEO＋FAQ，已 push
- index.html head：title／description／og 換成「押韻產生器、中文押韻字典…」；twitter:card 下方加 WebApplication ld+json。
- FAQ：偏好設定「說明與回饋」分頁（index.html `.about-faq`，自我介紹下面）6 題 `<details>` 預設收起；最後一題「詞庫從哪裡來？」包住原本的 `.about-pack` 授權文字。「i」頁複本整題拿掉（js/search-ui.js toggleAbout `.faq-pack`）。樣式 css/responsive.css `.about-faq`／`.faq-item`（觸控 summary 行高 44）。
- 定位：Q「AI 會幫我寫整首歌詞嗎？」→ 不會（Andy 堅持不走 AI 生成整首）。
- 測試：prefs-tabs、lexicon-packs、style 39 項全過。**待 Andy 看**排版。
- PageSpeed（本機 Lighthouse）：手機效能 55（模擬值，實測 FCP 1.1s，主因 Google Fonts ~1.7MB）、電腦 83、SEO 100。Andy 決定字型不動、小問題（h3 跳級、小字、aria-label）先不修。

## 0.98.48（2026-11-28，代號 筒仔米糕）——已 push（連同肉圓、紅龜粿、側邊條顏色一起）
- 宇宙篩選鈕（字首／字尾／字數、聲調鈕）按下 → 剩下的星系往中心靠攏（距離 ×0.6，重疊推開；js/word-space.js `LH_SP_PACK`／`_lhSpPack`），鏡頭縮放＋平移框住全部；取消＝回原位、鏡頭不動。星系都還在就只做 overview。
  - 放大不再卡 100%：照框住的大小放，上限只剩「最小的字 21px」（_lhSpPack 的 `const z = …`）。
  - 等級：0 直接到位；1、2 級 0.6 秒；3～5 級 0.9 秒。動畫：`_lhSpFrame` 的 `_lhSp.pack` 段＋nav 段 `nv.tz`。
- 灰底鈕：按下去整串（所有平行宇宙）都沒詞就 disabled（_lhSpToneApply 尾、_lhRelApply 的 `const any`）；css/panels.css `.ws-hud-btn:disabled`。
- 聲調鈕也會跳平行宇宙：`_lhSpToneFind`（照 _lhRelFind）。跳過去／換批時篩選還開著 → `_lhSpShow` 裡 `_lhSpPack(true)` 一出現就靠攏好。
- 重新進宇宙（!reopen）篩選全部重置：`_lhSpShow` 開頭。舊行為：聲調只有換查詢才清，字首／字數完全不清。
- 測試：word-space.spec 26 項全過（新增「篩選後」第 1～5 級、「篩選鈕：沒詞就灰掉…」；第 1 則改成驗證灰鈕）。
- Plain 側邊條淡黃 #d8cfa6（css/panels.css:3568）Andy 同意 → 加進 tests/style.spec 白名單（只准 panels.css）。版號 0.98.48（js/safety.js、index.html ?v=）。受影響 12 檔 277 項全過。
- **待 Andy 看**手感（靠攏倍率、秒數、灰底深淺）。

## 2026-11-27（代號 肉圓，本地未 commit）
- impeccable 已移除；刪 DESIGN.md、.impeccable/，保留 PRODUCT.md（產品說明，未 commit）。
- index.html 修兩個多餘結尾標籤：常用字按鈕後多一個 `</button>`（:98）、About「歡迎留言」後多一個 `</p>`（:162）。
- 紫藍殘留清掉：韻腳地圖讀音晶片改 var(--accent-line)／var(--accent-soft)（css/panels.css:424-425）；8 個選色器 HTML 預設值改成 Moon 色（index.html:36 起、:189 起；載入後本來就會被實際色蓋掉）。
- 新使用者一律 Moon，不看系統深淺色（js/theme.js:38 lhResolveTheme）；舊存 dark 仍→Plain。
- 過時測試更新：theme-r2.spec:45/51、style.spec:119（新預設 Moon）、visual.spec:16 results-dark 改明講 Plain；style.spec 白名單補紅龜粿的 lh-drum 動畫、遮罩 #000、無顏色紅斜線 #e05d5d。受影響 7 檔全過。
- frontend-design 審查（只看不改）：建議清單在對話裡，等 Andy 挑。

## 進行中（2026-11-26，本地，未 commit／未 push；代號 紅龜粿）
- 段落設定選單（由上到下）：顏色一排 → 類型／編號兩個滾筒 →（Custom 才有）自訂名稱 → 對齊、位置、段落。
  - 顏色：8 色＋無顏色（透明圓＋紅斜線，aria-label 無顏色）＋自訂（原生選色器做成圓、中間一支筆，筆用 createElementNS 建，不能 innerHTML）擠成一排 20px 小圓；觸控 44px 換行成兩排 5 顆（js/sections.js lhSecMenuBuild 色票段、css/panels.css「選單固定寬」那段）。
  - 選單寬固定 16.25rem（260px），自訂名稱框 width 100%，切 Custom 不再變寬。
  - 滾筒：js/sections.js `_lhWheel`／`_lhWheelCenter`／`_lhWheelsCenter`；css `.sec-wheel`（--wr／--wn，觸控 44×3 格不壓扁）。
  - 測試更新：sections-audit.spec.mjs:406、line-audit.spec.mjs（@keyframes 白名單加 lh-drum，Andy 指定）。sections／undo／layout／line-audit 全過。**待 Andy 看**。

## 最新：0.98.45.1（2026-11-25，只換 ?v=）——已 push
- 主畫面導覽：「加到主畫面」移到第 4 步（iOS 用 Safari 分享→加入主畫面；新增 Android：Chrome ⋮→加到主畫面／安裝應用程式，js/tour.js _lhTourAndroidWeb）。已經從主畫面打開的不顯示。

## 最新：0.98.45（2026-11-25）——已 push
- 保留詞星座：js/word-space.js `_lhSpKeptChords`（進宇宙時：只吸附近的點，每群最多 10 顆，群內最小生成樹）；`_lhSpPin` 新增時只連最近、未滿、夠近（100% 縮放畫面短邊 35%）的星座。
- 查詞聲調鈕：每排上面寫押的音標（押母音＝韻母，押子音／同讀音＝聲母；多詞「ㄥ/ㄚ」）。
- 觸控選字列：收進歌詞工具列（「吸附」左邊，js/rhyme-map.js _lhMapBarPlace，.rm-docked），出現時字數讓位。
- 段落編號：滾輪加「編號」標題、上下箭頭、中間底色帶（css .sec-num*）。
- iPad 打字途中被推上去：js/layout.js _lhKbUpdate 鍵盤開著＋非 sheet 時每次都 scrollTo(0,0)。**待實機確認**。
- AI 導覽「保留」改成便利貼說法；展開歌詞面板（lp-full）時側邊三角形＝收回（js/lyrics.js toggleLeftPanel）。
- 新 icon：icon.png（512，方形給 iOS 主畫面）、icon-192.png、favicon.png（圓角，分頁用）；manifest 兩個尺寸。
- 第 5 點（iPad 骰子／AI 空白）Andy 說可能誤會，再遇到再說；改動已還原。

## 最新：蚵仔麵線（2026-11-25）——12 點清單（本地，未 push）
- 1 保留詞星座有上限：js/word-space.js `_lhSpPin` 只連「最近、未滿 LH_SP_CON_MAX」的星座；一進宇宙保留詞很多＝_lhSpConBuild 分區。
- 2a 關聯詞第二面板：非破音字不寫注音（_lhSpClLabel 看 cfg.poly）。2b 查詞「顯示全部」：第二面板不建，第一面板 .ws-tones 每字一排聲調鈕（_lhSpToneBuild／_lhSpToneApply，同排或、跨排且；有輕聲詞才有「輕」）。
- 3 觸控選字列：放在選取第一個字正上方（js/rhyme-map.js _lhMapBarPlace），重點色底（css panels ~409，只觸控）。
- 4 段落編號滾輪：s.num（0＝不編號，1～10；沒有＝照順序）js/sections-core.js lhSecNames／lhSecAutoNum；選單 .sec-num-wheel（js/sections.js lhSecMenuBuild／Sync）。
- 6 多重宇宙導覽列橫跨骰子到 AI（css .ws-ptop > .ws-cnav grid-column 1/-1）。
- 7 白洞出口：一開始就用蓋滿時的大小畫（光暈照比例），從 1/C 放大回原尺寸（_lhSpVoid 出口）。
- 9 「意見」→「回饋」＋招呼語（index.html、css .feedback-hi）。10 AI 遇多詞＝各詞候選合起來（currentRhymes.groups；js/rhyme-display.js、js/ai-generate.js）。
- 11 宇宙導覽：第一步「字越大越常用」，拿掉拖詞、特效兩步。12 主導覽萬用字例「*莉蓮」。
- 13 打歌詞＋鍵盤開：收起歌曲分頁、標籤＆情境、新增段落（css/responsive.css ~681）。待 Andy iPad／iPhone 實測。
- **5（只記不修）行動裝置「重點跟隨」**：要點一下才顯示韻腳，但點一下也會叫出輸入框（鍵盤）。兩者衝突，還沒想到兩全的做法，之後再討論。
- **8 待解決**：白洞 DONATE ✅（12/12）。
- tests：相關 426 項通過；改了過時測試（回饋改名、選字列位置、查詞沒有色標）；新增段落編號單元測試。

## 最新：0.98.44.1（2026-11-24，只換 ?v= 快取編號，顯示版本仍 0.98.44）——已 push
- iPad 橫放點歌詞框：iOS 把整頁往上推，段落標題被推出畫面、下面空一截。js/layout.js `_lhKbReveal`：非 sheet 版面先 scrollTo(0,0)，再把整段 .lyrics-section（放得下的話）捲進面板可見範圍。**待 Andy iPad 實機確認**；手機（sheet）不受影響。

## 最新：0.98.44（2026-11-24）——已 push
- 底部空白：css/base.css standalone 100vh 解法 Andy 實測 iPhone、iPad 都有效。
- 說明／導覽範例改「蒸籠 發粿」（index.html、js/tour.js）。
- 導覽（search 組）加一步「加到主畫面」：只給 iPhone／iPad 用 Safari、還沒加到主畫面的人（js/tour.js _lhTourIosWeb）。
- 底部 sheet 拉到底收起：等滑下去的動畫走完（400ms）才換回上次高度（js/panels.js ~206），不再先彈回原高。
- **待討論**：行動裝置點輸入框時「出現完整的輸入框」——等 Andy 說是哪個輸入框、哪裡被切到（截圖）。

## 最新：豆花（2026-11-24）——Web App 底部空白：換解法
- 還原：js/layout.js 地瓜球那輪的「多次檢查＋視窗縮就修」（iPad 會一直跳）；回到 0.98.41 原本的失焦 140ms 修一次。
- 新增：css/base.css（~94）`@media (display-mode: standalone) { html { height: 100vh } :root { --app-h: 100vh } }`——網路上 iOS 26.2 實測有效（MiguelMedeiros/ghostly #651、zarda/home-account #493）。鍵盤打開時 layout.js 照舊寫 inline --app-h。
- **待 Andy 實機（iPhone＋iPad，主畫面 Web App）**：打字收鍵盤後底部有沒有空白、iPad 會不會跳。沒用就刪 base.css 這段。

## 最新：肉羹（2026-11-24）——iPad 宇宙排版跟上手機
- 觸控裝置（iPad）分批那排一律放下方（_lhSpNavPlace 的 ws-plow 加 LH_SP_COARSE），不再開色標就跳上跳下；iPad 底部只留 0.5rem（css ~3416）。
- 收合鈕只剩一顆：條件從「≤600px」改成「≤600px 或觸控」（css ~2968）。
- 特效鈕寬＝「?」＋「✕」（_lhSpNavPlace 量出來設）；線上沒有齒輪／快轉時放進第一列 ? 左邊。
- 色標面板在下方時跟左面板等寬。
- 底部空白修復（地瓜球那輪）iPad 也有效（同一段，只看主畫面 Web App＋觸控）。待實機確認。
- tests：163 項全過（含「重生的行星」這次也過）。

## 最新：地瓜球（2026-11-23）——手機宇宙排版（Andy 截圖 IMG_5694／5695）
- 底部空白（iOS 主畫面 Web App 收鍵盤後少算一個狀態列高）：js/layout.js 修復改成失焦後 0.14／0.4／0.8 秒各看一次，視窗縮了（resize）也看。**待 Andy 實機確認**，沒用的話下一步考慮直接用記錄過的最高高度撐版面。
- 收合鈕疊兩層：css/panels.css 手機 .ws-panel.min 的標題格子收掉（~2968）。
- 特效滑桿 → 循環按鈕（簡單→…→浮誇→簡單）：js/word-space.js 建按鈕那段（~432）、_lhSpFxSync。
- 色標分頁：色標面板在左面板下面時，分頁改橫的跨在下緣（_lhSpNavPlace，.ws-legdown）；這時左邊大三角形不讓位。
- 手機底部：有分批滑桿＋星座導覽時排成 [骰子][◀][滑桿][▶][AI]，保留／更新／取消在上一列（css ~3428）；底部只讓開 iPhone 橫條（max(0.75rem, safe-area)）。
- 宇宙還沒成形（_lhSpFormed，跟黑洞開始長同一個條件）：骰子、AI 變淡不能按（_lhSpFrame 每 0.3 秒檢查）。
- tests：word-space／style／layout／visual／audit 162 過；「重生的行星」照舊偶爾失敗（改之前 6 次失敗 3 次，舊問題）。

## 最新：0.98.43（2026-11-23）——多詞一起查、萬用字說明、黑洞上線
- js/word-space.js `lhWsQuery`（~62）：空白分開、每段都是 2–6 字的詞 → 回傳每個詞的字陣列；有一段不是詞（「安 打」）照舊走單字韻。
- `lhWsRender`（~172）：每個詞各比一次再合併（_lhWs.tOf 記每張卡押的是哪個詞，`_lhWsPhonEl` 照它上色），常用在前；標題「押「西瓜」「報紙」的詞」。
- index.html 搜尋欄下方說明加一行：* 代表任意字｜空白分開多個詞一起查。js/tour.js「雙押、多押」那步補 * 與多詞。
- BLACK_HOLE_ONLINE＝true（線上開黑洞）。版本 0.98.43（safety.js、index.html ?v=）。
- tests：word-space 查整個詞加多詞檢查；visual 基準重拍（說明多一行）。
- 沒動：右邊 AI 面板的韻腳顯示（多詞時會把字串在一起當一個長詞），要的話再說。

## 最新：鹹酥雞（2026-11-23）——白洞 envelope 浮動視窗在虛無裡看不到
- 根因：浮動視窗掛在 .ws-space 底下，虛無裡「介面全收」（css/panels.css ~3238）把它藏掉；調參面板有放行、浮動視窗沒有。
- 修：css/panels.css ~3240 放行清單加 `.ws-in-void > .ws-tune-envfl`。
- tests：新增「白洞出口 envelope：在虛無裡也看得到浮動視窗」（含蓋在虛無上面），白洞／齒輪 2 項通過。
- 「公轉比光速快」Andy 說先放著再想（沒有延伸嚴重 bug）；「重生行星」測試裡的診斷輸出先留著。

## 最新：肉圓（2026-11-23）——白洞出口改 envelope（做完）＋ 發現「公轉比光速快」
- js/word-space.js：`_lhSpEnvEditor(recount, spec)` 改成共用，spec＝LH_SP_ENV_BH／LH_SP_ENV_WH（~3755）。wh.env＝[秒, 大小％, 曲率]，預設 [0,0,0.25, 2.5,24,1, 2.82,100,0]（照舊 u1/pre/pow/t25 換算）；`_lhSpWhOk` 驗證；存取／貼上／寫成預設都支援。白洞動畫（_lhSpVoid 出口）：大小＝1＋(C−1)×env(秒)/100，最後一點＝蓋滿時間，之後白光 0.3 秒。三條 wh 滑桿刪掉、面板「白洞｜出口」放 '@whenv'。
- tests：調參齒輪測試加白洞浮動視窗檢查（過）。
- **待 Andy 決定**：「重生行星帶著公轉慣性」測試偶爾失敗——根因：外圈行星的公轉速度（家在動）比光速（bh.light 9）還快，行星被擋在光速、追不上一直在跑的家（差 300px 不落地）。綁在軌道上的行星也被 _lhSpGate 擋光速，同樣會落後。測試裡加了診斷輸出（dl 欄位），等決定後清掉。
- 「吸入速度相對黑洞」測試全部一起跑時偶爾 ratio 1.0003（掉格雜訊），待查。

## 最新：碗粿（2026-11-23）——重生的行星回家：公轉慣性＋彈簧
- 根因：①行星在原地凝聚（reW）時軌道上的目的地照公轉跑走（拉開到近 1000px），凝聚完才用光速追大半圈＝像拖車；②「越拉越緊」彈簧（bhR／rtT）沿用被吸時的計時，一出生就最緊（25 倍）＝像停車。
- js/word-space.js `_lhSpReborn`（~4170）：在目的地附近出生的行星帶著目的地的公轉速度出生、不等凝聚（reW＝0）、bhR＝1、rtT＝出生時間；clr 加 limL 歸零（星也一起）。去遠方出生的照舊先凝聚。
- frame 彈簧（~1722）：rtT 在「等恆星／原地凝聚」期間也一直更新＝越拉越緊從真的開始回家那刻算。
- 實測：出生 48px → 慣性晃到 104px → 7.3 秒落回軌道，最快 0.74 光速。
- tests：新增「重生的行星帶著公轉慣性、照彈簧回軌道」，22 項通過。

## 最新：刈包（2026-11-23）——「只改順序」的流暢度檢查（Andy：各級都查，可直接改）
- js/word-space.js
  - `_lhSpRescale`（~1515）：先收集要換的詞再排序：畫面裡（離中心近的先）→ 外圍 1/4 畫面 → 降回小倍率的最後。
  - 黑洞放大鏡 hiSpr（~2341）：看上一格排隊的放大倍率，每格 12 張額度只給前 12 名（放最大的先清楚）。
  - 第 2 級星系圖（~2470）：畫面外的星系不重畫星系圖（之前縮放補完會把全部星系圖一起重畫）。
- 查過不改：開場浮現順序（大星系先＝Andy 設計的編排）、煙霧 smBudget（失控保險）、細絲圖（已沒人用）。
- 實測手機第 2 級（CPU÷4）：靜止 136→93、拖畫布 208→160、黑洞 348→217 ms／秒，都滿 20 格。
- tests：「星塵前端照吸入速度伸」快的那段改等 2.5 秒（全部一起跑時掉格會不夠），21 項通過。

## 最新：大腸包小腸（2026-11-23）——平移上限、行星重生位置
- js/word-space.js `_lhSpApplyView`（~1294）：畫面中心最遠拖到宇宙邊界（上限＝max(半個畫面, 宇宙半徑×縮放)）；縮很小時等於舊規則（(0,0) 不出視窗）。
- `_lhSpReborn`（~4167）：行星在自己軌道位置 bh.reP（畫面 px，預設 50）內隨機出生；試 12 個點都在引力範圍內才用遠方那個點。刪掉 bh.reIn／reOut（預設和滑桿；Andy 的 sp-tune-defaults.js 裡還留著兩個沒用的欄位，無害）。新滑桿 bh.reP。
- tests：新增「被吞的行星在自己的位置附近重生；放大後可以拖到宇宙邊界」，21 項通過。

## 最新：蚵仔煎（2026-11-23）——效能優化第一輪（Andy 勾：星塵柔光減半、遠處詞少算、手機拖畫布）
- js/word-space.js
  - 星塵霧（strand 裡蓋柔光那段，~4246）：每張順著流拉長 2 倍（再乘 bh.knE），間距也 2 倍＝亮度不變、張數減半。knE 標籤改「再拉長幾倍」。
  - 字的小圖 `_lhSpSprite`（~1359）：字寬只量一次（w.twF 記字型），之後照比例。
  - `_lhSpRescale`（~1511）：離開畫面要到外圍 1 個畫面遠才降回小倍率（平移來回不重畫）。
  - `_lhSpER()`（~508）：宇宙位置快取，ResizeObserver／scroll 才清；取代每格 getBoundingClientRect。BhDrift 改用 _lhSp.W/H 不讀 clientWidth。
- js/bgfx.js：背景飄字小圖照「字｜大小｜顏色」快取（_lhBgSprites，>600 整包清）。
- 查到：手機「拖畫布」數字亂跳，是縮放後背景補畫高解析小圖（每格 4ms 慢慢補）剛好落在拖畫布那 3 秒；補完後手機第 3 級拖畫布 231ms／29 格。剩下大頭＝小圖的光暈 shadowBlur（fillText）、黑洞放大鏡的高解析小圖（hiSpr，每格最多 12 張）。
- 沒做：遠處詞每 4 格算一次——實測黑洞計算整體只佔 1～3%，省不到東西還會讓進範圍那格的速度不準。
- 測試：word-space 20、split-tags+theme-r2 18 通過。

## 最新：肉粽（2026-11-23）——hover 黑洞顯示輔助線改成看滑鼠位置
- Andy 回報：沒勾「黑洞範圍」時，hover 黑洞不會顯示輔助線（米腸版只靠按鈕的 pointerenter，Andy 那邊沒觸發，我的自動測試會）。
- js/word-space.js：
  - 宇宙 el 的 pointermove 每一級都記下 `_lhSp.mxy`（滑鼠位置）；離開宇宙時清掉。
  - `_lhSpBhGuideDraw`：滑鼠離黑洞中心 ≤ 看到的黑洞半徑 ×1.2 + 6px 就算 hover，不靠 DOM 事件。
- tests：hover 改成把黑洞搬到正中間，用真的滑鼠移過去。20 項通過。
- 效能評估在背景重跑（第一次被我關 4320 的時候一起關掉了）。


## 2026-11-23 效能檢討（肉粽，未改程式）
- 報告：星雲效能檢討 artifact（原稿 ~/.claude/jobs/68a45a55/tmp/fx-perf-1123.html）
- 熱點：js/bgfx.js 背景飄字被吸重生每次重畫小圖（手機 measureText 939ms/3s）；黑洞每格 + pointermove 量 el rect；第 5 級星塵柔光貼圖
- 拖畫布數字不穩（366/538/590），需真 Chrome 再量
- 出界：黑洞放邊緣→範圍伸出宇宙，家被拉出去，軟牆只管甩出去的；建議把牆做成上限層。等 Andy 勾選

## 最新：筒仔米糕（2026-11-23）——星塵亮度滑桿、殘煙照 stGrow 淡掉、宇宙邊界調查、效能評估
- js/word-space.js：
  - 新增 bh.dB 星塵亮度（恆星、行星都乘），放在「黑洞｜瓦解 #星塵」dStarB 上面。
  - 殘煙：照 stGrow 秒淡掉，存 z0，縮放不跑位（猜測是「行星星塵源頭憑空出現」的原因，沒抓到現場）。
- 宇宙邊界（tmp/out.mjs）：黑洞在邊上時，被它拖著的星系（bm 0.92）、散架後自由的恆星會被拉到邊界外（1.02～1.04）。放手後家在外面，只靠 starIn（0.4%／秒）慢慢回來。軟牆目前只管甩出去的星星（煞車 ×3）。待 Andy 決定要不要把「牆」做成一層上限。
- tests：hover 黑洞改成直接送 pointerenter（黑洞可能在鏡頭拉不到的地方）。20 項跑三次都通過。
- 效能：tmp/perf-new.mjs、perf-prof-new.mjs（跟 0.98.42 那份同一套量法），報告做成 artifact。

## 最新：米腸（2026-11-23）——輔助線只在範圍類滑桿＋hover 黑洞時出現
- js/word-space.js：
  - `LH_SP_GUIDE_KEYS`（在 _lhSpBhGuideDraw 前面）列出：range、absorb、scatR、lensR、core、size、uK、margin。滑桿 input 只有這幾個會設 bhGuide。
  - .ws-bh 加 pointerenter／pointerleave → `_lhSp.bhHov`。bhD 或 bhHov 時一直更新 bhGuide，移開後 2 秒淡掉。
  - 吸入速度圖表拖點照舊會跳輔助線（那幾圈就是圖表的預設點）。
- tests：新增「輔助線只在拉範圍類滑桿、滑鼠停在黑洞上時出現」。20 項通過。

## 最新：花枝丸（2026-11-23）——行星改成純速度混合
- Andy 確認模型：實際速度 =（1 − bm）× 自己的速度 ＋ bm × 黑洞那份，bm 以 envT 秒線性走完。
- js/word-space.js 行星彈簧那段：hd 不再乘 (1−bm)，彈簧照常算，只在 _lhSpSum 的 s=1−bm 混合一次（舊版打了兩次折）。等恆星的行星 hd 仍是 0。落地（變回綁著）多一個條件 !w.bm。
- 19 項跑兩次都通過。

## 問答（2026-11-23）：哪些東西是相對黑洞的速度（沒改程式）
- 黑洞自己在走（edge／back）時，以下會跟著黑洞：範圍內的行星、恆星、星系、流星（黑洞那份 = 吸入＋黑洞速度，乘上接管程度）；被吞的殘影；星塵和光暈。速度上限也加上黑洞速度。
- 手拖、甩出去的滑行：只有殘影、星塵、光暈會跟著黑洞，天體不會。
- 接管程度還沒到 1 時（剛進範圍那 envT 秒），只跟上一部分，邊緣的天體可能被跑掉的黑洞留下。

## 最新：雞蛋糕（2026-11-23）——進出引力範圍交叉淡變＋星塵特效照吸入速度走
- 備份：history version/2026-11-23 交叉淡變前/
- js/word-space.js：
  - `_lhSpMix(o, inR, dt)`（在 `_lhSpEnvVec` 前面）：接管程度 bm，以 envT 秒等速走到 0 或 1。
  - `_lhSpSum` 多一個參數 s（自己的速度 × s）。擋到上限時，自己那份等比例縮，黑洞那份不寫回。
  - 宇宙的力 ×(1−bm)：
    - 漫遊（gm）、飄回中心（starIn）、推開（pm）看 cl.bm。
    - 行星彈簧 hd = 1−bm；在等恆星的行星 hd = 0。
    - 甩出去的恆星、行星，自己的速度 × (1−bm)。
  - 黑洞那份 = w.bvIn（範圍內每格更新：吸入＋螺旋＋vB；出去後凍結）× bm。
  - 綁著的星系：lx += bvIn × bm × dt（上限照 cl 的速度上限）；bm 回到 0 才把 lx 併進 hx。
  - 流星：巡航 (ang, cv) 不再被改，實際速度 = 巡航 × (1−bm) + bvIn × bm；尾巴照 mang／mv 畫。
  - vB 只算 B.mode 是 edge／back（黑洞自己在走）；手拖、甩出去滑行都不算。
  - 拿掉的東西：`_lhSpKE`、hold、cl.bvx/rvx/bBrk、出範圍的甩動煞車滑行、流星的 cs/cex。
  - envT 標籤改成「進出引力範圍的過渡秒數」。
- 星塵（_lhSpBhStreams）：
  - flowU：麵條上的位置照「那個距離的吸入速度 × cos(螺旋)」往黑洞推。
  - 用在前端（grow）、光團（粒子 stKn，間距 1/(kf×knF)）、亮點（粒子 stSp）、殘煙（r.uLo）。
  - 拿掉光團速度滑桿（knS）。
  - 恆星光暈被拉歪（cl.stK）：拉過去最快照光暈邊緣那裡的吸入速度，放回來最快光速。
- tests：
  - 漫遊測試換成「進出引力範圍照過渡秒數交接」。
  - 黑洞速度測試改用 edge 模式。
  - 新增「星塵前端照吸入速度往黑洞伸」。
  - 星系拖曳測試的 bv 改看 cl.bm。
  - 42 項（含 style、line-audit）連跑兩次都通過。
- 重測卡線（tmp/edge.mjs，起點 0.15、envT 5）：從 0.9 開始的星系一路滑進去（0.87 → 0.73），卡在線上的行星 → 0。

## 最新：炸湯圓（2026-11-23）——手拖黑洞不算速度；大改提案等 Andy 確認
- js/word-space.js BhDrift：`B.mode === 'drag'` 時 vB = 0（「手」那一層是例外）。測試改成讓黑洞用 free 模式（brk 0）等速自己跑。18 項測試通過。
- 提案（等 Andy 說做）：
  - 進出引力範圍用同一套交叉淡變。每個天體一個混合值 m（範圍內往 1、範圍外往 0，envT 秒走完）。
  - 範圍外的力（彈簧、漫遊、飄回中心、推開）× (1−m)；範圍內（吸入＋螺旋＋黑洞自己的速度）× m。出去時沿用離開那一刻的範圍內速度慢慢淡掉。
  - 會取代：spring bypass（hold=0）、roam bypass、starIn bypass、`_lhSpKE` 比例抵銷、出範圍的甩動煞車滑行。
- 特效也要遵守光速（待討論）：星塵前端往黑洞伸、光團沿著流跑、光暈被拉歪、殘煙被吸，這些移動速度要跟天體同一套（該位置的吸入速度，上限照該處的速度上限）。

## 最新：大餅包小餅（2026-11-23）——修：恆星飄回出生半徑（starIn）在黑洞範圍內照樣作用
- Andy 的 envelope 起點是 0.15（不是 0）。我先前重現用的是預設曲線（起點 0），所以那次重現不代表 Andy 的狀況。
- 用起點 0.15 重測：星系進去到 0.85 後，在範圍內反而往外飄。兇手是 bh.starIn：綁著被拖的星系，它的家照樣以 0.4%／秒往宇宙中心拉。黑洞多半在宇宙邊緣，等於往外拉，跟範圍線附近的吸入速度打平，就卡在線上。
- js/word-space.js frame 的 starIn 迴圈：加上 `cl.bhIn || cl.bvx !== undefined` 就跳過。原本的註解寫「等黑洞走開、停下後才接著飄」，但程式沒有做到。
- 待 Andy 決定：把「抵銷比例 ev/own」和「+黑洞速度」合併成一條規則——範圍內，相對黑洞的速度每秒最多被抵銷「吸入速度 / envT」。

## 最新：鹹酥雞（2026-11-23）——吸入速度相對黑洞＋修：卡在引力範圍線上
- 卡線根因：envelope 在範圍線上 ≈0，但舊版不管吸力多大，自己的速度都照 envT 秒抵銷。結果行星（範圍內不受彈簧拉）、恆星（範圍內漫遊停掉）一進線就沒速度，停在線上。
- js/word-space.js：
  - 新增 `_lhSpKE(dt, ev, own)`：抵銷速率 = 1/envT × min(1, 吸入速度 / 自己的速度)。用在星系 bvx、行星 fvx、流星三處。
  - BhDrift 在 bhScr 前算黑洞這一格的速度：vB = 位移/dt，`_lhSp.bhV`。B.tp 代表瞬移，那一格不算速度。
  - 範圍內 ex/ey（流星是 tx/ty）都加上 vB。上限目標 = 吸入速度 + |vB|。
- tests：
  - 測試裡瞬移黑洞的 Object.assign 都加了 tp: 1。
  - 新增「黑洞跑得比吸入速度快也追得上」。
  - 漫遊測試改成只算連續在範圍內的格、選有在動的星系。
  - 18 項連跑兩次都通過。
- 實測（tmp/edge.mjs）：擦過線的星系要嘛飛過去，要嘛順順滑進去（0.998 → 0.63）；卡在線上的行星數 → 0。

## 最新：潤餅（2026-11-23）——漫遊進黑洞範圍就停，速度變慣性
- js/word-space.js：
  - 漫遊迴圈（frame 的 L.roam）：cl.bhIn 時不轉家，rvx/rvy 歸零。範圍外每格記下漫遊速度 cl.rvx/rvy。
  - `_lhSpBhDrift`：星系剛進範圍時 cl.bvx 的初值從 0 改成 rvx/rvy，之後照 bh.envT 秒抵銷。
- tests：新增「漫遊的星系進範圍就不再繞宇宙中心，漫遊速度變成慣性」。17 項跑兩次都通過。
- 還沒動：L.drift（家的小幅飄移 _lhSpDx/Dy）在範圍內照樣加。Andy 只提到漫遊，有需要再一起 bypass。

## 最新：刈包（2026-11-23）——修：拖黑洞時視界裡的殘影像「復活綻放」
- 根因：殘影的半徑照舊版凍結劇本，會往視界裡面沉 12%。平常被黑色核心蓋住看不到；拖黑洞時核心變半透明，殘影就露出來。因為在視界裡面（Z.r < 視界），螺旋縮放不作用，只剩沿圈拉長，看起來像花瓣綻放。
- js/word-space.js `_lhSpGhostStep`：半徑固定等於 `_lhSp.bhW.z`（視界），只有角度在收斂。位置相對 `_lhSp.bh`，所以跟著黑洞整團被拖。
- tests：視界測試加上「拖黑洞 20 格，殘影離黑洞中心一直是視界半徑（±2%）」。word-space 16 項跑兩次都通過。實機拖曳截圖：殘影貼在視界圈上。

## 最新：豬血糕（2026-11-23）——浮動視窗跟組同步、恆星星塵亮起曲線滑桿、螺旋從魚眼開始長
- js/word-space.js：
  - `_lhSpEnvEditor`：拿掉面板裡的按鈕（el 是不佔位置的掛載點），回傳 open／close／onX。
  - 面板「吸入速度」這組打開就開視窗，收合就關。視窗 ✕ 會讓這組收合。齒輪收起時（`tune._env`）視窗也跟著收。
  - 恆星星塵：ovP = ov^bh.stIn。新滑桿放在「黑洞｜瓦解 #星塵」，dStarB 下面，預設 1。
  - 螺旋貼視界：kS 再乘 Z.q（lzq：魚眼外緣 0 → 視界 1），進魚眼才開始捲，最後貼在視界（核心表面 Q.r）上。
  - bh.core 標籤更新成「碰到就被吞、殘影凍在上面」。
  - css：刪掉 .ws-tune-envpop。
- 功能重疊（已跟 Andy 報告）：恆星星塵亮度＝k^1.5（stK：光暈邊緣從吸入圈到視界有多深，取根號，再照 stGrow 秒平滑）× ov^stIn × dStarB × nearK。k 和 ov 都在量「多深」。以後可以考慮合併成一個。
- tests：齒輪測試加上關視窗會收組、組收合會關視窗。40 項跑兩次都通過。

## 最新：臭豆腐（2026-11-23）——螺旋貼上視界、打開組就跳浮動視窗、恆星星塵不再一碰就大亮
- js/word-space.js：
  - draw 的 blit 弧形分段：每一條以黑洞中心縮放 f = (視界 +（距離 − 視界）× e^(kS·da)) / 距離，kS = 1.2·sin(螺旋角度)·轉向。往黑洞轉的那一頭貼近視界，後面那頭翹出去。螺旋角度 0 時就是原本的正圓弧。殘影也會套用。
  - 「吸入速度」那組是 details，打開時（toggle）會呼叫 ed.open()，直接跳出浮動視窗。面板裡留一顆按鈕，關掉後可以重開。
  - 恆星星塵（_lhSpBhStreams 的 SC 迴圈）：重疊比例 ov 從「弦長」改成「光暈跨進去幾成」，是線性的。亮度 b、霧 bh 拿掉 0.35／0.3 的保底，從 0 開始長。
- tests：齒輪測試改成點組名就看到浮動視窗。40 項跑兩次都通過。實機截圖：星塵正常。螺旋效果要 Andy 拉近看。

## 最新：蚵仔麵線（2026-11-23）——黑洞螺旋角度＋吸入速度圖表直接浮動
- js/word-space.js：
  - 在 `_lhSpEatWord` 前面新增 `_lhSpEnvVec`：吸入速度的方向偏 `bh.swirl` 度。整個黑洞同一個轉向（`_lhSp.bh.spin`，隨機 ±1），速度大小照 envelope 不變。
  - 行星、恆星、星系（BhDrift 的 ex/ey）和流星（tx/ty）都改用它。
  - 新滑桿 `bh.swirl`（0～85，預設 35），放在「黑洞｜吸入速度」組，envT 下面。
  - `_lhSpEnvEditor`：面板裡只剩「📈 打開吸入速度圖表」按鈕，按了直接是浮動視窗，✕ 關閉。
- tests：envelope 單元測試加上螺旋向量的檢查。齒輪測試改成點按鈕後在浮動視窗裡看到圖表。40 項（word-space、style、line-audit）跑兩次都通過。
- 待 Andy 看：35° 夠不夠。另一個做法是角度隨深度變化（外圈繞、裡面直落），目前先用固定角度。

## 最新：碗粿（2026-11-23）——漫遊、流星改用「宇宙半徑 %／秒」（跟光速同一把尺）
- js/word-space.js：
  - 漫遊（公轉）在 frame 裡用 roam[K] × L.roam × U，上限仍是光速。
  - 流星：建立時 w.v 改成只存個體差（0.67～1.33）。速度 = roam.comet × w.v × U。尾巴長度 = w.v × U × 12（跟舊版差不多長）。殘影用的速度也改成同一套算法。
  - 滑桿範圍改成 0～30（%／秒）。roam.micro/small/mid/comet 的 REV 升到 1，瀏覽器裡舊的 px 存檔不再套用。
- js/sp-tune-defaults.js：Andy 的值以 60 詞宇宙（U≈13.3）換算：micro 66→4.95、small 34→2.55、mid 16→1.2。流星改成 5 %／秒（舊版其實一直被光速 6 卡住）。
- 實測：流星 20／60／200 詞宇宙都在 3.5～5.8 %／秒（舊版是 22～44／15～17／8～13，全部超光速）。
- tests：光速不變式的量測時間不再夾 0.05 秒。平行跑時兩格模擬會落在同一次量測，被夾掉就會誤報 1.005。現在 16 項連跑 3 次都通過。

## 最新：肉圓（2026-11-23）——凍結改成「殘影」：動畫照跑，本體馬上重生
- Andy 澄清：凍結動畫跟滑桿都要留，只是改成純外觀；不能等它淡完才重生（理論上要無限久）。
- js/word-space.js：
  - `_lhSpGhost`、`_lhSpGhostStep` 放在 `_lhSpEatWord` 前面。碰到視界時複製一份殘影放進 `_lhSp.ghosts`，殘影照舊版凍結劇本跑：越轉越慢、往裡沉、拉長、紅移，`bh.fzT` 秒後淡完。本體同一格就重生。
  - 流星也一樣，在 `_lhSpEatComet` 留殘影。
  - 每格推進殘影的地方在 `busy` 計算處。殘影畫在一般字之後、放大的字之前（draw 裡 mags 迴圈前）。
  - 重建宇宙或黑洞消失時清空殘影。
  - 恢復 `bh.fzT` 預設 3 和凍結組的滑桿。Andy 存的值是 10.3，在 sp-tune-defaults 裡，沒動。
- 測試：視界測試另外確認殘影有出現。word-space 16 項跑兩次都通過。

## 最新：大腸包小腸（2026-11-23）——黑洞範圍內不受彈簧、碰到視界就吞、漫遊不超過光速
- 代號改成台灣小吃系列（上一輪是蚵仔煎）。
- js/word-space.js BhDrift：行星進黑洞範圍＝不受恆星彈簧（hold=0），只剩自己的速度＋envelope。
- 漫遊（公轉）速度上限＝宇宙光速（之前 Andy 的設定會超過光速 6）。
- 凍結機制整個拿掉：碰到事件視界＝吞掉、馬上重生（_lhSpEatWord／_lhSpEatComet，在 _lhSpEnvV 後面）；凍結的滑桿（fzT）也拿掉。
- tests/word-space.spec.mjs：刪掉凍結測試，改成「碰到事件視界就被吞、馬上在遠方重生」；光速不變式改用這格開始時的上限（1.8 秒回落時上限會在格中往下走，之前偶爾 1.006 誤報）。
- 待辦（Andy 新問題，等他決定）：統一速度單位。現況：光速、黑洞 envelope＝宇宙半徑 %／秒（U）；漫遊、流星＝世界 px／秒（跟宇宙大小無關）。縮放不影響（世界座標），但詞少的小宇宙裡漫遊／流星相對就變快。提案：全部改成 %U／秒。

## 最新：龍眼（2026-11-23）——局部時間不再影響移動
- Andy：事件視界附近的速度感全由 envelope 決定，局部時間再乘一次＝重複計算
- js/word-space.js：
  - 這些地方拿掉 ×(w.tk)：自由恆星／流星／甩出去的行星／孤兒漂流／彈簧行星的位移、公轉、小晃動、流星
  - `_lhSpFzStart` 的時間參數一律 1；流星尾巴只在凍住時縮
- 還留著（只是外觀）：tkAt 算出的 lzq（沿圈拉長、變暗、紅移）、恆星日冕／光芒的時鐘 lt
- bh.slow 現在只管「按住黑洞、拖詞到上方，整個宇宙放慢」＋日冕轉慢外觀；lensR、lens.curve 的說明改成外觀
- word-space 16 個全過（連跑 2 次）

## 最新：荔枝（2026-11-23）——黑洞範圍內上限放寬＋1.8 秒過渡、範圍內不推開
- js/word-space.js `_lhSpLimStep`／`_lhSpLim`（在 `_lhSpCapV` 上面）：
  - 上限＝max(光速, 這一點的吸入速度)；往上立刻，往下等速、1.8 秒內回到光速（LH_SP_LIM_BACK）
  - 每個天體／星系各自存 limL；`_lhSpBhDrift` 和流星每格更新
  - `_lhSpCapV`、`_lhSpGate` 都改用 `_lhSpLim`
- 星系推開：任一團在黑洞引力範圍裡（cl.bhIn）就整對跳過
- 實測（暫存 drop.mjs）：
  - 空降黑洞後第 2 格，範圍內全部天體套上吸入速度（誤差 ≤2%），星系速度＝envelope
  - 空降在 0.25 範圍：整團 8 顆全被吞
  - 空降在 0.5 範圍：5 秒內被拉長 1.6 倍、2 顆被扯走
  - 黑洞走開：回家最快＝光速，沒有暴衝
  - 落地：一次 8.9 秒全落地；另一次被範圍外的推開推著走，比較慢
- 測試：新增「速度上限 1.8 秒」；總檢查改成用 `_lhSpLim`。word-space＋style＋line-audit 40 個全過（連跑 2 次）
- 待觀察：範圍外的推開還是沒有速度上限（只靠恆星追家的光速限制）

## 最新：芒果（2026-11-23）——照 Andy 排的「力的層級」重寫移動核心
- 排序頁：https://claude.ai/artifact/1qScynXtyajUd2A4RDEEoJ（board/main v27）
  - 家在動：飄移、回中心、推開、接任、呼吸、小晃動
  - 速度相加：吸入、慣性、散架、流星、黑洞三項、彈簧、公轉、漫遊
  - 上限：光速、邊界
  - 外觀：放大鏡
  - 時間：最後乘
- 備份：history version/2026-11-22 力的層級前/（word-space.js、spec、panels.css）
- 光速＝最後一關，兩個函式（js/word-space.js `_lhSpCapV` 附近）：
  - `_lhSpCapV` 速度直接夾到光速，沒有例外；甩出去也從光速開始。bh.lightT 滑桿拿掉了
  - `_lhSpGate` 位置照公式擺的（星系 cl.qx、軌道上的行星 w.qx）這一格最多移動光速 × dt
  - 瞬間搬家（重生 clr.qx、流星重新出場、星系重生 cl.qx）清掉 qx；被抓著的星系 qx 跟著恆星本人
- `_lhSpSum`：自己的速度＋黑洞吸入（w.bhVx）→ 夾光速 → 回寫，用在自由的恆星／行星、被拖的星系
- `_lhSpBhDrift`：
  - 綁著的行星進引力範圍就變自由（彈簧追家＋吸入相加＝自然被拉長）
  - 沒人拉回的（恆星、被扯走、在等恆星）自己的速度照 envT 歸零
  - 出圈時吸入速度轉成慣性
- 彈簧追的家＝含呼吸的軌道位置（自由行星不再另外疊呼吸）；在範圍裡待過的出圈後彈簧變緊（bhR）；變自由的起點＝畫的位置（px）
- 測試：新增「宇宙光速」總檢查（黑洞吸再走開，每一格所有天體 ≤ 光速 × dt）；甩動測試改成「甩出去就是光速」。word-space＋style＋line-audit 39 個全過（連跑 2 次）
- 待 Andy 決定：
  - 「星系互相推開」沒有力道上限：黑洞把星系拖進別團後，會被推著用光速跑好幾秒，行星跟在後面落不了地
  - envelope 畫得比光速高的部分現在會被擋住

## 最新：鳳梨酥（2026-11-22）——行星規則改成單一優先順序、envelope 即時、光速修正、浮動視窗
- **行星規則**（js/word-space.js 的 `_lhSpWait` 上方註解是唯一的規則表）：拿掉 w.orph 旗子，改成每格現算「在等恆星」＝cl.doom 或 reW 還沒到
  - 範圍內＋（被扯走或在等）→ envelope 被吸；範圍內＋恆星好好的 → 跟恆星；範圍外＋在等 → 先煞車（w.orBk 一次）、停了暗暗漂；其他照常
  - 切到 1～2 級時也清掉 cl.doom
- **envelope 即時生效**：`_lhSpBhDrift` 的 pull()＝吸入速度（立刻）＋自己原本的速度（照 envT 歸零），用 efvx／ebvx 記上一格加的量；流星用 cex／cey
- **光速 bug**：`_lhSpCapV` 原本每格只收一點，彈簧一直推就停在光速以上（實測 9.6 vs 6）。現在用 _cv 記上一格放行的速度：超光速只准往下降
- **呼吸位移**：自由飛的行星離家越遠呼吸越小（w.fb，每秒最多變 0.4，不跳）；落回軌道時清掉
- **浮動視窗**：編輯器「⤢ 拉出浮動視窗」→ 可拖標題、拉右下角改大小、✕ 收回（.ws-tune-envfl）；宇宙的指標事件排除名單也加了它
- 測試：新增光速測試；拖動測試加「範圍內被吸／範圍外不被吸」；「恆星瞬間搬家」改成只量搬家前後兩格。word-space 15 個＋style／line-audit 全過
- 黑洞規則總表（Claude Docs）還是舊引力版，要更新

## 最新：芋頭酥（2026-11-22）——引力換成「吸入速度 envelope」＋14.x 修正
- **引力整套拿掉**（js/word-space.js）：舊的 `_lhSpBhG`、gAt、kL、拉歪係數、潮汐都刪了，`bh.ga/gb/gmax/lean` 這幾個滑桿也拿掉
  - `_lhSpEnvAt / _lhSpEnvX / _lhSpEnvV`（原 _lhSpBhG 的位置）：距離換算成 X（0～5，6 個預設點），查出速度；圈比外圈大的那段寬度當 0
  - `bh.env`＝[x, 速度, 曲率] 一組三個；`bh.envT`＝原本的速度幾秒被抵銷（螺旋）
  - `_lhSpBhDrift` 主迴圈：沒散架的星系用 cl.bvx/cl.lx 整團拖；出範圍後照煞車滑完，位移併進 hx。恆星（綁著或被甩的）進散架點→撕開＋doom＋所有行星標孤兒；有 envOn 的跳過光速限制與煞車
  - 流星改用同一條 envelope；範圍外受光速限制（14.4）
  - 綁著的行星公轉、晃動吃局部時間（14.3）；恆星星塵在散架後不停（14.6）
  - 14.7 查過了不是 bug：第 5 級重生照凝聚時間軸慢慢浮現（約 15 秒），第 4 級是 2 秒淡入
- **編輯器** `_lhSpEnvEditor`（在 `_lhSpTunePanel` 後面）：放在齒輪→黑洞｜吸入速度（列表裡的 '@env' 標記）；css/panels.css 加了 .ws-tune-env*
- 存檔：`_lhSpEnvOk` 檢查格式；預設檔合併、瀏覽器存檔、貼上數值、還原預設都會處理陣列；tests/serve.mjs 的 cleanTune 也收數字陣列
- 測試：拿掉舊引力測試和拉歪測試，換成 envelope 單元測試、整團拖動＋孤兒測試；調參齒輪測試的組名改了。word-space 14/14 通過
- 注意：被拖的星系撞到旁邊的星系時，「兩團太近互相推開」（push）會把它往回推，看起來可能拖不動（測試抓到過一次，所以測試改成直接量 lx）
- 「恆星瞬間搬家」測試以前就偶爾失敗：量測的 150 毫秒內行星還在公轉。已經讓那顆行星停止公轉，連跑 3 次全過
- 待 Andy 試：曲線手感、envT 預設 1.5 秒、預設速度 0/1/3/6/12/12。Andy 瀏覽器裡的光暈 99 > 範圍 62 → 第一段寬度 0

## 最新：黑洞規則總表（2026-11-22）
- 文件：https://claude.ai/artifact/DBsbjeZBAYfUfnuEYkjx96 （14 章、條號可引用，例如「5.3 不對」）
- 只寫文件、沒改程式；LH_BUILD 仍是 花生酥
- 第 14 章＝我讀程式時懷疑的 12 個 bug 候選，等 Andy 指出要先修哪幾條
- 自 0.98.42 後尚未 commit

## 黑洞第三輪（2026-11-22，代號 花生酥）— 本地、未 commit
- 事件視界＝核心表面（RZ＝Rc，bhW.z＝Rc；光環在它外面）：拿掉 bh.lens.ring 滑桿；bh.core 說明改「事件視界＝核心表面」；輔助線少一圈
- 孤兒行星：恆星被拉進散架圈（cl.doom，在 lean 區塊放開恆星那行設）或被吞後還沒成形（reW）→ 行星 w.orph：不追恆星、不受引力（散架圈內照被扯走 bhC）、原地隨機慢漂 0.35%/s、1 秒暗到 4 成（w.orA）；恆星成形後照 reW 3 秒漸強飄回。doom 在 _lhSpReborn／_lhSpSettle 清掉。程式：_lhSpFrame 彈簧分支 orph、alpha 區塊 orA、_lhSpBhDrift 自由行星段
- 星塵前端收尖：strand 的 tip()（最前 22% uHi 寬度收到 0），細纖維 uEf 越靠邊越落後
- 星塵光團（Andy 命名）：knot 改用 g(u)＝1−(1−u)^1.8 當尺＝越靠黑洞越快、間距拉開（被吸，不是被送）；新滑桿 bh.knZ 大小（0.6）、bh.knE 橢圓率（1.8，霧沿流向拉長）；群組改名 #星塵光團
- 重生不在引力範圍內：_lhSpReborn 候選點在範圍內扣 10 分
- word-space 14 個全過
- 效能：弧形貼合與光團橢圓改成直接 setTransform（_lhMulSet，_lhSpBhStreams 上面），不再 save/restore；切條 48→24。第 5 級黑洞吸食程式負擔 885→238 ms/s
- 效能評估已更新（artifact NUoEJt5851vJEZdNq814Mf 第 8 版）：瓶頸是星塵柔光疊圖（吸食時 15 格）；手機第 5 級 5～11 格；手機第 2～4 級拖畫布掉格原因未查。等 Andy 勾選建議

## 宇宙光速＋黑洞總開關（2026-11-22，代號 綠豆椪→蛋黃酥→芋頭酥→咖哩酥）— 本地、未 commit
- 宇宙光速 bh.light（預設 6 宇宙半徑%／秒；齒輪「星系｜宇宙」#光速，常數）：_lhSpC／_lhSpCapV（_lhSpFlingV 上面）。甩出去的詞與黑洞（_lhSpFlingV）、彈簧拉回家的行星、被甩行星（brk 分支）、自由恆星都限速；凝聚（gk）、流星除外。芋頭酥：改成軟上限——出手照手速，超過光速的部分照 bh.lightT（0.35 秒）指數收掉、降到光速滑行，煞車停下後彈簧拉回；黑洞甩動（_lhSpBhDrift free 模式）也套。測試「甩動」改成光速放大驗門檻＋新驗甩動不超過光速
- 黑洞總開關 BLACK_HOLE_ONLINE（js/word-space.js 開頭）：false＝線上沒黑洞、true＝上線；本地永遠有
- 星塵波浪滑桿（齒輪「黑洞｜瓦解」#波浪）：bh.knA 明顯程度、bh.knF 團塊多密、bh.knS 推進速度，都是倍數（預設 1）乘在每條星塵自己的隨機值上（_lhSpBhStreams 的 knot）
- 修：時間變慢卡住——放慢改成只認「按著黑洞」或「正在拖詞且在黑洞上方」＋黑洞看得到（_lhSpFrame 開頭）；黑洞加 lostpointercapture＝放手；殘留 near、bhD 每格自動清
- 修：星塵進範圍不觸發——剛進範圍 stK < 0.01 那幾格被歸零永遠長不起來（stGrow 12 時必中）；改成只有離開範圍（kd/tk＝0）才歸零（行星、星系兩處）
- 視界上的字彎成弧形：blit 的 lzs 帶 r、qx/qy，字切成直條（視界在上下）或橫條（在左右）各自繞黑洞轉到位置，字不轉向
- 快轉鈕在虛無裡／白洞出口動畫中＝直接回到宇宙（_lhSp.vFin）
- 抓行星：grab.lead（順著速度往前後算路）換成 grab.hitR（飛行中行星四周多 30 畫面 px 的圓，_lhSpHit）；sp-tune-defaults.js 拿掉 lead
- 各級黑洞（咖哩酥）：等級設定加 bhG（3～5 有引力）、bhSlow（4、5 時間會放慢）。1、2 級 _lhSpBhDrift 在算完 bhScr 後直接 return（只繞邊、可丟詞、拖到上方黑洞變大詞變小照舊），切過來時拉歪／凍住／潮汐全部清掉。新測試「第 2 級沒有引力、按著黑洞時間不放慢」；word-space 14 個全過
- word-space.spec 13 個全過

## 0.98.42 上線＋黑洞新引力「先拉歪、散架圈才吸走」（2026-11-22，代號 鳳梨酥）
**上線（0.98.42）**：線上版不出現黑洞（js/word-space.js 4 `LH_SP_BH = LH_LOCAL_HOST`；_lhSpBhDrift 4079 直接 return＝黑洞一直藏著、丟不進去、沒有引力）；偏好設定「黑洞」區沒放逐過詞就藏（4247）。本地照常有黑洞繼續調。使用者先享受新星雲、星塵效果
**新引力（本地）**——Andy：舊參數外圈沒作用、一進「開始被吸」又突然太強。實測根因：①恆星的引力一直累積速度（調大＝遲早全被吸走、調小＝外圈沒作用）②行星抓力在「開始被吸→散架」降到 0（偏移＝引力÷抓力＝暴衝）。不是參數問題，改規則：
- 還沒散架的星系只被「拉歪」（4180～4200）：恆星照公轉，整團往黑洞偏 cl.lx/ly（＝這裡的引力 × kL，平滑 1 秒，黑洞走開就彈回）；kL 定成「在散架圈上偏 bh.lean%」（gAt／kL 4126）。星系位置加 lx：_lhSpFrame 1588、1604
- 行星潮汐拉長 w.tlx/tly（＝自己跟恆星的引力差 × kL），畫的位置加在 1783；變自由時算進起點（_lhSpScatter 3800、_lhSpReborn）
- 恆星進散架圈才放開＋整團撕開（_lhSpScatter 第三個參數 bh＝不亂噴、行星帶原本公轉速度）；單顆行星軌道進散架圈＝被扯走（bhC，4205）；自由行星恆星還在＝只感受潮汐＋照常被拉回
- 新滑桿 bh.lean（黑洞｜引力，預設 6）；範圍三圈說明改成新意思
- 起點參數（程式預設＋js/sp-tune-defaults.js＋REV）：range 50、absorb 30、scatR 14、lensR 9、ga 6、gb 1.5、gmax 30、lean 6（Andy 的 fzT 10.3 等其他值沒動）
- 實測（星系半徑約 20%，黑洞靜止）：0.9 倍範圍＝恆星偏 0.3%、近側行星拉長 ~3%；0.7＝偏 1.5%、偶爾 1～2 顆近側行星被扯走；0.5＝偏 4%、近側行星一顆顆被吃；0.35＝1 秒內整團撕開、2.6 秒落到視界
- 測試：word-space.spec 新「星系先被拉歪（走開就彈回），恆星進散架圈才撕開」；13 個全過
**順手修**：tests/serve.mjs 68 本地丟黑洞刪詞寫 data/wordlist-overrides.json 改用 tools/corrections/writeback.py 同一支排版（舊版 JSON.stringify 排版讓 corrections-writeback 的 round-trip 測試失敗，0.98.41 就壞了）；資料檔重新排版
**6 個 audit 測試失敗全部處理掉（不再留「既有失敗」）**：
- 真違規改程式：黑洞 :hover 包進 (hover: hover) and (pointer: fine)（css/panels.css 3225、3228；觸控點一下不再卡在放大＋冒淡定臉）；齒輪 .ws-tune-sub、.ws-tune-phys 字 11→12px；本地代號色 #1abc9c→#4fd1c5（base.css h1-build）；切回新版鈕改 var(--danger-bg)／var(--danger-text)；黑洞核心與虛空的 #000 改 var(--space-black)（base.css :root 新變數）
- 測試過時改測試（點名放行）：style「Phase 7 沒有新的動畫」、line-audit、sections-audit 的 @keyframes 不算 wsBhFlow／wsGulp／wsWh（0.98.40 黑洞）；style 顏色白名單加 panels.css 限定的太空色（黑洞光環、淡定臉、白洞光暈、虛空字）；sections-audit WS_EXTRA 8→15（0.98.20～0.98.41 詞宇宙 8 個 transition，base.css 少 1）
- style／line-audit／sections-audit 35 個全過
**待 Andy 本地調**：lean（外圈想更明顯就調大，>15 恆星可能被自己的偏移帶進散架圈）、scatR（大星系近側行星多早被扯走）、ga／gmax（散架後掉進去多快）

## 修：恆星被吞後行星瞬間跳格（2026-11-21，代號 牛舌餅）
- 根因：整團呼吸（cl.b）把行星以「恆星目前位置」為中心縮放，飛散中的行星也算——恆星被吞、瞬移到遠方重生那格，行星被拉動「離恆星距離 × 呼吸幅度」（實測 45px；預測 (38,−49) 對實測 (41,−53)）
- 修：飛散中的行星呼吸位移改照「自己家（軌道）離恆星多遠」算（js/word-space.js 1774）；在軌道上兩種算法一樣。行星變自由的兩個地方（_lhSpReborn 恆星分支、_lhSpBhDrift 進範圍）起點改用還沒乘呼吸的 ux/uy，接得上不多算一次
- 驗證：新測試 word-space.spec「恆星瞬間搬家（被吞重生），飛散中的行星畫的位置不跳」（兩段：飛散行星、軌道上行星；拿掉修正會失敗）；word-space 12 個全過；真實吞噬 4 次：看得到的行星每格 3～9px 平順，沒有突跳
- 量測時看到的 1000px 以上跳動＝行星自己也凍住淡到透明、被吃掉到遠方重生（透明度 0 時瞬移，設計如此）

## 黑洞重整三階段（2026-11-21 夜，代號 太陽餅→牛舌餅）— 本地完成、未 commit、未升版、待 Andy 實機看
存檔點：git `refs/backup/bh-before-refactor-20261121`（stash 物件，含當時所有未 commit 改動）＋ `history version/2026-11-21 黑洞重整前/`（word-space.js、兩個 sp-tune-defaults、spec）
Andy 拍板：時間凝滯選 A（從外面看＝凍在視界上）、甜甜圈改沿圈拉長、恆星回出生半徑內、邊界改軟牆（擔心來回循環）、三階段一路做完
**階段一 物理核心**（js/word-space.js）
- 根因：引力範圍＝模式開關（進範圍剪掉彈簧＋gb 7.4 外側引力≈0 的死區）；恆星一進範圍變純慣性＝沿公轉切線往外飄（邊緣星系「解體」主因）
- 行星：在「開始被吸」圈外照走軌道（_lhSpBhDrift 4192 附近）；圈內才自由，彈簧×抓力 w.hold（開始被吸 1 → 恆星散架 0，4194），physics 1688 hd
- 被黑洞扯過的行星 bhR：彈簧隨時間變緊（最多 25 倍、阻尼等比例），離軌道 15% 內落回、偏移交給 bax 收（1688～1715）
- 恆星：散架圈外照常公轉，引力只把家拉偏（cl.gvx，4179）；散架圈才自由；離開範圍照速度滑一段
- 甩動 _lhSpFlingV（3868）：只看放手前 0.1 秒、停住 >80ms＝沒甩、畫面 <grab.flingMin（250px/s）＝放下；_lhSpBrakeOf（3859）滑行距離＝速度×grab.glide（0.4 秒），上限＝離邊界最遠×bh.brake%。黑洞、詞共用
- 邊界：拿掉 outB 純慣性＋畫面外重生；改 w.outE＝煞車 3 倍（軟牆）；恆星停下後 bh.starIn（0.4%/s）飄回出生半徑 A0 內（_lhSpFrame 1591，照公轉橢圓量）
- 拿掉：bh.anti（反阻尼）、逃逸 fast、trap／dm（視界內硬拗）、eStar／shr（恆星縮水）
**階段二 事件視界**
- tkAt（4119）：魚眼外緣→視界時間照 lens.curve 變慢到 1/bh.slow；lzq＝被拖住程度
- 碰到視界（或核心）_lhSpFzStart／_lhSpFzStep（3845）：角度收斂、沉 ≤12%、bh.fzT（3 秒）淡完＝被吃（恆星打嗝 gulp＋吸食光圈亮一下）→ _lhSpReborn；流星同（1725 附近）
- 外觀：甜甜圈放大＋推開整個拿掉（字畫在真正位置，輔助線對得上）；w.lzs 沿圈拉長／往中心壓扁（1869），blit 包一層變形＋紅移 sprRd（2308）；變暗 8 成（1820 附近）；凍住的日冕光芒照自己的時鐘 w.lt（2579）、不閃爍
- 齒輪：「黑洞｜魚眼甜甜圈」「黑洞｜時間」合併成「黑洞｜事件視界」（3392：slow、lens.curve、slowT、fzT、lens.str、fzRed、lens.star）；甩動組加 grab.glide、grab.flingMin；黑洞外觀組加 bh.starIn。REV：bh.lens.curve、bh.lens.star +1；sp-tune-defaults.js 的 lens 只留 star、刪 anti／eStar
**階段三 星塵**（_lhSpBhStreams 3930）
- 每條個性 mkV（4008）：種子、流速、擺動、團塊濃淡、霧／線比例、亮點數、粗細曲線；恆星起點照實際畫的位置與光暈大小（cl.sw、kb、mag）；行星起點寬＝字實際寬 0.6 倍（舊：最少 12px 開根號，縮小時比字大很多）；凍住的行星星塵跟著淡
**驗證**：word-space.spec 11 個全過（新：凍結、甩動、引力改寫；組名清單更新）；scan／split-tags 過；style 4 個舊失敗照舊（只查 CSS）
- 實機腳本（不進專案，在 job tmp）：照常繞邊的黑洞經過 44% 處的星系＝行星 20 秒內離軌道 ≤0.17%；30% 處＝近側行星先被扯、恆星散架凍住被吃（正常劇情）；恆星 2500px/s 甩出邊界＝衝過一點停住再飄回；流星凍住淡完進休息；最忙 52 顆凍住＋拉長紅移多 ~2ms
**待 Andy 看／可能要調**
- 時間曲線 lens.curve 回到 1（舊 0.5 是甜甜圈放大用的，語意變了）；凍結秒數、拉長量、紅移、恆星飄回速度都是我抓的預設
- 邊界離星系太近的宇宙（例：最外圈星系離邊界只有 20%），黑洞繞邊每圈都會吃掉它——要的話調大 bh.uK 或之後讓邊界跟星系保持距離
- 觀察：視界內那片奶油色光是吸食光圈（eMaxR／eGlow），凍在圈上的字疊在它邊緣

## 本地測試中（未升版號、未 push）— 0.98.41 行動裝置優化（2026-11-18）
Andy 會自己用 iPhone 13 mini／iPad 測完回報，不用追問。
- 手機測試：雙擊 `手機測試.command`（PORT 4311、HOST 0.0.0.0），手機開 http://192.168.1.50:4311；tests/serve.mjs 加 HOST、區網私有 IP 也可用開發者端點
- 本地判斷 `LH_LOCAL_HOST`（js/word-space.js 開頭）：localhost＋區網私有 IP → 手機也有齒輪、輔助線
- 行動裝置獨立參數：觸控（LH_SP_COARSE）疊 js/sp-tune-defaults-mobile.js（LH_SP_TUNE_FILE_M）、瀏覽器存 lh:spTuneM；寫成預設 POST ?m=1
- iOS 畫布不支援 ctx.filter：word-space.js 開頭偵測後接手 drawImage，blur(Npx) 用縮小再放大模擬（WebKit 驗證中）。凝聚變快推測是模糊沒生效造成的錯覺（物理照真實時間算）
- 導覽改分面板（js/tour.js LH_TOURS：search/lyrics/ai/space），lh:tourSeen 存組名；各面板右上「?」；第一次進入自動跑（手機切分頁 panels.js mobileTab、電腦第一次點面板、宇宙 _lhSpShow）
- 手機：底部分頁順序 歌詞｜查韻｜AI；主題鈕藏起來、偏好設定外觀多「主題」列（theme.js #prefsThemeRow）；分頁列兩端強調色三角（search-ui.js）；客製顏色 2×2（.color-grid）
- 多餘空白：iOS Web App 視窗矮一個狀態列 → layout.js _lhIosGap 寫 --ios-gap，分頁列／sheet／宇宙／body::after 往下補、--app-h 加回（**沒實機驗過**）；觸控 page-pad 8px、手機橫放瀏海側 6 成、iPad Web App 頂端 +0.25rem
- 宇宙：觸控拿掉 − 100% ＋，叉叉旁「?」；色標面板放不下右邊就放左面板下面（_lhSpNavPlace）；星座導覽列觸控放大（panels.css 最後）；選中詞閃爍 2.5→1.25Hz
- 黑洞：可放慢時鐘 _lhSpNow/_lhSpClk（word-space 裡 performance.now 全換，預算計時與 __lhBgSink 除外）；滑鼠停在黑洞／按住黑洞／拖詞到上方＝1/bh.slow（20）倍速，CSS 動畫與背景飄字一起；拖詞到上方黑洞放大 bh.dropK（2）倍
- 抓行星：飛行中行星點擊框順著速度多 grab.lead 秒（最多 80px）；回家拉力 grab.easeT 秒內照 easeP 次方長到全力（新滑桿組「互動｜抓行星」）
- 把手判定：iPad 交界 ::after 往主畫面多 0.875rem；sheet 把手往上多 0.875rem（外觀不變）
- 第二輪（Andy 實機回報後）：
  - 底部空白補償撤回（補過頭，分頁列被推出畫面）；改加量測視窗 js/layout.js（網址加 ?vp：紅線＝版面底、列 screen/inner/vv/100dvh/safe-area），等 Andy 截圖再修
  - 黑洞：bh.slow 20→10、新 bh.slowT 0.75 秒煞車／放開；拖詞到上方改「直徑多 bh.dropPx（32）畫面 px」不管縮放；grab.easeT 4 秒（REV +1）
  - 「?」一律在右上那排最左（歌詞：收合左邊；AI：鑰匙左邊；宇宙：齒輪左邊）
  - 白洞：直徑 0.625rem；虛無裡可縮放（滾輪、兩指；上下限照字高 14／21px，白洞不變，_lhSpVoidLoad 的 Z）；字拿掉 blur(0.3px)（推測粉紅雜邊來源）；出口曲線參數化 wh.u1/pre/pow（齒輪「黑洞｜白洞出口」）
  - 宇宙左上面板：三角形在標題左邊；收合時色標分頁不顯示
  - 黑洞貼邊（離宇宙邊界 < RA）時行星不打彈弓：純引力＋吃掉橫向速度掉進核心（_lhSpBhPull o.eat），吞掉後從離黑洞最遠的邊界重生、速度 0、rt0 歸零＝老爺車起步；恆星照舊彈弓（**沒實測**）
  - 引力彈弓修正：①在黑洞座標系算（_lhSpBhPull 包 _lhSpBhPullRel，H.vx/vy＝黑洞沿邊／飄回的速度，拖／甩時 0）②被抓住期間回家彈簧暫停（bhE.cap，物理分支同 esc/eat）——舊版彈簧跟引力在範圍裡打平＝堆在那圈 ③最近點不再限 0.6R 內 ④拖走／釘住清 bhE。測試 word-space.spec「引力彈弓一定逃出範圍」
  - 恆星氣流變粗但柔（_lhSpBhStreams strand 的 G.big）：寬度 ×bh.stW（1.6）、中段收得慢、霧外再一圈大淡柔光、輝光三層由窄到寬疊、旁邊 bh.stFib（4）根細纖維、亮點多一倍；柔化 bh.stSoft（1）。齒輪「黑洞」組 #恆星氣流（**沒看過實際畫面**）
  - 本地快轉鈕（齒輪右邊 ⏭，.ws-skip）：_lhSpFinishFx＋星系 gDoneT＋_lhSp.bhSkip→黑洞 born 往前推 bh.form 秒＝直接長好。測試 word-space.spec「本地快轉鈕」
  - 修：貼邊吞噬（o.eat）那段在 gA 定義前就用到 → 一觸發就報錯；已搬到 vEnd 後面
  - **底部空白真正原因**（Andy 截圖：一開正常、輸入框聚焦再收鍵盤才出現）：iOS 主畫面 Web App 鍵盤 bug，innerHeight/100dvh 縮一截不恢復。js/layout.js _lhViewportHeal：失焦 140ms 後若比記錄的最高矮 >4px → body display:none 再放回逼重量（保留捲動位置）。只在 standalone＋觸控。待 Andy 實機確認；?vp 量測視窗確認後可刪
  - **引力回到 0.98.40 手感**（Andy：昨天的參數邊緣很緩慢被吸，今天超容易被吸）：拿掉 bhE.cap（被抓時暫停彈簧）；黑洞座標系只用在「已甩出去」那段；貼邊吞改成「到了彈弓那一刻（真的繞過黑洞）才改吞」（o.edge→E.eat），不再整個範圍都加強吸；老爺車起步只在放手（拖曳 pointerup）和被吞重生時（rt0）。_lhSpBhPullRel 靠近段跟 HEAD 逐字一致
  - 修：來回縮放殘影殘留——縮放方向反轉（_lhSp.zFlipT）時，反轉前的縮放光帶（trl、正在收的 trRet，g＝B）都在 trail.flip 毫秒內淡掉。實測：放大→停→急縮，0.4 秒後舊殘影 0 條
  - 恆星回家等速 bh.home＝5（程式＋sp-tune-defaults.js＋REV），拿掉「遠的時候更快」
  - 星座線不受黑洞影響（拿掉重力透鏡，一律直線）
  - 恆星氣流接光暈：起點往光暈裡退 bh.stBack（0.35×光暈半徑）、源頭淡入 bh.stFade（0.08）
  - 爆食光圈滑桿：bh.enUp／enDown（點亮、冷卻秒）、enR（極限半徑，核心×8）、enBright、enSoft
  - 拖詞到黑洞上方＝反魚眼：從黑洞半徑 bh.shrinkR（2.5）倍開始縮，進到半徑一半內字寬＝黑洞直徑 0.8 倍（實測 7 倍→0.8），跟放大鏡同樣緩動
  - **恆星卡在引力範圍線上**（實機重現：黑洞拖到宇宙中心）三個原因都修：①甩出去那段引力把方向拗成沿著圓圈走→往外分量至少 6 成 ②勉強逃出界就被摩擦煞停在線外、還把那裡當新家→剛逃出（bhE.out）的在 1.3 倍範圍內往外至少 bh.speed，出 1.3 倍才落腳 ③走回家踩進範圍時速度歸零（撞牆感）→帶著走路速度進去；範圍內被吸時摩擦只吃側向／往外
  - 齒輪最上面「一直顯示輔助線」開關（lh:spGuide）：開＝黑洞範圍＋宇宙邊界常駐；關＝拉黑洞滑桿／按住黑洞時暫時出現
- 第三輪（Andy 7 點＋彩蛋）：
  - 「光暈開始被吸」改看恆星光暈邊緣（_lhSpBhDrift words loop 的 dH＝距離－星系半徑×glow.starSize）：光暈變淡、恆星氣流起點都用 dH
  - 白洞出口新滑桿 wh.t25（放大到 2.5 倍要幾秒，預設 1）：前段改 x^q 起步凝滯（_lhSpVoid 出口 grow）；sp-tune-defaults.js wh 加 t25
  - 輔助線拆兩個勾選：「黑洞範圍」lh:spGuide、「宇宙邊界」lh:spGuideE（safety.js 已登記；_lhSp.guideBh／guideEdge）
  - 星際穿越：黑洞（DOM）跟畫布同一個中心放大（translate＋scale 動畫），換內容時藏起來（_lhSpWarp）
  - 黑洞白洞來回殘影 bug（截圖檔找不到，照推測修）：①時間放慢會把穿越、白洞出口的動畫也放慢 → 穿越／虛無中一律正常速度（_lhSpFrame tran）②進虛無清 bhHov（黑洞藏起來後收不到 pointerleave）③進虛無先清掉上一輪白洞出口「背景轉透明」的殘留動畫。實測來回 3 輪：虛無背景全黑、時間 k＝1
  - 虛無裡也看得到齒輪、快轉、調參面板（panels.css ws-in-void 規則）
  - 恆星撞牆：實測回家踩進範圍會順順加速進去（沒有撞牆）；另抓到「剛逃出 out 記號＋撞宇宙邊界」會一直被推回邊界抖動 → 撞邊界時清 out
  - 彩蛋 _lhSpBhMood：hover 黑洞 5 秒淡定臉 → 20 秒暴怒 → 50 秒哭 → 110 秒「無聊」；變過臉後離開換回淡定臉留 3 秒（.ws-bh-face.stay）。**沒實測整段 110 秒**
  - 本地測試代號：標題「韻腳查詢器」後面小字（index.html #h1Build、js/word-space.js 開頭 LH_BUILD，只有本地、自動測試不顯示）；每輪換一個。目前：西瓜汁
  - 待討論：甩出後弧形滑行回家（目前是飄出 1.3 倍範圍→停→直線等速走回家）
- **第四輪（2026-11-19，代號 西瓜）：黑洞物理全部退回 0.98.40**（Andy：越改越複雜、bug 無從重現）
  - 退掉：彈弓改用黑洞座標系、往外分量 6 成、剛逃出維持往外飄（out）、範圍內摩擦只吃側向、回家帶速度進範圍、清繞過記號、等速回家（home 回「遠的更快」）、貼邊吞噬＋最遠邊界重生、老爺車起步（grab.easeT/easeP 滑桿也拿掉）、光暈外緣判定
  - _lhSpBhDrift、_lhSpBhPull 跟 0.98.40 逐字一致（只差快轉鈕、時鐘 _lhSpNow）；退之前的版本備份在 scratchpad ws-before-revert.js
  - 保留：時間放慢（A11）、所有畫面（氣流、爆食光圈、星座直線、拖詞縮小、穿越清黑洞、彩蛋）、介面（快轉、輔助線兩勾、虛空齒輪、白洞縮放／出口滑桿）、飛行中行星點擊加大
  - 待討論：Andy 梳理的根本問題＝「被吸→甩飛→又被拉回→再被吸」循環（行星被自己還在範圍裡的恆星拉回來）。先提案、確認後再動
- 代號 貓咪：scan 3 個舊失敗清掉（word-space 直接讀 localStorage→lhGet、lh:spTuneUI 補登記、吞錯 catch 拿掉；金鑰測試不再寫死鍵總數）；彈弓測試改成只驗黑洞不動（0.98.40 物理）
- 代號 玫瑰花：黑洞大小 bh.size 改成「直徑＝宇宙半徑的 %」（預設 1.4，REV +1；_lhSpBhDrift 的 Hs 拿掉 T.size 下限、搬到 r 前面）。核心、引力範圍（核心×range）、引力都跟著宇宙縮放：實測引力範圍約宇宙半徑 35～55%（原本小宇宙 2625 蓋過整個宇宙）
- 代號 鳳梨：黑洞所有距離／速度都改成宇宙半徑 %（_lhSpBhDrift 的 U＝Hs/100，bhW.u 帶給引力函式）：bh.speed 0.7%/s（出口速度＝1～2 倍，_lhSpBhPull vEnd）、bh.back 0.35%/s、bh.home 1.2%/s（遠的更快照舊）、bh.wob 0.14%、黑洞停下判定 1%/s、星星停下門檻 0.12%/s。REV 都 +1，sp-tune-defaults.js 同步。換算基準＝400 詞宇宙（半徑約 5000、鏡頭 0.29 倍），大宇宙手感不變。保留畫面 px：ring、dropPx、lens.px/extra/r、甩黑洞最快 3000px/s
- **代號 保齡球瓶（2026-11-19）：新黑洞引擎**（Andy 規格，預設就是新版）
  - 對照：齒輪最上面「切到 0.98.40 黑洞對照」→ lh:spPhys＝0.98.40，js/space-pick.js 改載 legacy/word-space-0.98.40.js＋legacy/sp-tune-defaults-0.98.40.js（git 0.98.40 原檔，調參存 lh:spTune40）；右下角鈕切回。index.html 只引用 space-pick.js（split-tags 測試已更新）
  - 引力 _lhSpBhG：a×(1−d/R)^b（黑洞半徑／秒²）、範圍內速度上限 gmax、核心＝吞；進過魚眼範圍且到上限 8 成＝fast，離開範圍套反阻尼 bh.anti，其他路過套甩動煞車 bh.brake
  - 煞車 _lhSpBrakeOf／_lhSpBrakeW：離宇宙邊界最遠距離 × % ＝煞停的路，直線等減速；黑洞、恆星、行星（煞停後彈簧才接手）、流星共用；放手甩動、離開範圍時設定
  - 被吞 _lhSpReborn：離黑洞 1.5 個範圍以外、最空曠處淡入（reT 2 秒）；恆星整團搬家（_lhSpSettle），行星留原地自己飛去找
  - 邊界：飛出去的在畫面外才換邊（_lhSpBhDrift w.outB），出現點在畫面裡就往外推到畫面外再飛進來；邊界外不煞車、保底速度 _lhSpOutMin。黑洞甩出去等減速、可出界，停下後照 bh.back 飄回邊上
  - 代號 西瓜汁：外觀 bh.size＝縮放 100%（_lhSpZ100，剛進宇宙對好的縮放）時直徑 px（預設 60），核心＝它的倍數；實測 2～400 詞黑洞都 60px、範圍 30～31%。宇宙邊界滑桿 bh.margin 改 −0.2～0.4（步 0.005），預設 0.1（REV 2）
  - 代號 草莓（Andy：範圍要每個宇宙一樣）：範圍、引力全部改宇宙半徑 %（U）：range 40／absorb 22／scatR 11／lensR 9，ga 450 %/s²、gmax 65 %/s（bhW.u）。實測 2／30／120／400 詞＝引力範圍是平均宇宙半徑的 34／29／34／35%
  - 瓦解：dW、stSoft、dFib、dStarB、dStarFib、dOff；光暈往黑洞那側拉長偏移加強（和星塵接成一體）。吸食：bhEat 0→1（eSpd 每秒膨脹 %），黑洞外觀×eMaxB^e、光圈×eMaxR^e（重疊 eOver%）、光暈 eGlow／eGlowB；恆星縮水 shr（eStar×該處相對引力），併進 w.kb
  - 互動：hover 不再放慢（彩蛋照舊）；拖詞縮小固定 2.5 倍黑洞半徑開始
  - 拿掉：彈弓、冷卻、bhH0 走回家、wob、fric、grav/starM/cometM/curve、home、stW/stFib/stBack/stFade、爆食光圈組、shrinkR、lens.r
  - **沒實機看過畫面**：星塵新參數、光圈光暈、恆星縮水、重生淡入
  - 代號 芒果冰（2026-11-20，**沒實機看過**，js/word-space.js）：
    ①行星被吞：自己恆星周圍半徑＝恆星光暈直徑（2×cl.r×glow.starSize）整圈在引力範圍外 → 就在那圈裡重生（_lhSpReborn），否則照舊找遠處
    ②齒輪 bh.gmax 滑桿 0～200
    ③恆星被吞：自己的行星照原本速度繼續滑（_lhSpBhDrift 記 lvx/lvy），等恆星完全成形（o.reW＝gather 曲線 full 秒）後，回家彈簧 3 秒內從 0 長到全力（行星彈簧那段 rw）
    ④重生改走混沌凝聚時間軸（_lhSpFrame 新增 w.reT 分支：恆星照 starTo／focus／heatFocus，行星照 fadeTo／fadeMs）；舊 2 秒淡入只剩非第 5 級。_lhSpGatherCurve 多 full（99%）
    ⑤恆星光暈：光暈邊緣碰到 absorb 圈才開始淡，線性到魚眼範圍一半（RL/2）才全透明；拿掉 stK 另外兩道變暗（aE、sk 的 ×0.55），只留往黑洞拉長
    ⑥甩出宇宙邊界（飛到畫面外）＝不再換邊飛回，直接 _lhSpReborn 在宇宙內混沌凝聚；舊換邊碼備份 scratchpad/edge-wrap-old.js
    ⑦（已被⑫取代）珍珠奶茶的整個宇宙放慢觸發已拿掉
    ⑧代號 蘿蔔糕：宇宙大小改成 _lhSpHs()＝最遠兩顆行星（軌道位置，32 方向極點近似）距離 × bh.uK（1.2～5，預設 1.35＝宇宙直徑），_lhSpU 與 _lhSpBhDrift 共用；詞數變才重算（_lhSp.uDc）。bh.margin 滑桿換成 bh.uK（margin 留著沒用）
    ⑨代號 肉圓：宇宙邊界外純慣性（拿掉 _lhSpOutMin 保底加速）；幾乎停在邊界外（<0.05%/s）也直接重生。拖畫面／縮放夾住：_lhSpApplyView 裡 px、py 限 ±半個視窗＝宇宙中心一定在視窗內
    ⑩代號 蚵仔煎：行星星塵亮度曲線 k^1.5→k^0.75（細繩）、k^1.1→k^0.5（霧），一跨進 absorb 圈就看得到（_lhSpBhStreams 行星段）
    ⑪代號 豆花：黑洞魚眼改甜甜圈（_lhSpFrame lens()，DK.ring 有值才走；游標放大鏡不變）：外緣→ring 圈照 curve 放大到 px，往內 smoothstep 縮到 inPx；新滑桿 bh.lens.ring（0.5）、bh.lens.inPx（6）。推開沒改
    ⑫代號 愛玉：局部時間放慢——只有甜甜圈最大那圈（RL×bh.lens.ring）以內的星星 w.tk 漸變到 1/bh.slow（bh.slowT 秒），位置積分與引力 dt 都 ×tk（_lhSpBhDrift tkTo、_lhSpFrame 兩處 fx 積分、流星）；整個宇宙放慢只剩拖黑洞／拖詞到上方
    ⑬代號 仙草：事件視界統一（_lhSpHzQ）：bh.lens.ring 改名「事件視界」（魚眼半徑比例，0.5）。魚眼外緣→視界：字照 curve 放大到 px、w.tk 1→1/bh.slow；視界→中心：字 smoothstep 縮到 inPx、tk 還原 1。tk 純照距離（拿掉局部 slowT 漸變）。進過視界 bhE.trap：_lhSpBhG 吃掉往外速度＝逃不出（流星被吞時清）
    ⑭代號 杏仁豆腐：①視界內逃回去的原因＝速度大、半徑小，直線一步就往外飄（二階項），只砍往外速度不夠 → 進過視界的半徑只能變小且每秒縮 ≥3 成×tk（bhE.dm，_lhSpBhDrift 引力後、流星同樣）②「事件視界」滑桿搬到範圍那組（lensR 下面）③輔助線：魚眼範圍畫甜甜圈漸層（亮度＝_lhSpHzQ）＋白色「事件視界」圈
    ⑮代號 紅豆餅：①行星重生：恆星（光暈）直徑×bh.reOut（1.5）那圈在引力範圍外 → 直徑×reIn（0.3）～reOut 圈之間面積均勻隨機（新滑桿在範圍組）②黑洞推開跟甜甜圈同曲線：G(x)=x(1+D·q)，從外往內取 min 保證不交錯（_lhSpHzPush 查表）；游標放大鏡推開不變
    ⑯代號 雞蛋糕：①先縮小的原因＝恆星吸食縮水（eStar／shr）從 absorb 圈就開始 → 改成只在事件視界內縮 ②甜甜圈內側改 (x/hz)^lens.inCurve（1.5），新滑桿；外側 curve 改名「甜甜圈外側曲線」、下限 0.25。漸層輔助線、推開跟著變
    ⑰代號 車輪餅：逃逸（bhE.fast→離開引力範圍套 bh.anti）改成「經過散架範圍以內、事件視界以外」那圈（拿掉進魚眼＋速度 8 成）；bhW 多 s（RS）、z（視界）；測試 H 同步
    ⑱代號 豬血糕：齒輪面板重整成六大類 星系／恆星／行星／黑洞／白洞／互動（LH_SP_TUNE_ROWS 重寫，滑桿一個沒少；混沌凝聚拆成星系物理＋恆星／行星凝聚浮現；黑洞拆外觀／範圍／引力／魚眼甜甜圈／時間／瓦解／吸食；uK→星系｜宇宙、brake→互動｜甩動、reIn/Out→行星｜被吞重生）；小段標題點了收合（.ws-tune-sub.fold、row.ws-fold，css/panels.css）。改前備份 scratchpad/ws-before-panel.js；測試組名清單同步
    ⑲代號 大腸包小腸：被吞重生的行星也用 reW（＝凝聚曲線 end 秒後）才開始被恆星拉；等待期間目的地速度 ovx 也 ×rw 漸變＝原地不滑。另：大小恆星吸速實測相同；「大恆星不動」根因＝gb 7.4 外圍半圈引力≈0＋範圍內關掉漫遊，建議先降 gb（Andy 決定中）
    ⑳代號 刈包：面板改兩層——大類 → 有顏色的小段（每段一個 details.ws-tune-g，summary.ws-tune-h.ws-tune-hc 帶顏色，一開始收起來；一組多段＝「組名・段名」）。拿掉豬血糕那版的小段 JS 收合；測試清單同步（48 段）
    ㉑代號 潤餅：0.98.40 對照的切回鈕（space-pick.js .lh-phys-back）本來就在右下角但太小不顯眼 → 改紅底大字；齒輪切換鈕文字註明會重新載入、右下角紅鈕切回
    ㉒代號 筒仔米糕：面板第二層＝一組一個區塊（組名），'#' 小段只決定滑桿左邊色線、不再分段、不再「組名・段名」（Andy：不要擅自多分類）
    - 限制：重生的行星位置走一般回家彈簧（沒套凝聚彈簧 gk，避免動到整團凝聚進度），只有透明＋模糊照凝聚
- 測試：tour/layout/songs-*/split-tags/word-space 依新設計更新；截圖基準已更新。既有失敗（原版就有）：scan 3 個、line-audit、sections-audit、style 4 個

## 0.98.40（2026-11-18 已 push）
- 白洞出口第五版：DUR 3.12 秒、五次方衝刺，約 1/4 螢幕面積起到回宇宙 <0.5 秒（白光 0.3 秒）
- 輔助線（黑洞範圍、宇宙邊界、按住黑洞、拉滑桿）只在 localhost 畫（LH_SP_LOCAL）
- 修（瞬間大亮的真正原因）：排隊沒畫到的行星麵條還留著舊 stG，散架時全部同時斷→22 截殘煙一起冒出；沒畫到的清掉 stG，殘煙上限 24→12
- 修（真正原因）：恆星光暈吸乾後又大亮＝星系霧流源頭（最濃、最寬、同一張光暈圖）疊在恆星身上；霧流柔光改成源頭淡入（u/0.22，行星 u/0.35）
- 白洞出口第四版：不轉黑，一路白到蓋滿（2.82 秒），白光閃 0.5 秒（opacity (1−w)^2.2）淡掉，蓋滿時底下已換成宇宙（_lhSpVoid 出口段）
- 修：恆星進散架範圍光暈淡掉後又突然全亮——其實是星系霧流（靠近淡、甩開又亮）；改成恆星散架（cl.held）或被甩出（bhS.bhE.esc）＝霧流目標 0 只收不亮；太近不畫時清掉 stG（不留亮的殘煙）
- 麵條第五輪：①恆星光暈被吸時整團變淡（×1−0.6 stK）、往黑洞偏 0.3R、拉長 1.45 倍、日冕等也 ×1−0.5 stK ②星系霧流太靠近黑洞（散架範圍）時越近越淡、寬度不超過長度 ③行星點綴（G.soft）：靠行星那端柔光更大更淡、細繩尾端透明 ④stL 改在畫的時候才長（排隊沒畫到的歸零），輪到時從源頭慢慢伸 ⑤被甩到宇宙邊界換邊：出口從家方向往兩邊找第一個離黑洞 >1.5 範圍的邊。備份 scratchpad/word-space.noodle-v5.js
- 星系光暈霧流：寬度＝光暈圓（cl.r）與黃圈重疊的弦長×0.85，起點＝重疊那塊中間，亮度×重疊比例（只擦邊＝窄淡）；大張柔光間距 0.42、每條最多 70 張
- 麵條主角改成「恆星那整團光暈」：每個星系光暈邊緣（中心距−0.6×cl.r）進黃圈就從面向黑洞那側拉一條寬約 1.3×光暈半徑的大霧流（恆星顏色，cl.stK／stL／stG，最多 6 條）；恆星本身不再當麵條源；行星麵條亮度上限 0.35、最多 8 條＝點綴。備份 scratchpad/word-space.noodle-v4.js
- 麵條霧第四版：實心帶子（硬邊、像色帶）→ 沿路蓋星星光暈那張柔光圖（_lhSpGlowImg，間距 0.28×大小、最多 110 張），越往黑洞越小越淡；恆星濃度也照距離（一進黃圈就開始），不等光暈被吸光
- 恆星回家：改成往「被拉走前的位置」cl.bhH0 走（舊版只往中心走回原本半徑、速度＝bh.speed 太弱），速度 max(bh.home 新滑桿預設 60, 剩餘距離×0.12)／秒
- 麵條前段的霧加回來：行星濃度 k 開根號；霧另用 bh＝亮度×k^1.1×(0.45＋0.55×大小)（細繩仍 k^1.5×大小）；霧寬最少 12px、照縮放開根號；霧漸層 0.3/0.65/1 三段
- 麵條裡流動的亮點：從中段才開始、長度約 1/3、透明度 ×0.4、線寬 0.8～1.4
- 麵條長出來變慢：新滑桿 `bh.stGrow`（預設 4 秒，濃度 3/stGrow 每秒、伸長 0.45×stGrow 秒），亮度用 k^1.8（前段幾乎透明）
- 麵條斷掉＝殘煙：先從亮變稀疏（stK 以 2.5/s 收，約 0.5 秒），淡到 0.2／太遠／換邊就 `_lhSpStBreak`：最後的形狀（w.stG）存進 `_lhSp.bhRem`（最多 24），1.3 秒內尾端沿原路越來越快被吸進去、越短越稀疏（strand 只畫 uLo～uM）。`_lhSpBhStreams` 重構成 strand()。備份 scratchpad/word-space.noodle-v3.js
- 修：星星被甩到宇宙邊界換邊時麵條拉成超長線——換邊當下 stK／stL 歸零，離黑洞超過 1.2 個範圍也當場斷
- 修：流星照方形 bound 出界（會飛出紫線很遠）→ 改照變形蟲邊界（_lhSp.bhShape×bhK）出界、從那一邊的紫線上進場
- 引力彈弓第三版（沒有排斥力）：過最近點後引力照常拉回＝減速，速度每格照能量守恆給（Wto 積分），到範圍邊界剩 vEnd＝黑洞漫遊速度 bh.speed 的 1～2 倍（每趟隨機，E.vE）慢慢飄離；往外飛那段暫停恆星摩擦、行星彈簧（physics 看 bhE.esc）；逃逸標記改在 _lhSpBhDrift 範圍外清（舊版清不掉＝卡在膜上）；範圍邊界引力最少 2 成（舊版邊界 0 引力＝黏在膜上）。實測出口速度 0.09～0.1／恆星 0.35。舊推力版備份 scratchpad/word-space.esc-push.js
- 麵條流：濃度約 1.5 秒培養、0.9 秒從源頭伸向黑洞（w.stK／w.stL）；亮度×星星大小（恆星 1、行星 0.15～0.6）；每條形狀隨機（繞圈數、彎度、中段鼓）；大家同一個旋轉方向（_lhSp.bhSpin）＝越近越匯聚
- 修：引力範圍那圈把星星頂在外面——「過最近點＝甩出」只有真的進到 6 成半徑內過才算（`_lhSpBhPull` E.pk）；被甩出／冷卻中的麵條 0.25 秒收掉不牽絲（`w.stK` 平滑）
- 修：拖過黑洞後不再繞邊——back 到達判定沒扣繞邊晃動（wob 40px 的目標一直晃，0.5px/s 永遠追不到 1.5px）；改成 1.5＋wob 就算到，接上繞邊時 1.5 秒平滑（`B.ease`）
- 修：拖過的恆星停在黑洞範圍裡不動——拖詞時 bhE 歸零；冷卻中 `_lhSpBhDrift` 迴圈直接跳過（不設 free／bhIn，才能落腳）
- 麵條流第三版（`_lhSpBhStreams`）：霧／輝光改整條帶子一次填（ribbon），濃淡用以黑洞為中心的放射漸層＝無接縫（舊版圓頭線段疊成光斑）；亮度上限＝源頭本身亮度×被吸程度；恆星寬度 2.4→1.4、行星 1.1→0.8；流動改 16 顆亮點越近越快越長。黑洞熱光能量上限 4，超過 1.2 加一層大而柔的外暈。備份 scratchpad/word-space.noodle-v2.js
- 彈弓逃逸加強：甩出去後往外速度不足就補到「每秒 0.6 個範圍」（恆星摩擦大會停在範圍裡）；冷卻每甩一次加倍（1.5→3→6…，最多 ×32），離黑洞 1.5 個範圍外歸零；冷卻中不畫麵條。實測恆星 3 秒內逃出、之後不再回來
- 麵條流能量累積：霧越往後越淡、細繩＋輝光越往後越亮越白；匯聚熱光 `_lhSp.bhEn` 累積（約 2 秒滿、1.5 秒退，上限 3）
- 引力彈弓逃逸：`_lhSpBhPull` 用 `o.e`（w.bhE）記狀態——靠近時吸，過最近點就放掉引力直到離開範圍，離開後 1.5 秒內不再吸（流星同）。實測 12 秒內最多繞黑洞 0.48 圈
- 本地暫時常駐黑洞範圍輔助線（`_lhSpBhGuideDraw` 的 `always`，平常 55% 淡、黑洞不變透明；拉滑桿／按住時全亮＋黑洞半透明）。調完記得關
- 麵條流加「亮帶一波波往黑洞推」（pulse：ψ＝4u^0.75，越後段越快），霧和細芯都跟著起伏；沙改 1.5px、更亮。實測 9 條流 16.6ms/格
- 第 5 級黑洞改版：拿掉顆粒橡皮擦／扭環（Andy：像手電筒、沒方向），改「麵條潮汐流」`_lhSpBhStreams`（畫在字底下）：源頭寬霧→細亮芯（後段轉白熱）→繞 2.8 弧度捲進去；28 顆細沙沿流加速、由散到收；匯聚處熱光。源頭 `_lhSp.bhSrc`（_lhSpBhDrift 收集，最多 14 條）。煙霧／光帶回到平滑淡出。舊版備份 scratchpad/word-space.sand-v1.js。實測 16.7ms/格
- 白洞出口 3.2 秒：前 60% 只放大到 1.6 倍（慢慢爬），之後三次方猛衝，0.88 蓋滿；0.62→0.84 由白轉黑（`_lhSpVoid` 出口段 grow()）
- 流星：改走純引力（`_lhSpBhPull` 的 o.fall，不打彈珠台、不擋核心），新滑桿 `bh.cometM`（預設 3）；掉進核心＝被吞，閒置 15.5×gather.dur ＋ 0～bh.form 秒，從離黑洞最遠的那一邊重生（`w.cmFar`）。已驗：吞掉、閒置、far
- 第 5 級黑洞「細沙瓦解＋漏斗」第一階段（殘影、煙霧、光暈）：`LH_SP_LV[5].sand`；`_lhSpGrain`（顆粒橡皮擦圖）、`_lhSpSwirl`（光帶：切環扭轉，模糊前）、`_lhSpSwirlBlend`（煙霧：無接縫混合扭轉，每格累積）、`_lhSpGrainErase`（模糊後擦）；恆星光暈朝黑洞拉出細長尾巴。範圍用 Q.a（光暈開始被吸）。第 4 級以下維持平滑淡出。實測每格耗時開關差 <1ms
- 第二階段待做：星座線、背景落字
- 修正 handoff 誤記：「第四集」其實是「等級四」
- 引力範圍滑桿上限 30→200
- 待確認：等級五「細沙瓦解＋漏斗沙流」（殘影、光暈、星座線、背景落字）；等級四維持透明遮罩。已提方案（兩階段、沙粒上限 600），等 Andy 點頭
- 白洞：1.125→0.75rem；出口動畫放大改 1+(C−1)(u/F0)⁴（前慢後猛，F0 剛好蓋滿）、u 0.3→0.7 由白轉黑（`_lhSpVoid` 出口段）
- 黑洞：引力強度上限 5→100；新滑桿 `bh.absorb`（光暈開始被吸，預設 0.45）；恆星散架範圍跟魚眼脫鉤＝光暈範圍的一半（至少核心 1.3 倍）；輔助線多一圈橘色「恆星散架」
- 修：換平行宇宙黑洞沒重置——`_lhSpShow` 換批/換查詢時重置 bh、bhShape；凝聚過的宇宙切回來還原它自己的黑洞（存進 pgCache）
- 本地按住黑洞也畫輔助線（`_lhSpBhGuideDraw` 開頭，`LH_SP_TUNE_UI && _lhSp.bhD`）
- 被甩的星星穿越宇宙邊界：改從「自己家方向」的邊出來（至少離衝出點 60°），不再正對面（`_lhSpBhDrift` bhF 換邊段）
- 恆星跟行星同範圍就被黑洞吸，引力打折 `bh.starM`（預設 0.2，新滑桿）；整團跟著走，進魚眼範圍才散架（已驗 250px 被拉 15px 不散）
- 被拉走的恆星停下後以 `bh.speed` 往宇宙中心走，回到原本離中心的距離就停（`cl.bhR0`／`cl.bhS`，`_lhSpBhDrift` 開頭迴圈）
- 淡定臉 hover 5 秒才出現（`.ws-bh-face` transition-delay）
- 黑洞光環放大時變粗修正：`--bh-band` 柔邊改照 --bh-t 比例（原本固定 4%／98%）、JS 粗細 % 下限 2→0.05（css/panels.css、`_lhSpBhDrift`）
- 齒輪面板開著時描出宇宙（變形蟲）邊界紫色虛線（`_lhSpBhGuideDraw`）；宇宙放大：`bh.margin` 0.05→0.4（程式預設＋sp-tune-defaults.js＋REV），滑桿上限 1.5、改名「宇宙邊界離星系群外緣多遠」
- 調黑洞滑桿（bh.*）時畫輔助線 2 秒：引力範圍／光暈開始被吸／魚眼（恆星散架）／核心，黑洞本體暫時 30% 透明（`_lhSpBhGuideDraw`，`.ws-bh.guide`）
- 黑洞 hover：拿掉 tooltip（aria-label 只剩「黑洞」），只淡入表情 ˊ_>ˋ（`.ws-bh-face`，css/panels.css）；放逐提示改「已將冷僻詞放逐虛空 ^_^」（仍只第一次）
- 宇宙裡背景飄字淡度 0.28→0.35（js/bgfx.js `_lhBgFaint`）
- 被甩的星星撞宇宙邊界從對面出來：速度剩 1/8、方向轉向自己的家（`_lhSpBhDrift` 的 bhF 換邊段；已驗 800→~110、方向對準家）
- 根目錄新增 `開後台.command`（開線上後台）、`本地測試.command`（port 4311 起伺服器、開 VS Code、網址複製到剪貼簿＋開瀏覽器）
- 黑洞魚眼：`js/word-space.js` physics 的 `lens()` 共用滑鼠/黑洞，`bh.lens` 預設照抄滑鼠；面板黑洞組新增「#魚眼」6 條滑桿
- 恆星散架門檻：恆星進入黑洞魚眼範圍（`bh.lens.r`×成長度）才散架（已驗：180px 不散、70px 散）
- 被吸掉的光暈離開後依面板 `litGlowDur`（預設 8 秒）重建
- 待辦（第四集）：殘影/光暈被吸時的「麵條化」漏斗拉長效果，目前維持透明遮罩
- 黑洞對所有人開放＝「放逐虛空」：使用者丟進黑洞 → lh:voidWords（這個瀏覽器全部專案共用，存 {w,z,p}）＋從 wordlistData 拿掉（即時）＋匿名回報 postFeedbackRaw({type:'word-report', reportType:'極度冷僻', note:'黑洞'})，同一個詞只送一次（lh:voidSent）；第一次 toast「冷僻詞已放逐虛空」（lh:voidHinted）。虛空顯示自己的詞，白洞救回＝從名單拿掉、放回 wordlistData。js/wordlist.js applyWordlistOverrides 最後套用使用者名單。本地開發者（LH_SP_DEV）照舊改官方名單；lh:spUserMode＝1 讓本地也走使用者模式。safety.js 登記 4 個新鍵
- 偏好設定 → 查詢與詞庫最底下「黑洞」區：只顯示「已放逐 N 個詞」＋實心紅色「還原詞庫」（lhAsk 確認），index.html #voidWordsSection、css .void-*
- 白洞出口 v2：總長 1.6 秒，放大照倍率次方（u²）先慢後快，3.5 倍對角線→到 78% 時已蓋滿畫面；之後白洞變透明、虛空底色淡掉，宇宙＋背景飄字從出口透出來（不再整片亮白）
- 驗證：使用者模式整套流程（丟→名單＋回報＋提示、官方檔不動、虛空救回）、偏好設定數字、出口三格截圖；相關 10 個測試檔 86 項全過
- 黑洞成形：等混沌凝聚完成（每個還在聚的星系都有 gDoneT，跟恆星光芒同一個判定；非凝聚等級直接開始）才從一個點長大，bh.form 秒（預設 30）長到設定大小（smoothstep），核心／範圍／引力跟著大小一起長；成形前 visibility hidden、沒有引力、丟不進去。實測：約 17 秒凝聚完成才出現
- 黑洞光環粗細 bh.ring＝固定畫面 px（1～40，預設 7）：黑洞本體跟著縮放，環永遠一樣粗——JS 每格換算成半徑的 %（--bh-t，夾 2～90），CSS 的黑色中心、光帶遮罩、底光用 calc 跟著算
- 從虛無回宇宙不再星際穿越：白洞放大到蓋滿畫面（0.95 秒、越放越快），整片白時先讓宇宙和介面回來，白再 0.65 秒淡掉（_lhSpVoid(false)；.ws-void.ws-out 途中不能點；減少動態直接切）。進黑洞照樣星際穿越
- 黑洞吸背景飄字：word-space.js 每格寫 window.__lhBgSink（視窗座標 x、y、核心 r、範圍 R、時間 t）；bgfx.js _lhBgDraw 讀它（0.2 秒沒更新＝無黑洞），範圍內的字螺旋吸入、越近越快、縮小變淡（f.sink），掉進核心就重生。實測大黑洞放中間 8 秒吞 20／48 個
- 黑洞造型 v3（參考 Anytype 開場）：全黑中心＋細柔暗玫瑰光環＋細顆粒，兩層 conic 光一順一逆慢轉＝亮處沿環流動；無吸積盤。css/panels.css .ws-bh（::before／::after＋--bh-band 遮罩）；core 預設 0.68（＝看起來全黑那片）
- 黑洞引力 v3「彈珠台」：_lhSpBhPull（行星、恆星、流星共用）——吸引（grav×120×Rc³/d²，離開時剩 4 成＝帶著加速飛走）＋往內速度照 bh.curve 轉成切線（集中在核心附近，只轉向不減速），1.25 核心保險線貼著滑過。實測正面衝：curve 6 最近 1.38 核心、速度 ×3.6；curve 15 → 2.68、×2.4。恆星被拉＝free＋整團散架（bhIn 期間不 settle）。被拉過的（bhF）衝出變形蟲邊界從對面回來；落地／settle 清 bhF
- 黑洞吸掉：煙霧層（每格 destination-out 漸層）、光帶層（模糊前擦掉）、恆星光暈／日冕／熱浪／光芒＋流星光暈（w.bhA，越近越淡；字不受影響）；星座線重力透鏡（r→(r＋√(r²＋4E²))÷2，E＝1.6 核心，範圍邊緣接回）
- 飄回邊緣嚴格照 bh.back 等速（拿掉「距離 1/4」加速、目標點不再跟著邊跑），最小 0.5。實測 0.5→0.5、20→20.09 px/s
- 彩蛋：宇宙畫布邊界改成隨機變形蟲形狀（_lhSpAmoeba：r(θ)＝1＋2～5 瓣起伏，720 點＋累計弧長等速走；面積＝原方形 1～1.5 倍；每次進宇宙重抽，_lhSp.bhShape）。黑洞沿它繞、甩出去碰到它反彈（_lhSpAmoebaR 查該方向的邊）、飄回找它最近的點。實測繞邊時離邊 0.995～0.997（內外晃）、全力甩最遠到 0.973
- 雙擊宇宙空白：除了取消選取，也關掉骰子／AI 星座模式（_lhSp.mode＝null、按鈕熄、星座留著，再按按鈕回來）。js/word-space.js 空白雙擊（pointerup end）
- 黑洞 v3（_lhSpBhDrift 重寫，宇宙座標）：大小用宇宙單位（bh.size 80 ≈ 50 詞星系的恆星，跟著縮放）；沿星系群外緣（bound÷1.25×(1+margin)）的方形繞，起點隨機（關宇宙時 _lhSp.bh＝null 重抽），剛進宇宙多半不在畫面裡；拖／甩／停 1.5 秒後飄回最近的邊。引力：行星進範圍就被拉離軌道（free＋自己的彈簧拉回）、加速、核心附近轉切線甩出、1.3 核心半徑保險線；恆星 3 核心半徑內甩出＋整團散架；流星沿用飛行段引力（套 bh.grav／range）。實測橫越 34 詞星系：33 顆被拉、恆星被甩、最近 1.3 核心半徑
- 黑洞造型：全黑事件視界＋細光子環＋淡光暈＋斜的細吸積盤（後半被事件視界擋、左亮右暗），不再用主題色粗環（像貓眼）
- 齒輪面板重整：LH_SP_TUNE_ROWS 改成「大類｜組名」＋組內 '#小段|色票' 標題（_lhSpTuneTagC，同主題同色），外層 星系／恆星／互動／黑洞；流星、星座線的滑桿搬到對的組；「黑洞放大」改名「游標放大鏡」；新增黑洞組（大小、漫遊、引力 9 條）。_lhSpTuneAll() 取代舊的雙層迴圈
- 拖畫布光帶「最後幾點放慢」：trailC.tailN（5）、tailS（1 秒）。前面照原本時間吃到剩最後幾點，之後剩下的在「點數×秒」內等速吃完（頭因公轉微長也吃得掉；第一版照固定速度吃會永遠收不完，已修）。實測多約 4 秒
- 黑洞 v2：直徑 6rem；平常沿畫布四邊順時針漂（_lhSpBhDrift，每秒 9px，拖詞時停）；可拖、可甩（_lhSp.bh mode edge/drag/free/back，摩擦＋邊緣反彈，停 1.5 秒後慢慢飄回最近的邊）；碰到恆星＝甩出去＋整團散架重聚（_lhSpScatter，從拖恆星抽出來共用）；流星經過會被吸、加速、繞過再甩出（核心進不去，實測最近 2.15 核心半徑、轉 54～110°）
- 打雷 bug 修好（trailC.edge ≥ 0.4，長光帶收尾邊閃邊淡）：柔邊寬度＝E×全長，全長含第一段已吃掉的那截；每吃完一段拿掉，柔邊突然變窄＝整條亮一階（鋸齒）。C 改用「還看得到的長度」（Le − R）。量畫面固定點：舊 40 次跳亮 → 新 0 次。js/word-space.js band() 的 lenVis
- 開發者黑洞（只有 localhost，LH_SP_DEV）：左下角黑洞；拖詞進去＝_lhSpDropWord＋POST /__lh/void（tests/serve.mjs voidOp）寫進 data/wordlist-overrides.json removed＋data/void-words.json。點黑洞＝星際穿越進虛無（.ws-void 純黑、介面全藏），丟掉的詞灰灰的極慢漂流；拖到中間白洞＝救回（兩個檔都拿掉）、點白洞／Esc＝回宇宙。原始刪除名單備份 data/backup-0.96/（詞庫本體 wordlist-c*.json 不動）。⚠ removed 會跟著 push 上線
- 第 5 級切回凝聚過的平行宇宙不重跑混沌：_lhSpShow 離開時存 _lhSp.pgCache（詞、星系、縮放、XY），回來詞完全一樣才放回、全部直接完成；穿越動畫照播；lhWsClose 清掉
- 流星加入凝聚：_lhSpGatherCurve 模擬一顆普通行星的進度曲線，流星照同曲線兩倍速走透明＋對焦（實測行星 7.5 秒、流星 3.7 秒）
- 中小星系（16～30 詞）也繞宇宙中心漂移：roam.mid（預設 16，比小星系 34 慢），開新宇宙才生效
- 骰子／AI 星座的星沒導覽也快速閃（conF）；保留鍵 icon 改圖釘；恆星光暈亮度：舊寫法 3 倍以上被夾死，改成 3＝原本、往上照比例變亮，上限 12
- 色標分頁鈕縮短、變窄三分之一（3rem × 0.67rem），小圓角；手機橫放時左邊兩塊面板撞到上方那排 → 那排搬到下方（.ws-plow）
- 修好 tests/split-tags.spec.mjs（登記 sp-tune-defaults.js）
- 背景落字（第 4、5 級）改成橫向漂流：各自往左或往右慢飄、上下輕微起伏、慢自轉，從要飄過來的那一側進場。js/bgfx.js _lhBgNewFlake／_lhBgDraw
- 「先全亮又回頭跑模糊」真正病因（恆星）：舊條件「出生 1.5 秒內」一過、自己的行星還在排隊，恆星就跳出凝聚段＝全亮；行星一起飛又從 0 重來。改成行星排隊中（gWait）或凝聚開始過（gD0）都留在凝聚段；行星全落地（gF 停 0.6 秒）就標完成。偵測：47 顆恆星 6 次 → 0 次。js/word-space.js 恆星凝聚分支（~1597）
- 根治保險：凝聚中每顆詞（行星 w.gBD、恆星 w.gSF/gSC）的淡入、對焦只進不退（整團進度歸零時不再倒退；換出生才重算）
- 新滑桿 gather.dur「凝聚完成時間（倍）」：物理時間軸整段快轉／慢放（gs＝1/dur，軌跡比例不變）＋fadeMs、各 3 秒收尾一起縮放；光暈／光芒亮滿秒數沒跟著縮。實測 0.5 → 到 9 成時間砍半
- 齒輪面板第二層收納：外層 星系／互動／恆星（殘影公轉、凝聚 → 星系；縮放光帶、拖畫布 → 互動），組名去掉前綴。tests/word-space.spec.mjs 齒輪測試已跟著改
- LH_SP_TUNE_REV 加 gather.starTo：本地瀏覽器存的舊 0.15 不會蓋掉新的 0.4
- 凝聚中隨機有詞突然全亮（根治）：早一步降落的行星以前一落地就跳成全亮（實測 0.38→1）。現在落地後掛 gHold，繼續跟整團淡入＋對焦走完才放手；整團完成（gDoneT）後 3 秒補滿；20 秒保底。js/word-space.js 降落處（~1526）、凝聚透明分支（~1580）、_lhSpFinishFx 清 gHold
- 恆星透明→不透明改 0～40%：gather.starTo 0.4（word-space.js 預設＋sp-tune-defaults.js）
- 齒輪：localhost／127.0.0.1 自動出現，線上自動藏（LH_SP_TUNE_UI ~2872）。注意本地瀏覽器裡存過的調參值會再生效
- 多重宇宙滑桿面板高度壓到 2.5rem，跟骰子／AI 方塊一樣（css/panels.css .ws-ptop > .ws-pages）
- （空）本地要調宇宙美術：瀏覽器 localStorage 設 lh:spTuneUI＝1 就會出現齒輪（請 Claude 開）
- 待清：_lhSpWispImg、_lhSpSmTurb 沒在用；smC（煙被沖散）程式停用中（smOnG.C＝false）——確認不要再刪
- 已知：大星系仍有幾顆行星擺盪停不下來（已用卡住判定讓恆星／光芒照常完成）

## 0.98.30（2026-11-17，已 push）里程碑：宇宙特效定稿
- 煙霧系統（公轉／凝聚）、拖畫布光帶兩條吃尾巴規則、恆星凝聚（不透明 0→15%、對焦 0→80%＋最後 3 秒、熱浪 0→60% 且自己對焦 60→100%）、多重宇宙照字數排＋零頭合併＋篩選跳宇宙、星座留在自己的宇宙、導覽圖示、齒輪藏起來
- 細節見下面（原「本地測試中」逐條記錄）
- 恆星熱浪自己的對焦 w.gHeatF：gather.heatFocusFrom 0.6 → heatFocusTo 1（程式＋sp-tune-defaults＋滑桿）；整團判定完成後 3 秒補完；熱浪晃動放大也改看 gHeatF。實測 8 秒（60%）開始、17 秒清楚
- Andy 按「寫成預設」時瀏覽器 localStorage 還是舊值，蓋掉了恆星的新數字；已手動改回 sp-tune-defaults.js：starTo 0.15、litHeatFrom 0、litHeatTo 0.6、focusFrom 0、focusTo 0.8（其他照 Andy 寫的）。請 Andy 按一次「還原預設」清掉瀏覽器舊值
- 恆星熱浪對焦改成相鄰兩階交叉淡（跟本體 blit 同算法），舊版挑最近一階＝最後一刻輪廓突然變清楚
- 星座留在自己的宇宙：_lhSpShow 換批前把骰子／AI 星座用詞文字存進 _lhSp.conStore.pages[page]（同一 cfg.list），回來照文字重建＋還原 mode；換查詢清掉。修換宇宙後導覽列沒更新（建完詞就 _lhSpConSync）。實測換到第 2 批導覽列消失、回第 1 批星座原樣回來
- 恆星對焦：ease-out 撤回（回 fadeShape 曲線）；對焦 ≥90% 後改固定 3 秒收完（w.gF9T），整團判定完成的補完也 0.8→3 秒。實測 9.5 秒到 90%、12.5 秒完全清楚
- 恆星對焦曲線改 ease-out（1−(1−x)²，最後一段慢）；不透明、行星照舊用 fadeShape
- 星座導覽「更新」圖示換成雙方形循環箭頭（repeat 樣式）
- 恆星透明→不透明 0→15%（gather.starTo 0.15，程式＋sp-tune-defaults）
- 星座導覽：保留＝旗子、更新＝refresh、新增取消＝垃圾桶（_lhSpConDrop：丟掉目前骰子／AI 星座，已保留的詞不動），三顆包在 .ws-cn-mid，單一宇宙時跨骰子＋AI 底下兩格（css/panels.css）
- 恆星對焦 0→80%（focusTo 0.8）；色標面板（第二面板）預設收合（_lhSp.legOpen＝false）；中間開關鈕 .ws-legbtn 底色暗 32%（--legbtn-bg，不透明度不變）
- 恆星對焦試 0→100%（focusFrom 0，程式＋sp-tune-defaults）
- 恆星熱浪凝聚中晃得更兇：幅度 ×(1＋(gather.heatBoost−1)×(1−對焦))，預設 4 倍，對焦完回到 starfx.heat.amp（新滑桿）
- 恆星熱浪 0→60%（litHeatFrom 0，程式＋sp-tune-defaults）；恆星對焦三次方 ease-in 拿掉，回到 fadeShape 曲線
- 光帶錐形寬度上限＝頭端字寬（band() Lp/Rp 段 min(P[i].lw, b.lw)）：急速縮小時尾巴點記的是大字寬，舊版尾巴鼓成寬頭
- 恆星熱浪跟著對焦：熱浪兩張晃動小圖改用 w.gFocus 對應的模糊階（_lhSpBlurSpr），舊版一律清楚字＝凝聚 2～6 成時恆星看起來提早變清楚
- 凝聚卡在 8～9 成（幾顆一直擺盪）→ 卡住判斷：物理段每 1.5 秒看 cl.gP，過 75% 且前進不到 2% 就 cl.gStall＋直接標 cl.gDoneT（畫面外的恆星也標得到）；恆星對焦在完成後 0.8 秒平順補完（w.gFc0）。實測恆星確實到 60% 才開始對焦
- 拖畫布光帶規則①改「按部就班」：band() C 段 P.endT＝最後一次變長＋50÷kill 秒，每格吃 剩下長度÷剩下時間（不管多長都 5 秒吃完）；② 超出照舊加速吃。實測 150／400／1500px 停手後都約 5 秒吃完
- 鏡頭光帶只在這一格鏡頭真的有動才記點（_lhSp.camMv；camOn 是衰減速度，停手後 1～2 秒還亮，公轉被當成拖畫布一直延長光帶）
- 恆星對焦曲線改三次方 ease-in（前慢後快）；能量團試做已撤回
- 拖畫布光帶規則②改成「加速吃」：band() C 段 P.eat 每格加 ①kill/50×dZ ＋ ②超出量×3÷distFade 秒（distFade 內吃掉 95%）；拿掉 q.xt 逐點淡出與 F（逐點越界才計時＝延遲感、點疏時整段一起）。dZ＝dist×_lhSpDistK()（100%＝1、最小縮放 1/8、最大 2，對數過渡）。實測 0.3 秒拖 1500px：峰值 695，停後 0.3 秒回到 ~500，之後每秒穩定吃 100px
- 拖畫布光帶（C）化繁為簡成兩條規則（band()）：①P.eat 尾巴固定速度一直吃（trailC.kill 點／秒，一點＝dist÷50 px），不看停留時間／暫停／鏡頭停下時間／凍結切條；②超過 trailC.dist 的段 distFade 毫秒淡掉（q.xt）。C 不走 retire／freeze。實測：拖 400px 長到 ~350，停住、放開後一路穩定縮短到 0
- 修：短光帶歪出去時 band() 用複本畫，狀態（eat、t0r…）沒帶 → NaN 顏色報錯；複本帶齊、記錄寫回 PO
- 熱浪 20→60、對焦 60→100 只套恆星；行星對焦還原成跟不透明一起（0→fadeTo）
- 放開等尾巴收、再按住拖整片重亮（第三次修）：凍結移到 band()——鏡頭一動（算出的 t0r 比上次記的晚）且已收＞2% 就凍結 P.t0r/h0/retT，不必等這顆記到新點；記點時看到已凍結就另起新條。實測（真滑鼠：拖→放→0.8 秒→再拖）所有光帶倒退次數 0（拿掉修正時抓到 1 次、倒退 17%）
- 凝聚：熱浪 gather.litHeatFrom 0.2 → litHeatTo 0.6；對焦跟不透明分開 gather.focusFrom 0.6 → focusTo 1（行星、恆星都是；整團完成算 100%）；sp-tune-defaults 已加
- 光帶停住又拖重亮（第二次修）：切條改看 band() 記下的收的進度 P.rp＞2%（舊條件要求位置差 1px，停住時永遠不成立）；凍結 P.t0rL/h0L。實測停 1.5 秒收到 31% 後再拖，舊條從 31% 繼續收。切出來的舊條頭端柔邊（P.retT，長 3 成≤40px、0.2 秒內出現）
- 拖畫布光帶不看停留時間（band() tmin＝−∞ for C；停住時頭一直更新、舊點整批丟光＝瞬間消失），trailC.max 滑桿拿掉，長度只靠 dist 貪吃蛇
- 拖畫布光帶長度上限改貪吃蛇淡出：量光帶自己的長度，超過 trailC.dist 的點記 q.xt，band() 乘 F（trailC.distFade 毫秒淡完），淡完才 shift 掉；兩條滑桿都是暫時
- 光帶停住又拖會整條重亮修：記點段停過 0.1 秒又動 → 舊條凍結 t0r／h0 放 w.trRet（最多 4 條）照自己的時間收完，新的另起一條；band() 用 P.t0r ?? 原算法。實測停 1.5 秒後再拖，舊條照時收完沒重亮
- 多重宇宙零頭合併（_lhSpPages 關聯詞段）：不到平均三成的宇宙併進前後較小的鄰居。實測「不」10→8 批（61、53 那兩批併掉）
- 拖畫布光帶：C 組不再「折返整條清掉」（flip 只留給縮放）；改成照滑鼠走過距離限長 trailC.dist（滑桿，預設 500px，暫時），超過從尾巴剪（光帶記點段 grp==='C'）
- 凝聚中詞先不透明再重走浮現修：①共用時間軸也套每顆時間保底 byTime（gather.fadeMs）②整團「新的凝聚」判斷 cl.gF 0.1→2 秒（卡頓不再把 cl.gP 歸零）。推測原因，待 Andy 確認
- 臂間落單行星不落到外圈外：只在最外圈半徑 80% 內的圈挑（_lhSpLayout spiral 段 inside），半徑只往內散 0～0.6 圈
- 歌詞面板標題列不換行（css/panels.css .lyrics-head flex-wrap: nowrap）：窄了歌名先 …；收成圖示的門檻 24→30rem（@container lpanel）
- 觸角氣流拿掉（煙被 feDisplacementMap 撕成碎片＝「被抹掉的區塊」，截圖 shape 1 確認）：擴散步只剩 blur；_lhSpSmTurb 暫留未用；形狀 c 只管拉長
- 沖散後煙閃爍修（推測，待 Andy 確認）：被沖散的行星回到離家半個字寬內（w.odist，物理段算）就固定改公轉煙（w.smHome，沖散時重設）；冒煙速度先平滑（w.smv）再換濃度，原地抖不會一團團濃煙
- 旋臂之間落單行星改成齒輪滑桿 roam.interarm（0～0.1，預設 0.1；舊常數 LH_SP_INTERARM 0.15 拿掉），排版時讀，開新宇宙／換批生效
- 煙霧破圖（方格）修：擴散步的濾鏡順序改「先 _lhSpSmTurb 推、再 blur」（最少 0.6px）；Chrome feDisplacementMap 整格搬，舊順序推完不糊＝一塊一塊。截圖對照 shape 0／0.4／1 已無方格。待 Andy 確認截圖裡光帶那些階梯是否也消失（若沒有，查 trailC 半解析度錐形）
- 髮絲整套拿掉：煙團一律 _lhSpGlowImg(_lhSpSmRGB)，hairA/hairN 滑桿與預設移除；_lhSpWispImg 暫留未用（確認後刪）
- 拖畫布定案用光帶：smOnG.C 寫死 false（smC 沖散程式留著），面板拆回「殘影｜公轉（煙霧）」「殘影｜拖畫布＋甩出去的詞（光帶）」（無開關）
- 光帶省效能（band()）：整條在畫面外或濃度×寬度太小直接跳過；漸層點每 14px、最多 24（舊 6px／50）；顏色字串 1/128 階快取 _lhSpRGBAq。GPU 實測縮小全景拖畫布約 420→300 ms/s（量測雜訊大）
- 多重宇宙：_lhSpPages 關聯詞照 兩字→三字→四字→多字（同字數 字首→中間→字尾）依序裝批；字首／字尾／字數鈕 _lhRelFind：照常篩選，目前宇宙沒有符合的才星際穿越到符合的第一個宇宙
- 甩詞頓一拍修：hover 煞車（w.bk）不套用在拖著的／甩出去（src B）的詞，拖動開始 bk 歸零
- 凝聚煙閃爍修：①小圖用近似色 _lhSpSmRGB（每頻道 56 一階；543 詞 534 色→39 色）、相位 8→4、快取 1200 張且滿了只丟最舊（舊：整批清＝每 2 秒全部重做、用軟光點代替＝閃）實測 215 張 0 次丟棄 ②smGapK 平滑（×0.1／格）＋每團濃度乘回間距倍率
- 髮絲不再被寬度拉粗：_lhSpWispImg 加 H（16/32/64/128 依實際畫的寬度 wd 挑），線寬、小圖柔邊改真實像素；快取上限 600→400
- 凝聚冒煙淡入改成到 smA.from 後固定 2 秒（smoothstep，w.smT0），原本是進度 5% 內
- 髮絲拆兩條 smX.hairA（濃度，取代原本綁在 shape 的 wisp）／smX.hairN（密度：4→16 條、變細、少糊）；sp-tune-defaults 的 hairA 種成原 shape 值保持外觀。舊記錄：新滑桿 smD.hair／smA.hair「煙霧髮絲紋理」：_lhSpWispImg 加 hair 參數（細絲 5→14 條、線變細、小圖糊 3→0.6px），擴散 blur 也 ×(1−0.7·hair)
- 煙霧大修（word-space.js 煙霧層＋逐字蓋煙）：①拖畫布沖散改「整張只搬一次、整數像素、小數留下一格」＋依相對速度×慣性糊開（舊：疊 3 份＋小數位移，淡煙四捨五入越拖越多＝水彩塗滿）②層裡固定用 0.6 濃度存煙，濃淡只在貼畫面時乘（精度）；濃淡 0 不冒 ③形狀 c 加 SVG 雜訊流場推煙（_lhSpSmTurb）＝靜止也長觸角 ④gap 可負 ⑤擴散範圍拆 len／wid（wid 1＝字寬），sp-tune-defaults 已轉 ⑥凝聚行星自己走完 95% 改用公轉煙（大星系停不下來的不再用 smA）
- 待觀察：無拖動時煙衰減比 life 快（blur 尾巴四捨五入＋扣底），Andy 若覺得太快再處理
- 面板改回約定：一區「殘影｜公轉＋拖畫布＋甩出去的詞」＝最上 0/1 開關，a～d 煙霧（smD）一直顯示，1 多 e/f（smC.inertia/fadeK），0 多光帶 6 條（trailC）；smD.gap 暫留
- 甩出去的詞改歸拖畫布系統（word-space.js grp 那行＋逐字蓋煙 sg）：smC.on=0 畫 trailC 光帶（門檻／暫停也用 trailC）、=1 冒公轉煙（D）。面板區名改「殘影｜縮放光帶」「殘影｜拖畫布＋甩出去的詞（光帶／沖散煙霧）」
- 面板：公轉煙霧、拖畫布拆成兩區（'殘影｜公轉（煙霧）'、'殘影｜拖畫布（光帶／沖散煙霧）'），滑桿名前綴「煙霧／光帶」；拖畫布區的 0/1 開關只顯示該模式的滑桿
- 新滑桿 smD.gap／smA.gap「煙霧離星星多遠」（逐字蓋煙段 back 乘它，預設 1＝半個星球）。Andy 找到值後要釘死、移除滑桿
- 煙霧 bug 修（word-space.js 煙霧層＋逐字蓋煙）：①慢公轉每格 <1px 起點不重設→會累積冒煙（w.smwx 只在走滿 1px 更新、速度用實際經過時間 w.smdt）②淡出 8 位元卡住（淡霧 ~14/255 永遠不消）→ 淡出累積到 6% 才扣（S.fAcc）＋每 life/10 用 SVG 濾鏡 _lhSpSmCut 固定扣 1/255。實測停產後 3 秒歸零
- 滑桿用詞統一：光帶「尾巴最長」→「停留時間（移動中每一段留多久）」、「消逝速度」→「停下來後收尾」
- 煙霧重整（js/word-space.js 煙霧層「Andy 煙霧（第 5 級，0.98.22.11 重整）」＋逐字蓋煙段）：只剩 D（公轉）、A（凝聚）兩張煙霧層，第 5 級永遠開；煙只看星星在宇宙裡自己走的距離（w.smwx/smwy）。拖畫布不冒煙：smC.on=1 煙有慣性（smC.inertia、smC.fadeK）、=0 畫 trailC 光帶、煙黏宇宙。凝聚每顆看自己的 w.gp ≥ smA.from 才冒煙。滑桿改 alpha/range/shape/life；公轉、自己動光帶滑桿隱藏（程式還在）。sp-tune-defaults.js 已轉成新欄位。待 Andy 試手感
- 恆星恢復受黑洞影響，但乘 dock.star（預設 0.15）
- 面板瘦身：拿掉 trail.ghost、trailC.hold/min/boost/ghost、gather.fadeShared/fadeMin 滑桿（數值仍生效）
- 恆星不受黑洞影響：dock 段 !w.star（不放大、不推開）
- 煙霧閃爍：①淡出改回每格淡（不再攢 8%）②擴散每兩格 blur(spread×0.35)③上限改自動拉間距（_lhSp.smGapK＝上一格需求÷2500），不再跳過後面的字
- 煙不超前：每團往後退 len/2＋(字寬＋字高)/4（最前端在星球中心後半個星球）
- 凝聚冒煙時機：自己動的煙要等整團進度 cl.gP ≥ gather.fadeTo＋gather.smokeGap（0.05）才開始，之後 5% 內淡入（沖散時 gP 已滿，照常冒）
- 煙霧 spd（速度加成）→ thin「速度越快越稀疏」−1～1：濃度 ×(v/200)^(−thin)，夾 0.15～4；預設 1＝自然（每秒噴的煙一樣多）
- 左右方向鍵導覽星星（_lhSpKey；導覽列看得到才作用，焦點在輸入框／滑桿不搶）
- 殘影面板再改：拖畫布／公轉／自己動各一區，第一列「模式」smC／smD／smA.on（1 煙霧、0 光帶＝trailC／trailD／trailA），ROWS 第 6 欄＝顯示條件（'smD.on=1'），切換時 conds 即時藏／顯；
  引擎：每組一張煙霧層 _lhSp.smk3[D|A|C]、各自 life／spread／濃淡…；_lhSp.smOnG 決定哪組冒煙、哪組畫光帶；共用每格 2500 團上限。舊 LH_SP_TUNE.smoke 拿掉
- 星際穿越：煙霧畫在主畫布上本來就跟著放大；_lhSp.smFade＝放大結束前 0.3 秒開始淡，換宇宙時整張煙霧清掉（_lhSpWarp）
- 齒輪面板重整：標題統一「類別｜名稱」，順序：殘影｜縮放光帶、殘影｜煙霧、星系｜公轉、星系｜混沌凝聚、互動｜黑洞放大、互動｜星座、恆星｜光暈閃爍／日冕／輻射／熱浪，最後「舊｜」三組（煙霧模式＝0 才作用，標題變淡 .ws-tune-h.old）
- 旋臂星系：每圈 LH_SP_INTERARM（15%）行星散在兩臂中間（角度 ±0.175 臂距、半徑 ±0.4 圈距），大小＝左右兩臂行星平均（_lhSpLayout spiral 分支，w.inter）
- 手機（LH_SP_COARSE＝pointer: coarse）第 5 級 fps 30
- 煙團改 _lhSpWispImg：128×64 橢圓軟底＋5 條正弦細絲、blur 3px，每色 8 張相位，蓋時照時間（t/110）輪換＝流動；順著前進方向旋轉、拉長（smoke.stretch，走越快越長），smoke.wisp 細絲比例；間距＝長度 35%；每格最多新做 6 張（_lhSp.wispBudget），沒做好先用 _lhSpGlowImg。實測 GPU：拖畫布第一次 494、圖做好後 265 ms/s
- 導覽星座的全息面板（holoPin）：_lhSpHoloDraw 試右上／左上／右下／左下，算框內蓋到的詞（大字重）＋出畫面＋壓到面板，挑最空的，記在 h.pl 不跟著跳；一般 hover 照舊
- 煙霧模式（LH_SP_TUNE.smoke，on＝1 預設開，可切回 0 光帶）：_lhSp.smk 半解析度不清除畫布（×4 濃度、貼回 ÷4）；縮放時整張跟著放大（拖畫布不跟＝拉絲）；
  攢到 8% 才 destination-out 淡一次（避免 8 位元殘渣）、spread＝每次淡時 blur；很久沒新煙整張清。逐字蓋 _lhSpGlowImg 光團，間距半團寬、濃度按實際長度分配、每格上限 2500 團。
  煙霧開時：燃燒軌跡（A／D）不記、拖畫布 C 光帶不記；縮放 B 照舊。實測（GPU、「不」602 詞、第 5 級）：拖畫布 836→354 ms/s，靜止差不多（~330）
- 拖畫布殘影整塊消失真因：記點時「上一點≠上一格位置」就插斷點（br），每格走 2～6px 時每格都斷 → 光帶碎成幾十段、收的時候一塊塊不見。改成上一點超過 0.1 秒沒更新才斷
- 殘影引擎再拆：鏡頭殘影只剩 B（縮放＋甩出去）、C（拖畫布），只在鏡頭動時記（w.trl）；自己動 A／公轉 D 改「燃燒軌跡」w.brn（第 5 級）：
  宇宙座標 wx／wy 記點、畫時換算；在動只留 life 毫秒；停下來（<2px/s 超過 0.15 秒）頭時間凍住→交給 kill 吃；停過再走舊的移到 w.brOld 自己收完；
  A 濃淡 ×(1＋spd·v/600＋acc·平滑加速度/3000)；trailD.cap（30～1000，預設 200）同時最多畫幾條、快的優先。修了「切組 0.2 秒整條收掉」（放開拖畫布殘影突然消失的真因）
- 短光帶隨機偏移：band() 裡全長比字寬短的，尾巴往 P.oa 隨機方向歪（最多半字寬，越短越歪，頭不動），只改畫的位置
- 彎光帶接縫明暗紋（流星斷斷續續）：band() 彎的分支改成切「夠直」的大塊（頭尾直線 ≥ 路徑長 97%）各一條漸層，不再每 6px 一塊
- 流星出界：記 cmSide、休息 15～60 秒（w.cmWait，期間不畫、不能點），再從對面以外的三邊隨機位置、朝內 ±45° 進來，清掉舊光帶
- 滑鼠在畫布上就沒殘影 bug：殘影閘門排除了 mag>1.01、魚眼推開、w.hot → 游標 500px 內全沒殘影。改成速度看未變形位置 pu（w.lux／luy），閘門只剩 dim、pinned
- 齒輪：公轉、自己動兩組拿掉「暫停時間」「判斷門檻」滑桿（值照舊在 LH_SP_TUNE，只是不顯示）
- 切分頁回來爆殘影：_lhSp.trGap（兩格間隔 >250ms）那一格位移歸零、不記點
- 公轉／自己動永遠沒殘影的真正原因：band() 看到只有 1 點就 return false 把 w.trl 丟掉，慢速要累積 6px 才有第 2 點 → 永遠只有 1 點。改成 1 點時 0.3 秒內保留
- 只有中心拖殘影 bug：還在凝聚／擺盪的行星（w.free src A）鏡頭動時也算 A，自己速度＋加成必過門檻 → 改成鏡頭在動一律跟鏡頭組（B／C），鏡頭不動才算 A；甩出去的照舊 B
- 凝聚沒殘影 bug：凝聚每秒只走 15～30px（每格 ~0.3px），A／D 組的記點門檻 0.3px 把它擋掉 → 改 0.02（w.spd 和 mv1 兩處）
- 星座鈕：沒有分批面板時 .ws-ptop 改 4 欄、.ws-cnav display:contents，骰子在「保留」正上方、AI 在「更新」正上方（css/panels.css）；「刷新」改名「更新」
- 星座連線重寫 _lhSpConBuild：k-means 有名額分區 → 組內最小生成樹 → 補短線（≤最長樹枝 1.6 倍、每組 ⌊n/3⌋ 條、每顆 ≤3 條、跟所有線不交叉才補）；導覽順序沿樹深度優先；星座照最左點由左到右；跨星座樹枝交叉會拔長的換最短不交叉的接法。200 次隨機實測：交叉 11.65→0.3 處／次、線段平均 225→160px
- 2026-11-17 效能實測（「不」關聯 6016 詞、一批 602）已寫進分級表 artifact（NUoEJt5851vJEZdNq814Mf）：電腦 GPU 第 4 級靜止 44→縮放 324／拖 543 ms/s；第 5 級靜止 240、縮放 774、拖 945（40 格）；手機模擬第 5 級 9～20 格。
  動的時候 >50% 在殘影光帶（addColorStop＋顏色字串最大）；靜止第 5 級一半是 _lhSpStarFx。建議 5 項（顏色字串快取、控制點減半、光帶上限 200、手機第 5 級 30 格、手機日冕減半）等 Andy 勾選，還沒動程式
- 關聯詞彙偷跑字型：滑鼠移到／focus #wsRelBtn 就算清單並 _lhSpPreFont（_lhRelPre，選的字沒變不重算）
- 星座鈕：只有一個宇宙時分批面板 display:none、骰子／AI 靠攏到中間（css/panels.css .ws-ptop:has）；導覽列縮小（1.625rem、0.75rem 字），文字改「保留」「刷新」
  - ⚠ Andy 原話「如有多重宇宙就往中間靠攏」，我理解成「沒有分批面板時靠攏」（有面板時本來就貼著面板）；明天確認
- 齒輪滑桿：雙擊整列還原成預設（LH_SP_TUNE_DEF，含寫成預設的檔）並存檔
- 宇宙字型改 header 的粗明體（--font-serif、小圖 700）；_lhSpPreFont() 查詢完（lhWsRender 設 _lhWs.list 後）趁空檔預載字，打開時沒載完的載好再重畫
- （舊）宇宙字型修正：Google 中文字型切 216 片、畫布不觸發下載（實測首頁只載 42 片）→ 打開宇宙時 document.fonts.load 這批詞的字（400＋700），載好整批小圖重畫（_lhSp.words 建好之後那段）
- 殘影第四組 D＝公轉（trailD，鏡頭不動時自己繞著走的詞，速度＝畫面上每秒幾 px÷600）；四組都加 boost「速度加成」（A 0.3、D 0.1、B／C 0）；自己動的組（A、D）門檻放低、沒過門檻不開新光帶
- 光帶錐形跟著收：band() 算出目前尾端的幾何位置 Rg，寬度＝(G−Rg)/(Lg−Rg)，跨在 Rg 上的那點挪到 Rg 當尖端（收到哪哪裡就是新尖端）
- 黑洞放大：dock.max（倍數）＋14px 保底 → dock.px「至少放大到多少像素」預設 20，比它大的字不放；魚眼 D 也照 dock.px 算；dock.extra（預設 4）：已經比門檻大的字再加幾 px，目標字高＝max(px, 原字高＋extra)
- 宇宙字體改成跟字卡同一套 --font-ui（Noto Sans TC 黑體），_lhSpTheme()；舊版是 --font-serif 明體
- 黑洞魚眼：dock 段算 w.fox／w.foy（D＝push×(中心該放倍數−1)，夾 3，位移 D·d·(1−x)³），畫面位置統一走 _lhSpWS(w)（畫字、連線、多邊形、點擊、面板）；推開中的詞不留殘影、所屬星系不用整張圖；齒輪 dock.push
- 光帶頭端：沒記點的格子頭端黏回字目前位置（以滑鼠為中心縮放尾聲的偏心）；彎的光帶改每段各自漸層（頭尾直線太短時整條不淡的 bug）
- 殘影拆第三組 C＝拖畫布（trailC，齒輪「殘影：拖畫布」），B 只剩縮放＋甩出去；_lhSp.camG 依這次鏡頭動作縮放／拖哪個快決定組別；trW／trHold／camH 改成分組；sp-tune-defaults.js 的 trailC 先複製 trail
- 恆星凝聚浮現 bug：行星進度還沒開始的頭 1.5 秒恆星先當 0（不再先冒出來）
- 恆星凝聚：跟整團進度 cl.gP 共用時間軸，前 gather.starTo（0.3）透明→不透明＋失焦→清楚（word-space.js 凝聚浮現區塊的 else-if 分支），滑桿在混沌凝聚
- 光帶漸層改 Andy 的寫法：從尾到頭平均灑 LH_SP_TRAIL_N 50 個控制點（at() 換算幾何位置），消逝速度改 kill＝每秒收掉幾個控制點（B 25／A 30，取代 rate）；短光帶按長度自動少畫點（每 6px 一點、最少 4），at() 改成接續往前找；拿掉收尾曲線 curve 和最後三成整條淡掉，改等速收，靠尾端柔邊自然淡完
- 齒輪「公轉」組：roam.comet（流星倍數）、planet（行星公轉倍數）、fall（越外越慢程度：_lhSpOm＝omB·omD^(omE·fall)，旋臂 omE 1.5、同心圓 0.5）、wobAmp／wobFreq（晃動幅度／頻率倍數）
- 收尾修正（band()）：進度 pr＝經過時間×rate；收掉長度 R＝Le·(1−(1−pr)^curve)（新滑桿 curve 2，前快後慢）；最後三成整條 smoothstep 淡掉；鏡頭留下的尾巴（P.cam）從 _lhSp.gT（鏡頭最後動）＋camH 一起開始收
- 文字殘影改單張：不再畫進全螢幕切片（切片機制留著但不再寫入），band() 在光帶目前的尾端點畫一個字，濃度 0.35×速度權重×(1−經過秒數×rate)，不等 hold；w.trl.t0＝這條開始時間
- 殘影消逝改 rate（每秒收掉全長比例，B 0.5／A 0.6），取代 speed px/s：長短尾巴同時收完（retract(…, len)）
- 黑洞保底：放大後字高 <14px 的至少放到 14px（同距離曲線過渡）；縮放上限改最小字 21px；公轉速度滑桿上限 600；齒輪測試先把 trail.min 歸零（避免受預設檔門檻影響而時好時壞）
- 微星系 ≤7 詞、小星系 8～15 詞會公轉（cl.roamK）；速度改齒輪 LH_SP_TUNE.roam.micro 21／small 8.5 px/s（×每團 0.75–1.25 隨機 ×等級 roam）
- 殘影引擎重寫：LH_SP_TUNE.trail（B：縮放、拖畫布、甩出去 w.src='B'）／trailA（A：凝聚、沖散 w.src='A'）。拿掉 fade（秒數），改 speed（尾巴每秒縮 px，retract()）；新 cone（錐形粗細）；每條光帶記組別 P.g，換組丟進 trOld 淡掉；兩組各一組小畫布／柔邊；字的殘影切片照 B 的速度收（d×1200 換算 px）。滑桿各 9 條（濃淡、錐形、柔邊、尾端柔邊、消逝速度、暫停、門檻、文字殘影、尾巴最長）；flip/cap/slice/ghostMax 只留在預設
- 星座換一批不重複（_lhSp.conSeen[kind]，剩不夠一半才重來）；導覽到站後 _lhSp.navF：鏡頭死區（短邊 12%）外才慢慢帶回、2.5Hz 閃爍；手動縮放／拖／點空白／下一顆／切模式就放開
- 黑洞放大不糊：_lhSpDraw hiSpr()——mag>1.12 的字另畫 w.sprH（bucket(z·dpr·mag)，上限 SMAX×2，每格最多 12 張），mag 回 1 就丟
- Andy 已用「寫成預設」寫入 js/sp-tune-defaults.js（現在的真預設）；齒輪測試改讀 LH_SP_TUNE_DEF，不寫死數字
- 縮放上下限改照字大小（_lhSpZLim → _lhSp.zLim）：最小＝最大恆星字高 14px、最大＝最小字字高 21px；打開縮放也夾進去。導覽浮標籤門檻 14px
- 星座 5～10 顆；骰子黃（--con-dice）、AI 綠（--con-ai）css/base.css :root，多個星座各自色相偏（GH 表）
- 齒輪「寫成預設」：本地伺服器 tests/serve.mjs POST /__lh/tune-defaults（只收本機 origin、只留數字）寫 js/sp-tune-defaults.js（LH_SP_TUNE_FILE），word-space.js 載入時蓋過 LH_SP_TUNE 再拍 DEF。⚠️ 之後我改程式碼裡的預設，要同步檢查這個檔有沒有同名值會蓋掉
- 黑洞範圍 500（REV 2）
- 光帶柔邊淡出成塊：小畫布改 4 倍濃度畫（BB），貼回時 ÷4，保留色階（光帶段）
- 黑洞放大：r 420（REV 1）、新 dock.curve 4（1−d/r 的次方，fast end）
- 星座分組 _lhSpConSizes：每個 4～10 顆、最多 8 個星座，平均分後隨機挪 1～2 顆
- 日冕點亮改凝聚 0→100%（gather.litCorona 0，REV 1；滑桿下限改 0）
- 骰子／AI／導覽列拆成獨立按鈕：.ws-ptop 透明格子 [骰子][.ws-pages][AI]＋導覽列在下（窄螢幕在下方、導覽列在上）；導覽時 dpF＝0、不記光帶／疊影；字高 <11px 時導覽到站直接叫出全息標籤（_lhSp.holoPin：滑鼠移到空白不收，點空白／下一顆才收）
- 齒輪：改過的值後面灰色寫「(預設)」、沒改不寫（LH_SP_TUNE_DEF），跟預設不同的整條標重點色、組標題寫「改了 n 項」；新增「貼上數值」（讀剪貼簿 JSON，失敗退 prompt，只套表上路徑並存檔）
- 黑洞放大改 LH_SP_TUNE.dock（max 1.8＝最多 2.8 倍、r 280px，舊 1.3／240），新齒輪組「黑洞放大」
- 骰子／AI 星座（js/word-space.js「骰子／AI 星座」段＋_lhSpDraw conLines；css/panels.css 檔尾）：.ws-pages 改常駐，.ws-prow＝[骰子][滑桿 pmid][AI]、.ws-cnav＝◀ 加入保留 再換一批 ▶。
  _lhSp.cons.dice/ai＝{groups(每組≤LH_SP_CON_MAX 10，最近鄰連連看), segs(鏈＋首尾＋30% 跳一顆)}；_lhSp.mode 決定最顯眼（null＝保留詞），其餘 ×con.dim 0.1。
  骰子：可見未篩詞加權 0.6+0.4·n 不重複抽 lhAiTune().n 個；AI：同主畫面 prompt／模型，候選＝可見詞，失敗照常用度補。按鈕：沒星座＝抽＋開，有＝開關。導覽沿目前模式順序、鏡頭跟著星走（_lhSp.nav.w）。
  第 5 級封閉多邊形：_lhSpConFaces（交點切開＋右手走面）→ 最近星色 _lhSpHue 錯開，濃度 con.fill 0.04。線色用頁面主題 --accent-3／--accent-4（_lhSpTheme 從 html 讀）
- 預設換成 Andy 最終 JSON（gather k.03/ramp20/scatter.6/fadeTo.5/fadeShape.3；rays n14/a.4/len.2）；熱浪 aHeat 在凝聚 0→gather.litHeatTo 0.7 亮完
- 預設數值換成 Andy 2026-11-17 的 JSON（trail ghost1/soft0/hold400/alpha0.7/slice40/min0.1/gather0.35；gather k0.035/scatter1/fadeTo0.6/fadeCurve4），node 比對 match
- 字的疊影加條件：畫面字高 16·s·z·kb > trail.ghostMax（64，新滑桿）就不畫進切片，光帶照記
- 流程：Andy 用 node tests/serve.mjs 開 4310 看本地；測試改用 LH_TEST_PORT=4320 跑，避免撞埠
- 宇宙一律深色底：css/base.css :root 加 --space-bg #000913（午夜背景暗 20%）；午夜主題選擇器加上 .ws-probe → 畫布的字／線／卡片永遠用午夜配色；css/panels.css .ws-space 底改 var(--space-bg)、暗角改 --mix-dark；js/word-space.js _lhSpWarp 星光線備用色改讀 probe。按鈕、面板仍跟主題
- 星際穿越前放大：改成擦過離畫面中心最近的恆星（偏中心側 7% 短邊，MISS 寫死在 _lhSpWarp），星光線固定從畫面正中心射出
- 殘影／光帶收尾改「照長度」等速縮短（js/word-space.js 殘影段 lenVis/cutAt）：切片記每片畫面移動量 d、光帶照弧長；超過 trail.max（新滑桿，預設 1500ms）的舊段權重漸歸 0，不再硬剪；切片上限改 ceil(max/slice)+2（≤24）；光帶點數超過 60 抽稀舊半段；光帶亮度改沿線前綴最大速度、漸層最多約 24 點
- 宇宙色標：分頁跨在左面板與色標面板 2px 縫正中（_lhSpNavPlace、.ws-legbtn 全圓角）；關聯詞色標文字改「讀音·位置·字數」同恆星標籤（_lhSpClLabel 借 _lhSpClParts），括號全改半形
- 混沌凝聚點亮三段（_lhSpDraw 恆星光暈段）：日冕＋熱浪 litCorona 0.7→完成；光暈從 litGlowAt 0.9 起 litGlowDur 8 秒（cl.gGlowT）；光芒凝聚完成起 litRayDur 8 秒（cl.gDoneT）。修：團內還有行星沒浮現（cl.gWait＝本格）時全部不亮——穿越後新恆星先亮又暗的 bug
- 試驗：字的疊影（切片）可關，trail.ghost 預設 0＝只留光帶（彗星尾巴）；齒輪「字的殘影（0 關／1 開）」
- 進宇宙背景同步轉深：css/panels.css body::after（z -1、var(--space-bg)），ws-leave 時 1.2 秒淡入、跟面板收走同步；關閉 0.45 秒淡出
- 星際穿越前放大：拿掉透明度淡出，放大 14→40 倍讓星系直接飛出畫面（_lhSpWarp）；三角形 ws-nav 不透明；色標分頁實心底＋邊框陰影
- 落字修正：body::after 改 z -2 墊在 #lhBgFx 下；.ws-space 拿掉實心 --space-bg（它 z 900 會蓋掉落字），只留暗角
- 色標分頁配色顛倒：底 --highlight-border、箭頭 --card-bg，hover --action-bg-hover
- 光帶改錐形：頭寬＝字在畫面上的寬（記點 lw＝w.tw*z*kb），沿長度線性收到 0；每點沿法線展開圍成多邊形 fill 漸層（光帶段 cone()）
- 光帶柔邊：光帶畫到半解析度小畫布（_lhSp.bandC，BS 0.5），整張 blur 一次（trail.soft 像素，預設 4）再貼回 M
- 齒輪覆寫機制：LH_SP_TUNE_REV（js/word-space.js 存檔函式上方）——Andy 請我改某個值時，改預設＋把該路徑的數字 +1，瀏覽器存的那一項就會被新預設蓋掉，其他他自己拉的保留
- 極限來回拉：①記點時偵測折返（夾角>120°），舊點搬到 w.trOld、trail.flip 150ms 淡掉，新光帶從折返點重長；②光帶總量上限 trail.cap 0.1（Σ面積×透明度 ÷ 畫面面積，_lhSp.inkR），超過整層調淡（_lhSp.bandK，調淡快回亮慢）。實測 300 詞快縮放 inkR≈0.038
- 凝聚中行星浮現：alpha × (fadeMin + (1−fadeMin)·smooth(w.gp ÷ gather.fadeTo))，w.gp＝自己走完的比例（只增），fadeTo 0.7（REV 1）、fadeMin 0（新滑桿）
- 小星系（≤10 詞）漫遊改繞宇宙中心橢圓公轉（扁率 cl.oe 0.55–1、方向 cl.dir、角速度＝原直線速度一半÷半徑），拿掉出界從對面回來（_lhSpFrame 漫遊段）
- 光芒不亮修正：①彈簧阻尼只壓相對目的地的速度（ov＝目的地每格位移÷dt，>300px/s 視為跳位不算）；②_lhSpSeats 不再替 gp>0.9 的凝聚中行星換座位；③cl.gDoneT 也在整團進度 ≥98% 時成立。實測 60 詞兩團 20 秒內都觸發
- ⚠️ 待查：大星系（30 詞）仍有約一半行星 50 秒後還在 gk（離軌道 30–40px 擺盪），光芒已不受影響，但行星沒真正停穩
- 恆星／流星光暈圖：_lhSpGlowImg 改 256px、滿濃度畫，淡度移到 globalAlpha（×0.13／×0.3），修放大後的顆粒、色階；再加 1−smoothstep 收尾＋alpha 抖色雜點 ±8 修平常亮度的分圈
- 行星 hover 煞車：still 不再含行星的 hw；w.bk 0→1 走 0.8 秒（凝聚中／甩出去的 free 行星也煞：fx 積分與 th ×(1−bk)，不抵整團位移）（smoothstep），公轉 ×(1−bk)、整團位移照 bk 抵掉存 w.bax/bay（加在 px/py），放開後 0.75 秒恢復、偏移 exp(−3t) 滑回
- 凝聚中行星：fadeCurve 換成 gather.fadeShape（0–1，指數 4^((0.5−c)·2)，浮現與對焦共用，預設 0＝指數 4）。gather.fadeShared 切換（1 預設＝整團共用進度 cl.gP、無時間保底；0＝每顆 w.gp＋時間保底）。亮度改 smooth(gp÷fadeTo)^fadeCurve（2，新滑桿）前段很淡，且取 min(距離進度, 出生後時間÷gather.fadeMs 2500)；起點改圓環（至少半徑一半）防出生就在目的地旁；（舊：亮度 0→fadeTo×0.4 先亮成模糊光）、對焦 0→fadeTo 才清楚（兩條曲線分開，舊版同曲線導致模糊版幾乎透明看不到）；對焦：w.gFocus＝浮現同一條曲線，_lhSpDraw blit() 在 f<1 時交叉淡「模糊版 _lhSpBlurSpr（每詞一次，blur＝字高×gather.blur 0.6）」與清楚版；對焦完放掉 w.sprB
- 對焦改 4 階模糊（_lhSpBlurSpr(w, lv) 半徑 ×0.2/0.5/1，w.sprB 陣列），相鄰兩階交叉淡；起點散開改以 _lhSpOrbit(w) 為圓心（gather.scatter 改名「起點離目的地多遠」）
- hover 光暈：行星改等完全煞停（w.bkT）才 0.3 秒亮起；starHi 對行星／流星半徑 ×0.5、光暈濃度 ×0.35（字的提亮不變）
- 星際穿越放大：改 16 關鍵格指數倍率 40^(u^2.2)（修直線內插造成的減速感）；加 3 張放大殘影 .ws-echo（倍率 ^0.92/0.84/0.76、不透明 0.4/0.25/0.13、頭尾 15% 淡入淡出），換內容時移除

## 0.98.22.10（2026-11-16，已 push）
- Andy 新一輪宇宙數值寫成預設（trail.alpha、gather、corona.a、rays、heat）；齒輪仍開著

## 0.98.22.9（2026-11-16，已 push）
- 星際穿越前放大：放大中心改成畫面中間 40% 區域裡離所有恆星最遠的點（7×5 格取樣，稍偏好靠中間），星光線也從這點射出；換內容時 transformOrigin 清回中心（js/word-space.js _lhSpWarp）

## 0.98.22.8（2026-11-16，已 push）
- 光帶整條一起變淡的根因：濃度取頭端速度（手減速→整條變淡）。改取整條最快那段；沿線 5 個色標各自照掃描算亮度；同一動作 hold 只增不減（js/word-space.js 殘影段）
- 光帶點：每 6px 一點、每詞最多 40 點（效能）
- 換批三角形 opacity 0.8
- 待驗：iPad 上光帶手感與流暢度（headless 每格太慢，看不準）

## 0.98.22.7（2026-11-16，已 push）
- 殘影光帶改成每個詞記一串點（w.trl，每 4px 一點、最多 60 點），每格現場畫成尾端透明→頭端亮的漸層線，照同一條掃描規則從尾巴收（js/word-space.js 殘影段 vis()）；詞本身的疊影仍在切片裡
- 日冕細絲分 6 截畫，越外越淡（尾端漸淡）
- 星際穿越前的放大：一條曲線加速到 14 倍、拿掉 blur（原本兩段接縫減速＋糊成光暈），透明度最後 4 成才淡
- 換批三角形加立體厚邊（drop-shadow 兩層），按下沉
- 色標（iPad 截圖）：分頁貼左面板右緣置中；色標面板緊接分頁、頂端對齊、至少跟左面板一樣高；觸控時分頁維持扁，::after 撐開按的範圍
- 新預設：trail.gather 0.3、gather k .14 stiff 15 ramp 15.5 damp .45 spread .6 scatter 2.2
- tests/word-space：齒輪測試加「快速縮放→有光帶→收完清空」

## 0.98.22.6（2026-11-16，已 push）
- Andy 調好的宇宙數值寫成預設（js/word-space.js LH_SP_TUNE／LH_SP_STARFX）；齒輪仍開著

## 0.98.22.5（2026-11-16，已 push）
- 日冕：保留各自伸縮，再加平滑 sine 波（corona.waveAmp／waveFreq／waveSpeed；波長照日冕半徑、根部不擺、24 段）
- 客製顏色「強調色」去掉括號（避免換行）

## 0.98.22.4（2026-11-16，已 push）
- 日冕退回直線細絲（波浪像海草），改成每條各自慢慢伸長縮短、節奏錯開（starfx.corona.amp／speed；freq 拿掉）
- ⚙ 面板每組改 <details> 可收合，一開始全收；調過的值放開滑桿就存 lh:spTune（LH_KEYS 第 35 個，group ui），開宇宙時讀回；「還原預設」清掉
- tests：scan 35 鍵、word-space 齒輪測試先展開群組＋檢查存檔

## 0.98.22.3（2026-11-16，已 push）
- 客製顏色改名：頁面背景／面板底色／文字／強調色（邊框、按鈕）；label 加 for（index.html 頂部色盤＋偏好設定外觀分頁）
- 間距：拿掉 label 固定寬度（原本讓字看起來屬於左邊色塊），字貼自己的色塊、格子之間拉開（css/base.css .color-item）

## 0.98.22.2（2026-11-16，已 push）
- 日冕大小、光芒長度、恆星光暈大小改成「自己星系半徑的比例」（js/word-space.js _lhSpStarFx 的 Rg；glow.starSize 新滑桿，預設 0.5＝原本的 1/2）
- 光芒起點、粗細、熱浪幅度仍以字寬為單位

## 0.98.22.1（2026-11-16，已 push）
- 殘影：凝聚／沖散速度只算 trail.gather（預設 0.25）倍進殘影；尾巴收的柔邊 trail.edge 進滑桿；fade 改名「從尾巴收完」（js/word-space.js 殘影段）
- 日冕改成每條細絲一道往外走的波，現場畫（starfx.corona.n／amp／freq／speed），不再用預先畫好的圖
- 色標：拿掉「收起色標」鈕；分頁改成主畫面側邊分頁款（寬 --tab-w、高 4.5rem），貼左面板右緣正中間（_lhSpNavPlace）
- 換批三角形顏色改 --highlight-border（自訂顏色 UI 叫「邊框」的就是它；--border 是淡分隔線，命名容易混）
- 待驗：凝聚殘影手感、日冕波浪、齒輪仍開著

## 0.98.22（2026-11-16，已 push）
- 寫入 Andy 用 ⚙ 調好的數值（js/word-space.js LH_SP_TUNE／LH_SP_STARFX）；齒輪暫時還留著（LH_SP_TUNE_UI＝true），給新的熱浪、日冕扭動調參
- 殘影從尾巴收：停手後停 hold，再用 fade 時間從最舊的片掃到最新的片；速度為主（凝聚 gv 也算）、距離只佔兩成；片的濃度跟速度走（s.w）
- 恆星：刪掉扭曲光環；熱浪晃動獨立成 starfx.heat（a/amp/speed）；日冕兩層來回扭動＋微壓扁（corona.twist／twistSpeed）
- 換批按鈕：大三角形、無底座，顏色 var(--border)（css/panels.css .ws-nav）；拿掉沒用到的 --mix-light
- 測試：word-space 齒輪測試配合新群組與預設值
- 待驗：殘影尾巴收的手感、日冕扭動、熱浪預設值；調好後關掉齒輪

## 0.98.21（2026-11-16，已 push）
- 多專案：歌有 project 欄（沒有＝proj-default「我的歌詞」）；切換／新增／改名／刪除只在 ☰ 歌曲清單上方 .proj-bar（js/songs.js 專案區、renderProjectBar）；歌詞標題只顯示專案名（#songProj）。手機平板 proj-bar 會折行（css/panels.css .proj-bar）。
- 快照（js/snapshots.js，IndexedDB lh-snaps：blobs/snaps/trash）：定時（滑桿 關閉/10/15/30/60 分）＋每專案「最新進度」閒置 10 秒；只留 24 小時；歌曲內容雜湊去重。卡片展開看歌詞、單首還原；同專案最多 3 張三欄比對（lhSnapCompare）。
- 垃圾桶：刪歌／刪專案先放 trash（7 天）。垃圾桶寫不進去（沒有 IndexedDB）→ 退回整份備份 _lhDelFallbackBackup（js/songs.js），兩者都失敗才不刪；提示文字分兩種。
- 匯出分開：資料分頁「匯出這個專案／匯出全部專案」（創作內容 kind:content）、「匯出設定外觀」（kind:settings）、「從檔案匯入…」。存檔失敗橫幅的「備份全部」仍是整份（exportSession → lhBuildBackup，0.98.21 起也帶 projects、customWords），全部還原時寫回專案清單（js/safety.js lhApplyBackupReplace）。
- 修：創作內容檔按「全部還原」原本直接 return（js/song-io.js importReplaceAll kind 判斷）；還原後提示「N 首歌與專案」（#lh-restored-c=）。
- 安全快照（匯入、升級前）改 24 小時、最多 10 份（LH_BACKUP_KEEP_MS/MAX），升級前的也照這規則。
- 常用／一般／冷僻改篩選鈕（lhTierFilter、js/results.js）；拿掉批量標記、本機字庫覆寫（舊資料留著不讀不刪）；空位改儲存空間條。
- 貼上區塊 #pasteBlock（js/sections.js lhPasteBlock，事件改在 JS 綁，不用 onclick）；合併模式（canvas.js data-merge、sections.js lhMergeAssign/lhMergeJoin）。
- 宇宙：色標第二面板可收（.ws-legbtn 邊緣分頁、.ws-legclose）；標題兩行；fx 滑桿中途切換直接收尾 _lhSpFinishFx；殘影 hold 0–1 秒照位移量×速度；凝聚彈簧隨時間變硬（~9 秒到 90%、過衝 ~5.6%、~15.5 秒停）；第 3 級恆星光暈、第 5 級恆星日冕／輻射／扭曲 LH_SP_STARFX（透明度與速度在這裡調）。
- CSS 守則：px→rem、11px 字→12px、#000/#fff 改 --mix-dark/--mix-light（css/base.css）、wsBreath 搬到 base.css（測試白名單 +1）、拿掉 2 個新 transition；捲動底線變數 --sw/--sx 改 --sxw/--sxp（避開色票的 --sw）。手機平板快照清單不捲中捲、按鈕撐到 --hit。
- 測試：大量配合新介面更新（songs-delete 改垃圾桶、songs-backup 新增「創作內容與設定外觀分開」測試、storage 24 小時淘汰、golden han-poly-xing 與 3 張截圖重錄）。Mac 的 End 鍵是捲動：lyrics-editor 改用 → 鍵。
- 暫時的調參齒輪（宇宙縮放鈕左邊 ⚙，js/word-space.js LH_SP_TUNE／LH_SP_TUNE_ROWS／_lhSpTunePanel，css/panels.css .ws-tune）：殘影、光暈閃爍、混沌凝聚、第 5 級恆星日冕／輻射／扭曲都可即時調；「複製數值」→ Andy 貼回來寫死 → LH_SP_TUNE_UI 改 false 藏起來。重新整理會回到預設（沒存 localStorage）。
- 舊的 3 個壞測試都是測試過時：theme-r2 背景飄字（0.98.16 起第 3 級定格，改用第 4 級測）、wordlist-cache 非預設包（自己開的 context 沒開 __lhPacksOn）、rhyme-map-ui 鏡像對齊（約 1/6 機率拍到收尾中的畫面，改成連拍兩張一樣才比）。全套 1288 過、0 失敗。
- 待 Andy：用 ⚙ 調好數值按「複製數值」貼給 Claude。
- 待 Andy 實測：專案切換、快照比對、垃圾桶救回、合併模式、貼上區塊、篩選鈕、第 5 級恆星特效濃淡。

## 0.98.20（2026-11-16，已 push）
- 第 5 級混沌凝聚：改用跟「拖恆星沖散」同一套彈簧引力，剛度 1/4、阻尼 1/2（慢一倍、一樣的彈性）；起點仍撒在恆星周圍 2 倍直徑。舊時間內插版見 git 94f3f9d（js/word-space.js 位置迴圈開頭 w.gk）。
- 大風吹座位（_lhSpSeats，每 0.3 秒）：同一圈散開的行星照角度排序、整組轉最省路的偏移去坐空位，就近歸隊不交叉；省 2 成以上才換。沖散、凝聚都用。
- 殘影改時間切片（_lhSpDraw 開頭）：每 0.12 秒一片（0.75 倍解析度、最多 16 片），每片照當時速度停 0.06–1.46 秒再 0.4 秒淡掉 → 尾巴從尾端消失；疊影 0.35×0.5 透明、墊在字下；流星尾巴畫主畫布不留疊影。
- 打開 50% 的詞在畫面裡；100% 鈕改 100%↔50% 兩檔循環。
- 第 1 級：撤回輪流分配，改一個星系一個星系由內往外、每批 32 個原位浮現，間隔 120–260ms。
- 三個星系以內且最大的 > 其他總和：最大恆星釘在 (0,0)、不漫遊（_lhSpLayout）。
- 流星 hover／按住也顯示讀音全息框。恆星拖 18px 才算拖。
- 進宇宙時已保留的詞直接釘住連成星座（_lhSpShow），點一下照常取消。
- 多重宇宙左右三角換批（.ws-nav，左邊會避開左面板／色標面板，_lhSpNavPlace）。
- 色標移到第二層面板 .ws-legpanel，左面板標題旁三角開關（預設：短邊 ≥ 600 展開）；4 個字以上標題寫「N個字」。
- 右上縮放列下方加特效等級滑桿（.ws-tr／.ws-fx，跟偏好設定同一個值；手機 4、5 級警告沒做）。
- 主面板：點查詢器空白處取消選字（js/cards.js document click）；已選字／讀音鈕／AI 選字模式條放不下時兩側淡出（lhScrollCue、css/base.css .sx-l/.sx-r），新增字自動捲到最後，滑鼠滾輪可左右捲。
- 待 Andy 實測：凝聚速度感、殘影濃淡、色標面板預設開關。

## 0.98.19.3（2026-11-16，只升 ?v，已 push）
- 第 1 級每個詞浮現 0.7→1.6 秒，smoothstep 緩進緩出；浮現期間 busy，避免第 1 級「沒變化不畫」停在半透明。

## 0.98.19.2（2026-11-16，只升 ?v，已 push）
- 混沌凝聚時長加倍：8–13 秒（w.gd）。
- 全息面板分段浮現 STEP 300→150ms（_lhSpHoloDraw）。

## 0.98.19.1（2026-11-16，只升 ?v，已 push）
- 混沌凝聚起點：不撒滿整片宇宙，改成撒在自己恆星周圍、半徑＝星系半徑 2 倍（直徑＝星系直徑 2 倍）的圓內，均勻分布（js/word-space.js 位置迴圈 w.gx0）。

## 0.98.19（2026-11-16，已 push）
- 第 1 級進宇宙：刻意無聊、等速。
  - 份數改輪流分配，每份大小字混一樣多、畫圖成本一樣。
  - 固定間隔 0.25–0.4 秒，每個詞原位 0.7 秒從透明浮現；拿掉整張畫布淡入。
- 第 4 級：spiral 旗標，間隔照份數由長到短（`_lhSp.gapFn`，g0×(0.12+0.88(1-i/n)²)），整段約 2 秒、越發越快。
  - 實測「不」：前幾份約 0.6–0.9 秒（大字畫圖），後段 67ms。
- 殘影收尾：停留結束後 0.4 秒內擦除比例由 7% 以 u² 漸增到平常值，修「最後一下斷層消失」。
- 版本 0.98.19（safety.js、?v）。
- worktree：`../Lucky Hawaii-wt-{byok,editor,prefs,theme}` 用 git worktree move 收進 `.worktrees/`（都已合併，只有 .DS_Store 未提交）；.gitignore 加 `.worktrees/`；.claude/CLAUDE.md 加規則。

## 0.98.18.5（2026-11-16，只升 ?v，已 push）
- 修：選字多時破音字讀音鈕被擠到折行、凍結列長高（css/base.css「.results-header .polyphonic-chips」）。
  - 讀音鈕、已選的字都不折行、各自左右捲；已選的字最少 5em、讀音鈕最少 7.5em。
  - 手機：最少 3em／5em，塞不下整列左右滑。
  - 選字時隱藏「破音字：」標籤。
- AI 面板「選字模式」條（css/responsive.css .selected-chars-hint）：不折行，字那段左右捲，✕ 不縮。
- visual.spec 的 tablet lyrics／ai 截圖失敗仍是舊的（iPad 全寬），待重錄。

## 0.98.18.4（2026-11-16，只升 ?v，已 push）
- 觸控：恆星、行星、流星一碰到就定格；手指按著還沒拖時，整團（hc）也停住。撤回 0.98.18.2 的「等面板出來才定格」（那次誤會 Andy 的意思）。
- 滑鼠停在行星上：恆星照常旅行（維持）。
- 恆星光暈中心濃度 0.18→0.13。

## 0.98.18.3（2026-11-16，只升 ?v，已 push）
- 殘影折衷版（js/word-space.js `_lhSpDraw`）：
  - 殘影層的詞在上一格到這一格之間畫光帶（平頭線，寬 0.45 字高，透明度 0.28），疊影連成一片。
  - 快速縮放／拖曳（fastN > 0.12）會設停留時間 holdT＝0.8 秒×速度（上限 0.8 秒）；停留期間每格只擦 7%，結束後 0.22 秒每格擦 35%。
  - 換宇宙時重設 holdT。

## 0.98.18.2（2026-11-16，只升 ?v，已 push）
- js/word-space.js：看行星面板時恆星照常旅行（hc 只在 hw.star 時）；行星自己仍停公轉。
- 觸控按住恆星／行星：面板出來（d.held）前照常動；流星一碰就定格。drag 物件加 touch，位置迴圈用 dg 判斷。

## 0.98.18.1（2026-11-16，只升 ?v，已 push）
- js/bgfx.js `_lhBgUpdate`：第 4、5 級在星雲開著時也照跑落字動畫（拿掉 _lhBgFaint 定格條件），Andy：4、5 級是落字動畫。
- 第 5 級流星光暈：恆亮、淡很多（a×0.35）；只有字本身閃（cf 只留在疊加提亮）。

## 0.98.18（2026-11-16，未 commit）
- 殘影改成依速度調整（js/word-space.js `_lhSpDraw` 開頭，「漏水桶」）：
  - 每格累加縮放量 |Δln z| 與拖曳距離，桶子 0.3 秒時間常數漏掉。
  - 最快的基準：縮放每秒 e^2 倍、拖曳每秒 1800px。
  - 第 4 級只看縮放：不動就整張清，最快擦 30%。
  - 第 5 級取縮放、拖曳、gv（凝聚／沖散速度）的最大值：平常擦 82%、最快擦 28%。
  - 舊的 TRAIL／HOLD 時間式拿掉；換宇宙時重設桶子。
  - 實測：慢滾一格約 0.2、連續快滾約 1.0、停手 1.5 秒後歸零。
- 凝聚：時間扭曲 0.6→0.45（最快點約 2 成）。
- 星際穿越前段：0.5 秒加速放大到 3 倍（不透明），最後 0.2 秒衝到 6 倍並淡出。
- 殘影層改成「每個詞自己決定」：螢幕位移＋大小變化（w.spd，每格衰減 0.85）超過 1.5px 才畫進殘影層 TL，其他畫主畫布 M。
  - 殘影層在 mags／top 之前蓋上去，停住、釘住的詞永遠在最上層。
  - 縮放到最大後繼續滾不會再觸發（實測 zAcc≈0）。
- 小圖邊距 pad 0.6→0.85 字高（`_lhSpSprite`），光暈不再被切成方框；小圖面積約 +30%。
- 待 Andy 決定：放大後光暈粗糙／色階，提案「放大時解析度上限隨畫面內詞數調整」，需要先量記憶體。
- 行星全息面板：`_lhSpHolo(w, delay)`；滑鼠停在行星上等 LH_SP_HOLO_PLANET_WAIT（1.14 秒）再長，框長好約 1.9 秒（恆星的 2.5 倍）；觸控按住行星 0.875 秒。
  - 面板內容：讀音逐音節浮現（w.phon，注音／拼音跟詞卡一樣看 lastSearchType），下行寫詞本身。
  - 看面板的行星停止公轉（still 加 hw）。
- 版本 0.98.18（safety.js、?v）。已 push。

## 0.98.17（2026-11-16）
- 包含上一段「0.98.16 之後」的全部內容。
- js/word-space.js `_lhSpDraw`：第 4、5 級改成雙層畫布。
  - 字畫在殘影層（`_lhSp.tc`/`tctx`，每格擦一部分）。
  - 恆星光暈、流星光暈、hover 光暈直接畫在主畫布 M，每格清乾淨，最後把殘影層蓋上去；全息標籤畫在 M 最上層。修「縮放時光暈跟殘影疊出印記」。
  - 降到沒殘影的等級時放掉殘影層。
- 第 5 級殘影收回：平常每格擦 82%（原 70%），縮放擦 30%、共 1.2 秒（原 18%、1.5 秒），凝聚最濃擦 40%（原 25%）。
- 凝聚：時間扭曲 kg^0.6，最快點提早到約 3 成、之後長減速；時長 4–6.5 秒。
- 星際穿越 `_lhSpWarp`：舊宇宙先放大＋淡出 0.7 秒，第 0.5 秒起接星光線，光線開始 0.2 秒後換新宇宙。
- 恆星閃爍機率 ×0.4。
- 第 1 級換批 swap 'fade'。
- 等級名：3 精緻、4 生動（search-ui.js LH_FX_NAME、index.html ticks、tests/prefs-tabs 140）。
- 第 1 級大量詞仍分批（內圈先）出現：小圖要逐張畫，一次全部畫好再出現總時間一樣、但空白更久。已回覆 Andy，未改。
- 版本 0.98.17。

## 0.98.16 之後（未 commit，2026-11-16）
- js/word-space.js `LH_SP_LV` 重寫：
  - 保留詞五級統一：外框＋柔光＋呼吸 3%。
  - 第 3 級公轉 0.6、小星系不漫遊（新旗標 roam：第 4 級 1、第 5 級 1.8 倍速）。
  - 流星：第 1 級不動；第 2 級停著、透明度 5 秒一輪（cometPulse）；第 3 級直線（curve 0）；第 4 級原彎度；第 5 級彎度 2.5 倍＋光暈（`_lhSpGlowImg` 0.3）＋固定閃爍（cometHalo，cf）。
- 星座線光暈寬度約縮成 6 成：呼吸層 18/11/6.5/3.5，閃爍層 15/8/4/2.2。
- 第 5 級殘影：沖散或甩出去的行星速度也拉高 gv，最多 0.85。
- js/bgfx.js：第 5 級背景字數 1.9→2.8 倍。

## 0.98.16（2026-11-16，已 push）
- 起始縮放：約 40% 的詞在畫面內（`_lhSpFitZoom`，原 25%）。
- 五級重新分配（js/word-space.js `LH_SP_LV`）：
  - 1：fadeIn（整張畫布 0.9 秒淡入、原位出現、gap 0）；背景定格。
  - 2：drag 'fling'＋starStay（放手會滑、拖恆星整團搬）、keptGlow、lineGlow 'still'、swap 'fade'（換批淡出淡入，`_lhSpWhip`）。
  - 3：orbit 1、twinkle 0.4＋twFlat（只亮不放大）；背景定格（bgfx `_lhFxLv <= 3`）。
  - 4：拿掉 gather（回分批浮現），zoomTrail 1（擦 30%、0.9 秒）；背景字數 1.4 倍。
  - 5：gather 獨有、lineFlash 0.4/秒、zoomTrail 2：殘影一直都在（平常每格擦 70%，縮放擦 18%/共 1.5 秒，凝聚最快時擦 25%，`_lhSp.gv`）；背景字數 1.9 倍。
- 甩動摩擦 2.2→3.2。
- 恆星光暈 0.13→0.18，抽到閃爍時光暈暫時最多 2 倍。
- hover 字的提亮降成一層 0.45。
- 全息框最小 170×52。
- hover 恆星時那一團不飄、不漫遊、不被推：`hc`＋`cl.tOff`，放開後不跳。
- 實測（「不」1466 詞，ms/秒）：
  - 電腦：0 / 20 / 60 / 53.5 / 123.9
  - 模擬手機：0 / 39.5 / 193.8 / 195.2 / 320.5（45 格）
  - 網站 artifact 已更新（v6）。
- 已知：visual.spec「tablet lyrics／ai」截圖失敗，是之前「iPad 面板全寬」改動造成、不是這輪；待 Andy 同意後重錄基準圖。
- 待決：手機第 5 級固定 30 格？自動降格提案。第 1 級換批目前仍是鏡頭一甩（Andy 沒指定）。
## 0.98.15.6（2026-11-16）
- js/bgfx.js `_lhBgUpdate`：星雲開著（_lhBgFaint）時背景落字定格一張，不跑 RAF；lhBgFxFaint 改呼叫 _lhBgUpdate。
- js/word-space.js：
  - 恆星光暈（L4+ starGlow）改用快取光暈圖 `_lhSpGlowImg(rgb,a)`（128px 放射漸層，drawImage 放大）。
  - 第 5 級縮放殘影：`trailK`＝每格擦除比例，乘在星座線光暈、恆星光暈、hover 光暈上，避免殘影期間半透明光暈疊濃（Andy 回報滾輪縮放時光暈變另一個樣子）。
  - starHi：拿掉字的 shadowBlur 描層，改閃爍式 lighter 疊兩次（0.8k／0.5k）＋放大 6%。
- js/dict.js getCharMark 加 tone 參數（results.js／cards.js 傳 tone）：同注音不同聲調各自依讀音標冷僻（打 ㄉㄚˊ 冷僻、ㄉㄚˇ 常用）。Andy 確認一字兩卡一常用一冷僻是正常結果。
- 待決：自動降格（提案：連續 1–2 秒平均幀間隔超標→降 30 幀，10 秒後再試 60）、手機第 5 級固定 30 幀、筆電 dpr 1.5。

## 0.98.15.5（?v 破快取；已 push，待 Andy 手機驗 crash 是否消失）
- 記憶體修正（js/word-space.js _lhSpRescale 重寫）：只有畫面內＋外圍 1/4 的詞換成目前倍率，畫面外維持打開時的倍率 _lhSp.S0；倍率上限 LH_SP_SMAX＝觸控 4、滑鼠 6；一個詞一個詞直接換（拿掉 nspr 雙份）；一輪換完才讓星系圖重畫。第 2 級倍率 > 2 時不用星系圖。實測（模擬 iPhone）放到最大：「不」706 MB → 9 MB、「愛」272 → 10 MB；各級都 ≤ 17 MB。
- 第 1 級：idle（沒變化就不畫，保留的詞在呼吸才畫）＋整片呼吸改 CSS 縮放畫布（css/panels.css wsBreath、.ws-space.ws-breathe）。模擬手機「不」1466 詞：每秒 96 ms → 0。代價：呼吸時 hover 判定最多偏 1.2%（邊緣約 7px）。
- 第 4 級 fps 40 → 30（60Hz 本來就只有 30）。第 5 級手機 45 格不做（60Hz 只能 60 或 30），等 Andy 選。
- 測試：word-space、golden、layout 128 全過。

## 0.98.15.4（?v 破快取；已 push）
- 功能導覽文字（js/tour.js）照 Andy 給的改：第 2 步（同韻字卡）、第 3 步（一次找雙押、多押；觸控版「兩指縮放」）、第 4 步「空間更大」→「使用完整空間排版」。tour＋golden 47 全過。

## 2026-11-15 效能／記憶體實測（分級表網頁 https://claude.ai/artifact/NUoEJt5851vJEZdNq814Mf 已更新）
- **手機第 5 級 crash 最可能是畫布記憶體**：放大到最大（z 3 × dpr 2 → 小圖 S≈5.66），_lhSpRescale 把「所有」詞（含畫面外）重畫成高解析小圖：「不」1466 詞 706 MB、「愛」478 詞 272 MB，單張恆星小圖 15 MB；第 1～4 級格數低、每格 4ms 畫小圖，6 秒內沒畫完但最後一樣會到。**待 Andy 決定**：只重畫畫面內＋邊緣的詞、手機小圖倍率設上限、舊小圖盡早釋放。
- 效能（「不」1466 詞、CPU 4 倍降速，每秒毫秒）：1→96、2→40、3→165、4→316、5→370（只跑到 42 格）。斷層：2→3 ×4.1 最大、3→4 ×1.9；第 1 級比第 2 級貴（沒用星系一張圖＋整片呼吸）；第 4 級 fps 40 在 60Hz 實際 30。建議見網頁，都還沒改。

## 0.98.15.3（?v 破快取；已 push）
- 星雲恆星 hover 光暈改柔和（js/word-space.js `_lhSpDraw` 的 starHi）：漸層中心 0.8→0.3、stop 改 0/0.3/0.6/1＝0.3/0.16/0.06/0；字發光描層 3→2 層（透明度 ×0.6）；lighter 疊加 0.5→0.2。R 上限、k≥0、0.3 秒淡入照舊。
- 主畫面搜尋國字：搜尋的字無條件排第一張（js/results.js：新 `_lhSearchPins` 從 searchedTerms「安→ㄢ」取字；`_makeJob` 每組把它排最前；displayResults 篩選後被冷僻／破音篩掉的放回來；同聲韻／同聲調模式含該字的組排最前）。「安 打」每個字各自在自己那組第一；注音／拼音不動。注意：打 在資料裡被標冷僻，現在 hideRare 下也會出現。
- 測試：word-space + golden + render + rhyme-journey + parity + smoke 全過；golden 15 檔因排序改變重錄（UPDATE_GOLDEN=1）。

## 0.98.15.2（?v 破快取；已 push）
- 超大星系宇宙（非 organic）也不死釘中央：整組置中後再隨機偏移，最多最大星系半徑 25%（橫向，縱向 ×0.8）；只有一個星系也偏。全是流星（clusters 空）時跳過（不然 Math.min() 爆掉、星雲打不開——word-space.spec 抓到）。

## 0.98.15.1（?v 破快取；已 push）
- 星系擺放加隨機（_lhSpLayout）：星系 > 2 個且最大的佔不到一半詞數 → organic：擺放順序用 n×(0.4–1.6 隨機) 排、螺旋起始角隨機、每步角度 ±0.35 rad、距離 ×0.8–1.2；否則照舊（最大的先放中間）。最後一樣整組外框置中。「愛」每次打開位置都不同；「不」第一批（1457＋9）照舊。

## 0.98.15（2026-11-15 已 push，待 Andy 實機驗）
- 版號 0.98.15（index.html 44 個 ?v、js/safety.js、README、.claude/CLAUDE.md）；內容＝0.98.14.1–.15 全部小修＋下面這條。
- 星系擺放（js/word-space.js _lhSpLayout 黃金角螺旋之後）：整組排好後把所有星系外框（x±r、y±r）的中心移到 (0,0)，最大星系不再釘在原點；畫面打開仍對準 (0,0)。「愛」實測最大星系落在 (−28,−33)。
- 測試：word-space、golden、layout、tour、prefs-tabs 138 全過。

## 0.98.14.15（?v 破快取；已 push）
- 修 hover 恆星「先閃一下」：holo.t0 用 performance.now()（事件當下），rAF 的 t 可能比它早 → k 負數 → 負的 globalAlpha 被忽略、沿用 1 → 第一格全亮。starHi 的 k、_lhSpHoloDraw 的 age 都夾 ≥ 0。
- 恆星 hover 光暈再加強但封頂：R＝min(max(60, 字寬)×1.8, 星系半徑×縮放×呼吸 / 2)；中心 0.8／0.35 處 0.38／0.7 處 0.1；字發光 shadowBlur ≤ R×0.6、描 3 層；lighter 0.5。

## 0.98.14.14（?v 破快取；已 push）
- 恆星 hover 發光退回 0.98.14.6 的強度（R×1.3、中心 0.5、shadowBlur 26 兩層、lighter 0.35）：.12 那次加強是因為 bug 看不到，修好後太亮。
- 凝聚：行星不等恆星（lead 0）。實測原本行星在恆星後 0.78–1.95 秒才 born，加上亂撒在畫面外、easeInOut 慢起步，看起來像等恆星完成。

## 0.98.14.13（?v 破快取；已 push）
- 星際穿越偷跑改 0.7 秒（GO＝max(0.02,(T−700)/T)，T＝730 → 幾乎一開始就換內容），穿越完就看得到恆星。
- 凝聚模式恆星由小變大：w.kb 乘 0.2→1（easeOutCubic），比淡入晚 0.35 秒開始、1.4 秒長完；光暈跟著 kb 一起長。實測 0.5 秒 0.43 倍／透明度 0.36，1.2 秒全長。

## 0.98.14.12（?v 破快取；已 push）
- 凝聚：行星聚回來放慢一倍 3.2–5.2 秒（w.gd）；恆星不變（1.4 秒淡入、先亮 0.7 秒）。
- 恆星 hover 發光大幅加強並修 bug：原本滑鼠停住時恆星被黑洞放大走 mags 分支，發光那段根本沒跑到 → 抽成 _lhSpDraw 內的 starHi()，一般／mags／top 三條路都呼叫。光暈半徑 ×2（最小 80px）、中心 0.85；shadowBlur 48 起描 4 層＋lighter 0.6。

## 0.98.14.11（?v 破快取；已 push）
- 星系呼吸週期改分段線性（_lhSpLayout cl.bp）：10 詞 5.5 秒 → 200 詞 20 秒 → 885 詞 60 秒（封頂），每團 ±15% 隨機；幅度不變（±3% 起，每 50 詞 +0.4%）。例：50 詞 8.6 秒、100 詞 12.4 秒、400 詞 31.7 秒、600 詞 43.4 秒。

## 0.98.14.10（?v 破快取；已 push）
- 第 5 級星際穿越：換內容的時間點從一半（365ms）提前到結束前 0.5 秒（GO＝(T−500)/T，約 230ms），新星系形成跟光線重疊，不再有一瞬間全空（_lhSpWarp）。
- 穿越中再換批不再被忽略：記在 _lhSp.warpNext，播完接著穿越一次（word-space.spec 換批測試靠這個）。

## 0.98.14.9（?v 破快取；已 push）
- 凝聚模式浮現順序：所有星系的恆星放在 queue 第一份（各在自己位置，不置中），lead 0.7 秒後行星才開始一份份聚過來（_lhSpShow queue、_lhSpReveal bornAt＋g.lead）。

## 0.98.14.8（?v 破快取；已 push）
- 凝聚：恆星不亂撒，在自己的位置由透明 1.4 秒浮現（光暈跟著 w.alpha），行星照舊亂撒聚回。
- 全息標籤：只有「中間」才加（N）；字首／字尾不加。

## 0.98.14.7（?v 破快取；已 push）
- 凝聚（第 4、5 級，LH_SP_LV gather）：打開／換批時每個詞（流星除外）先在 ±bound 範圍亂撒（w.gx0/gy0），1.6–2.6 秒用 easeInOutCubic 聚回軌道（_lhSpFrame 浮現那段）；不凝聚的等級照舊從星系中心散開。只多一道位置內插，不增加繪製量。

## 0.98.14.6（?v 破快取；已 push）
- 全息標籤：細拆的第幾字併進位置 →「不（ˋ） · 中間（3） · 四字」（_lhSpClParts）。
- 看全息標籤的恆星大幅提亮（_lhSpDraw 主迴圈 blit 之後）：放射光暈（中心 0.6、0.45 處 0.25）＋一般疊法描兩次彩色 shadowBlur（淺色主題也看得出）＋少量 lighter 提亮，0.3 秒亮起。

## 0.98.14.5（?v 破快取；已 push）
- 第 5 級縮放殘影（Andy 是「要加」不是要修）：LH_SP_LV[5].zoomTrail；_lhSpDraw 開頭縮放後 0.45 秒內不整張清，改 destination-out 擦淡（前 0.12 秒每格留 40%，之後線性收到全清）。坑：擦的 fillStyle 要明設 '#000'，沿用上一格的透明漸層會什麼都擦不到（整片糊掉）。

## 0.98.14.4（?v 破快取；已 push）
- 星雲按「100%」只回倍率（以畫面中心縮放），不再把位置歸零（js/word-space.js ws-pct 按鈕）。

## 0.98.14.3（?v 破快取，LH_APP_VERSION 仍 0.98.14；已 push）
- 星座線光暈（js/word-space.js _lhSpDraw「星座線」）：寬度跟著縮放 zk＝√(z / 這次的 100%)，夾 0.45–2.4；第 4 級起光暈 4 層由外而內（30／18／10／5 px × zk，透明度 .025／.045／.08／.14），整體慢呼吸（5.6 秒一輪，0.72–1）；主線 1.5px × zk（夾 0.7–1.6）、shadowBlur 5 × zk。第 5 級閃爍照舊 1.2 秒隨機，4 層寬度也乘 zk，跟呼吸不同步。

## 0.98.14.2（?v 破快取，LH_APP_VERSION 仍 0.98.14；已 push）
- 全息標籤文字改格式（js/word-space.js _lhSpClParts、_lhSpToneMark；_lhRelShow 傳 cfg.poly）：關聯詞＝國字 · 位置 · 字數（＋細拆的第N字）；這批詞裡該字有 2 種以上讀音（含變調）才在國字後加聲調符號「不（ˋ）」，一聲用 ˉ。顯示全部＝「一聲 · 四聲」。
- 實測：「不（ˋ） · 中間 · 四字 · 第3字」、「愛 · 字首 · 兩字」、「一聲 · 四聲」。

## 0.98.14.1（?v 破快取，LH_APP_VERSION 仍 0.98.14；已 push）
- 全息標籤分段慢慢浮現（js/word-space.js _lhSpClParts／_lhSpHoloDraw）：折線 0.52 秒 → 框 0.24 秒 → 注音 → 字首／中間／字尾 → 幾字 → 第N字（每段隔 0.3 秒、淡入 0.22 秒），段落之間淡色「·」隔開；最後才出「N 個詞」。例「ㄅㄨˋ · 中間 · 四字 · 第3字」。圖例標籤沒改。

## 0.98.14（2026-11-15 已 push，待 Andy 實機驗）
- 版號 0.98.14（index.html 44 個 ?v、js/safety.js、README、.claude/CLAUDE.md）；內容含 0.98.13.1／.2 的細拆星系、四字、手機面板。
- 手機特效警告（js/search-ui.js prefsFxRange 的 change）：短邊 < 600 且觸控，從 3 級以下放手停在 4／5 級 → lhAsk「手機開「精緻／浮誇」特效？」；按「改回預設」退回 3 級。
- 恆星全息標籤（js/word-space.js _lhSpClLabel／_lhSpHolo／_lhSpHoloDraw，_lhSpDraw 最後畫）：滑鼠停在恆星、或觸控按住恆星 0.35 秒 → 從恆星側邊中間拉折線（斜線→橫線，0.26 秒長出來）到框：分類名稱（例「字首兩字 ㄞˋ」）＋「N 個詞」；框角亮角＋淡掃描線；右邊放不下往左。觸控按住放手就收、這次放手不算點擊（drag.held）。圖例標籤也改用 _lhSpClLabel。
- 測試：word-space、golden、layout、tour、prefs-tabs 133 全過；模擬 iPhone 按住恆星、警告、改回預設都驗過。

## 0.98.13.2（?v 破快取，LH_APP_VERSION 仍 0.98.13；已 push）
- 關聯詞字數加「四字」：2／3／4／m（m＝五字以上）。js/word-space.js LH_REL_LEN、LH_REL_LEN_N、_lhRelCat、_lhWsRelList 篩選、字數按鈕（4 顆）；單字配色 3×4＝12 色相；多字配色 li 色偏 [-18,-6,6,18]；圖例排序加第幾字。tests/word-space.spec.mjs 字數按鈕 4 顆。
- 手機（≤600px）展開的星雲面板也貼上緣（拿掉 3.5rem 下移），跟收合鈕同位置；iPhone 13：面板右緣 138px、縮放列左緣 213px 不重疊。
- 「不」現在 10 批 [1466,885,619,574,501,507,467,295,407,295]；最大星系＝中間四字ㄅㄨˋ第3字 1457（XX不X）。
- 「空宇宙」是 Andy 看錯（其實是星系太大跑不出來），不用追。

## 0.98.13.1（小修，只改 ?v 破快取，LH_APP_VERSION 仍 0.98.13；已 push）
- 導覽第一步刪掉「字中間加空白（洋 流）…」那句（第二步已講）。
- 關聯詞星系細拆（js/word-space.js _lhRelShow groupOf）：基本 key 字|位置|字數|讀音 超過 500 詞 → 加第 5 段「第幾個字」；顏色依第幾字轉 ±24° 色相，圖例加「第N字」。
- 分批（_lhSpPages）：批數上限＝星系數(>2 詞)/2，保證每個宇宙至少兩個星系；最大的 B 個星系先各佔一批，再從最小的星系依序配給最大的那批（大配小），其餘照舊放最少的那批。
- 實測：「不」9 批 [1786,1036,644,640,510,477,310,318,295]，每批 2 星系；最大星系仍 1776（「不」在 4 字詞第 2 字）→ 若還嫌大，下一步再細拆（例如照字數 4／5／6 字）。「一」6 批、「的」2 批、「愛」1 批。
- 「空宇宙」電腦上沒重現（舊算法每批都有詞）；懷疑是 iPad 舊詞庫或字首／字尾篩選後整批沒符合 → 待 Andy 說明在哪個操作下看到。
- 測試：word-space、tour、golden 53 全過。

## 0.98.13（2026-11-15 已 push，待 Andy 實機驗）
- 版號 0.98.13（index.html 44 個 ?v、js/safety.js、README、.claude/CLAUDE.md）。
- 手機 vs iPad「不」關聯詞數量不同（6016 vs 2991）：iPad 存著舊設定 lh:lexiconPack＝新酷音（含「不」2957 詞），詞庫包選單 0.98.05 起藏起來切不回來。修：js/wordlist.js resolveLexiconPack 只有 window.__lhPacksOn 才讀存的包，否則一律預設 v096；tests/helpers.mjs 開 __lhPacksOn 讓舊測試照舊。
- 縮放 100% 重新定義（js/word-space.js）：100%＝這次打開時自動抓的縮放 _lhSp.z100（_lhSpFitZoom，約 25% 的詞在畫面裡）；按 100% 回到該倍率＋位置歸零。拿掉 0.98.11.1 的照螢幕縮 Z100。實際倍率下限 LH_SP_ZMIN 0.25→0.1，打開時的自動縮放下限 LH_SP_FIT_MIN 0.2（手機 0.1 只剩恆星看得清）。模擬：iPhone「不」0.2、「一」約 0.2；iPad「不」0.195、「一」0.27。**Andy 若覺得太小／太大→調 LH_SP_FIT_MIN 或 25% 的比例。**
- 分批浮現：_lhSpShow 的 queue 把每個星系切成 48 詞一份（恆星、內圈先），間隔 16–140ms；第一批字約在打開動畫結束（1.2 秒）就出現。
- 手機（≤600px）面板收合只剩小三角形、移回右上縮放列同一排（css/panels.css .ws-panel.min 的 600px media）。
- 測試：word-space、layout、golden、tour、lexicon-packs、corrections-site 165 全過。

## 0.98.12（2026-11-15 已 push，待 Andy 實機驗）
- 版號 0.98.12：index.html 44 個 ?v、js/safety.js、README、.claude/CLAUDE.md。
- 星雲左側面板：短邊 < 600px（手機直／橫）打開時預設收合（_lhSpShow 裡 .ws-panel.min）。
- 手機兩指縮放修（待 iPhone 實測；Chromium 模擬本來就正常）：第一指 pointerdown（isPrimary）先清掉殘留的手指紀錄 _lhSp.pts；擋 Safari gesturestart/gesturechange。若 iPhone 仍不行→下一步加 touchstart/touchmove 的備援縮放。
- 測試：word-space＋layout＋golden 128 全過。
- 0.98.12 追加（第二次 push）：Info 版本號改讀 LH_APP_VERSION（index.html #aboutVer、js/search-ui.js toggleAbout），不再寫死。
- 功能導覽（js/tour.js）：lhTourSteps() 依裝置挑步驟——滑鼠且非 sheet＝11 步；平板／手機跳過 mouse:true 的「自己排版面」＝10 步，有 bodyTouch 的換觸控說法（兩指縮放、長按段落名稱、拿掉「停一下浮出說明」）。範例「安打」全改「洋流」、第一步例子改成跟搜尋框一樣「ㄞ」「ai」「唉」「唉呀」；換批滑桿說明改「上方」。tests/tour.spec.mjs 改用 _lhTour.steps、手機期望 10 步。tour＋golden 47 全過。

### 以下 0.98.11.1 內容一併進 0.98.12
- 手機星雲縮放（js/word-space.js）：根本原因＝恆星加成「每 50 詞 +0.25 倍」沒封頂，880 詞星系恆星 11.8 倍、內圈 5 倍，自動縮放縮到底 0.25 還框不住。改成 300 詞封頂（最多 3 倍，starS 那行）。
  另外 _lhSpZ100()：螢幕短邊 < 800px 時 100% 照比例縮（手機 390 寬約 0.73 實際倍率）；手動縮放下限也跟著縮（_lhSpZoom）；打開時的自動縮放下限仍 0.25。iPhone 模擬：「一」關聯詞打開 34%、字大小正常。
- iPad 直式／橫放手機：底部面板（歌詞、AI）寬度改成 100%（css/responsive.css .side-panel width；tests/layout.spec.mjs 底部面板尺寸期望值跟著改）。
- 手機／平板搜尋框按 Enter／「搜尋」→ blur 收鍵盤（js/search-ui.js keydown，只在 pointer: coarse）。
- 星雲左側面板加收合／展開鈕（js/word-space.js _lhSpBuild 的 .ws-head／.ws-fold，面板加 .min；css/panels.css .ws-head 那幾行）：收起只剩標題列、寬度縮成一行。不存檔，每次打開都是展開。
- 測試：layout＋word-space 86 個全過。

## 0.98.11（2026-11-15 收工）
- 版號升 0.98.11：index.html 44 個 ?v、js/safety.js LH_APP_VERSION、README、.claude/CLAUDE.md。
- 內容＝0.98.10.1～.5 的小修：分批 600±30 不拆星系、超大星系散開、關聯詞依讀音（含聲調）拆星系、100%＝實際 1.5 倍、色偏套全部星系、字卡縫不算空白、星座線一起閃、星雲雙擊才取消、星座線避開星系色。
- 只動星雲，跑星雲／render 相關測試即可；Andy 確認不用補跑全套。

## 0.98.10.5（小修，未升版號）
- 星座線顏色避開星系色（js/word-space.js _lhSpLineGoal，_lhSpFrame 裡漸層 cLineNow）：釘住的詞色相照彩度加權取圓周平均→線用對面色（hsl 75%、深色主題 68% 亮／淺色 40%）；平均向量長度 < 0.45（太分散）→白色（淺色主題用主文字色）；全灰→主題強調色。每次釘／取消重算，約 0.6 秒漸層。
- 實測：紫色星系 → 黃線；「長」跨 2、5 個星系 → 藍線。

## 0.98.10.4（小修，未升版號）
- 第 5 級星座線閃爍改成所有線一起閃（每秒約 20% 機率、1.2 秒；js/word-space.js _lhSpDraw「星座線」的 _lhSp.lineTw）。
- 星雲點空白：一律雙擊才全部取消（拿掉「只選一個時單擊就取消」）；tests/word-space.spec.mjs 跟著改。主畫面字卡區點空白仍是單擊取消。

## 0.98.10.3（小修，未升版號）
- 星雲縮放校正：顯示的 100%＝實際倍率 1.5（js/word-space.js LH_SP_Z100；_lhSpApplyView 顯示、% 按鈕回到 1.5）。實際上下限 0.25–3 沒動 → 顯示約 17%–200%。
- 字卡點空白取消全選：點到字卡之間的縫（.results-grid 本身）不算（js/results.js resultsContainer.onclick）。
- 色偏（明暗 ±0.08、色相 ±35°）改成所有星系都套、每一級都開（_lhSpLayout tintB）；只在打開時算，實測「不」2493 詞打開 81ms。

## 0.98.10.2（小修，未升版號）
- 關聯詞星系再依「這個字在詞裡的實際讀音（含聲調、變調）」拆開：key＝字|位置|字數|讀音（js/word-space.js _lhRelCat 的 rd、_lhRelShow 的 rank/colorOf）。不受「過濾破音字」影響。
- 顏色：每個字詞數最多的讀音用原色，其餘依序明暗 ±0.14／±0.24＋色相 ±18°；圖例標籤後面加讀音（例「字首多字 ㄧ（880）」）。
- 實測「一」：3437 詞分 6 批 [880,786,444,440,439,448]（ㄧ／ㄧˊ／ㄧˋ 拆開後各批較平均）。

## 0.98.10.1（小修，未升版號）
- 分批改「一批約 600±30」，星系一律不拆（js/word-space.js _lhSpPages、LH_WS_SPACE_MAX=630）；同條件的詞放同一個宇宙。
- 超大星系（150 詞起、550 封頂）：每個詞多一點明暗與色相偏移（±35°，量化成 5° 一階）、圈距最多 1.9 倍、每圈只放 1/1.6 → 散得開（_lhSpLayout 的 big／RING／tintB）。
- 實測「一」關聯詞：3437 詞分 6 批 [907,877,603,574,293,183]——超過 600 的星系自己一批，所以後面幾批較少。
- 待驗：超大星系散開後鏡頭是否仍框得住、顏色落差夠不夠。

## 2026-11-15 v0.98.10（已 push；全套 1252＋修正後重跑通過，只剩 rhyme-map-ui:280 舊失敗）
- 關聯詞（js/word-space.js _lhRelShow／_lhRelApply）：一律拿全部的詞，照「字×位置（首/中/尾）×字數（2/3/多）」拆星系（key "字|首|2"）；字首／字尾、兩字三字多字＝_lhRelApply 把不符合的星系（含流星）收回中心淡出（w.off／w.vis 0.45 秒），不重排；換批也重套。顏色 _lhRelColor：一個字＝9 等分色相；多個字＝字分 LH_WS_TONE_C 色系，位置調 l ±0.09、字數調 h ±14（不支援相對色走 color-mix）。圖例按鈕 _lhSp.legBtns 跟著藏。
- 分批 _lhSpPages：多批時 >150 詞的星系平均拆到各批（每批混到各種星系，不會一整批同一色）。
- 星座 55/35/10；第 5 級連線閃爍三層（0.95／0.45／0.18）。星際穿越光線顏色＝隨機抽畫面上看得到的詞色。
- 主畫面：常用／冷僻／取消 → 常用／一般／冷僻（batchMark('normal')）；字卡上的常用度徽章只顯示、不能點（拿掉 handleBadgeClick、cycleCharMark）。
- 凍結的數量列 .results-header.has-sel 改 padding-bottom 1.25rem、margin 0：凍結區含下方留白，字卡不會貼著文字切齊（桌機／iPad／手機都看過）。
- 測試：golden 只有 htmlSha1 變（徽章拿掉 onclick），已 UPDATE_GOLDEN；render.spec showAllRare 和 corrections-site cardCount 明確關掉「過濾破音字」（預設已打勾）。

## 2026-11-15 v0.98.09 追加（版本號不變）
- 星雲（js/word-space.js）：星座 50/41/9（Andy 給 55/45/10 加起來 110，等比例換算）；LH_SP_RING 46→64；恆星光暈半徑＝星系半徑 cl.r 的 1/2、中心不透明度 13%；流星速度 3 倍（135–270）、轉彎速率同乘 3（看起來曲率仍是 0.98.08 的 1/2）、尾巴長＝0.8 秒路程；hover 不再設 w.hot（不定格、不畫膠囊），隱藏鈕跟著 _lhSp.hover；黑洞放大照字大小打折（恆星 0.2 倍，(2.2−s)/1.4）；第 4、5 級 starGlow（恆星後面放射漸層）；第 5 級拿掉 keptFlash、keptBreathe 0.025＋clBreath；第 3、4 級加 whole；keptBreathe 改成數值＝幅度。
- 分批（_lhSpPages）：一批約 500±50、星系整團不拆（超過 550 的星系才切，切法是輪流發牌 i % n，每塊都有常用詞當恆星）；批數＝round(n/500)，星系由大到小放進最少的那批；‹宇宙 n/N› 改成 .ws-page-range 滑桿＋數字（目前那份用重點色，--a/--b）。
- 背景飄字（js/bgfx.js）：1、2 級也有畫布，定格一張不跑（_lhBgUpdate）；lhBgFxIsOn 仍是 3 級以上。
- 中間面板：.options container query，616px 以下藏按鈕圖示、540px 以下換行後靠左；關聯詞彙／顯示全部上下各 12px 置中（.ws-rel-btn margin）。搜尋框上下 padding 縮成約 0.88 倍高；提示字「例如：ㄞ/ai/唉/唉呀」。
- 偏好設定：分頁改名「韻腳地圖」；第 4 級叫「精緻」；子標題統一 0.9rem 主文字色、內容縮排 --pf-in 0.625rem（panels.css 檔尾）；查詢分頁加「顯示與篩選」子標題；韻腳地圖分頁說明移到預覽上面；AI 分頁兩條分隔線併一條。
- 英文：AH＋M（come、some、from）→ㄨㄤ。
- 「過濾破音字」預設打勾（index.html checked；golden.spec 沒指定時明確設 false，golden 檔不用重錄）。
- 星星閃爍：機率 0.015、放大 10%、發光疊兩次。觸控裝置的 .ws-len／.ws-pos 按鈕 min-width 0（44px 最小寬讓三顆擠成直排）。
- index.html 的 ?v= 改成 0.98.09.2（只破快取，畫面上的版本號 LH_APP_VERSION 不變）。**待辦：最後跑一次全套（Andy 要求最後一起測）。**
- 點空白（_lhSpEvents end，pan 沒拖動）：只選一個＝單擊就取消；雙擊（400ms、24px 內）＝全部取消，都不問（_lhSpClearNow 也取消保留）；點過詞會重設 _lhSp.blankTap。
- 星系呼吸照大小：u＝(n−10)/50，週期 bp×(1＋0.1u)、幅度 cl.ba＝0.03＋0.004u（連續）。
- 恆星放大後：內圈詞跟著放大（boost(k)＝1＋extra×0.35×0.5^k，extra＝恆星加成−1）、第一圈半徑多推 0.8×extra 圈、放大的圈間距×boost（_lhSpLayout 的 szOf）。
- 修：換批滑桿移出面板後，畫布的 pointer 處理沒排除 .ws-pages（點不到）；拿掉旋臂開關時誤刪 _lhSpWarp（第 5 級換批報錯）→ 補回，word-space.spec 加真點擊換批測試（第 3、5 級）。
- 詞卡選取（0.98.09）：.ws-card.kept 外框＝savedWords 有沒有這個詞；點＝保留／再點取消；renderSavedWords 呼叫 lhWsSyncKept 同步（保留區打叉、清除全部都會更新）；換關鍵詞再回來照 savedWords 畫。不用 .selected（cards.js、report.js 會抓字卡的 .selected）。
- 隱藏的詞只在這次星雲有效：lhWsClose 清 _lhWs.hidden；換批也濾掉已隱藏的。接任恆星彈簧 k12、阻尼 7（實測約 1.3 秒接手，原本 2.1 秒以上），接任中就畫恆星光暈。
- 恆星照星系大小加成：starS＝sizeOf×(1＋clamp(log10(n/10),0,1))，只放大不縮小（10 詞以下×1、100 詞×2、之後每 50 詞＋0.25）。
- 小星系漫遊（第 3 級起，L.comet）：3–5 詞 32–54、6–10 詞 12–22（流星 135–270），cl.vx/vy 移動家的位置 hx/hy，出 bound 從對面回來。
- 旋臂：拿掉開關，>25 詞的星系一律旋臂、其他同心圓（_lhSpLayout 的 spiral 變數）。
- 旋臂模式（實驗）：星雲左上「旋臂」鈕切換 _lhSpSpiral（不存檔）；克卜勒 om∝(r0/r)^1.5、每星系 2–5 條臂（cl.arms/arm0/twist/ecc）、一圈只放 55%。
- 第 5 級換批＝星際穿越 _lhSpWarp（.ws-warp 疊一張畫布畫星光線 1.1 秒，舊的放大模糊、半途換、新的由小拉近）；第 1–4 級照舊鏡頭一甩。換批滑桿移到畫面正上方中間（窄螢幕 760px 以下移到下方）。
- 背景落字各主題 --fx-opacity +0.04（預設主題 0.28）。第 5 級改名「浮誇」。
- 換批過場 _lhSpWhip：畫布用 element.animate 甩出（240ms、往翻頁方向、模糊 14px＋淡出）→ 同一個 onfinish 裡換內容 → 從另一邊甩進來（420ms）；減少動態直接換。
- 星座線：第 4 級 lineGlow（底下兩層粗淡描線）、第 5 級再加 lineFlash（每條線各自隨機閃，1.2 秒、每秒約 15%，狀態記在 chord 陣列 sg.tw）。
- 恆星光暈與流星尾巴改在 _lhSpDraw 分流（top／mags）之前畫：hover 放大、釘住時不再消失。
- 修 bug：恆星光暈／流星尾巴用字串改 rgba，遇到 oklch 主題色整格報錯（第 4、5 級只剩背景）→ _lhSpRGBA 先畫到 1×1 畫布讀回 RGB；word-space.spec 加測試。第 4 級保留詞只剩外框（拿掉 keptGlow、keptFlash）。
- 韻腳地圖分頁：說明併成預覽的子標題「…大小和顏色。預覽：」一起凍結；模式三鈕外框貼齊（#mapSettingsSection .rm-seg padding 0）。
- 導覽（js/tour.js）：結構沿用，只更新「一次找雙押」（星雲操作、換批滑桿）和「偏好設定」兩步的文字。

## 2026-11-15 v0.98.09（已 push，待 Andy 實機驗收；全套 1279 通過，rhyme-map-ui:280 是舊的）
- 中間面板：「顯示全部」改成 index.html #wsAllBtn（跟 #wsRelBtn 同位置、滿版，查整個詞才出現；word-space.js _lhWsDraw 只設 disabled）；.results-section 上距 1.25rem、.ws-header 下距 1.25rem（數量列上下等距）；字卡模式 #batchPanel 緊接比對分頁、回報 margin-inline-start:auto 靠右，選項列小按鈕 padding 改 sp-2 才放得下（css/panels.css 詞卡段落）。平板截圖已更新。
- 流星：曲率 0.002–0.008（原 0.015–0.05）；尾巴改一條漸層漸細三角形（照前進方向、長約 1.6 秒路程），拿掉 trail 陣列。
- 行星速度：每圈照該圈詞平均常用度調速（1.55−1.1×avgN，大詞圈慢約 0.45 倍、小詞圈快約 1.55 倍；同圈共用速度不互撞）。
- 星座第 4 點起：一條 40%／兩條 45%／三條 15%（_lhSpPin）。
- 耗電：離開星雲後實測 rAF 有停、CPU 回到進去前；持續吃的是背景飄字（bgfx.js）。飄字改成每字一張小圖（_lhBgSprite，換主題／dpr 重畫），第 5 級上限 60fps；關星雲時清掉 _lhSp.words／queue 等（放掉小圖與星系圖）。無頭量測第 5 級閒置 12%→8.7%。
- 英文：ER 不再走暗 L（world、girl→ㄦ）；AH 單音節 ㄜ／ㄤ（love、up→ㄜ，done→ㄤ）；個別字 LH_EN_WORD（what ㄚ、one/won ㄨㄢ、fun/run ㄨㄤ）；AH T 的 -rate→ㄨㄟ（accurate）。待確認：AH＋M（come、some、from）維持ㄢ沒動。

## 2026-11-15 v0.98.08 追加（版本號不變；已 push，全套 1283 通過）
- 搜尋框提示字改「ㄞ/ai/唉/唉呀」，手機電腦同一句（拿掉 js/search-ui.js 換提示字的程式）。
- 星雲：第 1 級不轉（orbit 0，只剩整片呼吸＋保留呼吸），第 2 級 24fps（LH_SP_LV）。
- 點選判定（_lhSpHit）：重疊時選中心離游標最近的詞（黑洞放大讓鄰居蓋住游標下的詞，原本會點到鄰居）。
- 英文韻腳逐條重看（js/rhyme-core.js LH_EN_VOWEL／LH_EN_DARK_L／lhEnKeyRhyme）：AA＋N/M→ㄤ（on、calm、want）；AH 單音節重音→ㄚ／ㄢ（love、one），多音節弱讀→ㄜ／ㄣ（accurate、button）用 _lhEnSyl 判斷；OW＋N→ㄨㄥ（alone、phone）；暗 L 加 AA、AH、ER→ㄡ（doll、people、world）；拼字猜測加 -le→ㄡ、-tion→ㄣ。限制：字表沒記重音，above、enough 這類重音在最後的多音節字會被當弱讀。

## 2026-11-15 v0.98.08（已 push，待 Andy 實機驗收；全套 1281 通過，rhyme-map-ui:280 是舊的、:156 單跑會過）
- 星雲五級照「星雲效果分級表」（https://claude.ai/artifact/NUoEJt5851vJEZdNq814Mf）Andy 的勾選（js/word-space.js LH_SP_LV；0＝系統減少動態，完全靜止）：
  - 1：24fps、軌道 0.6 倍、拖到哪停在哪（拖恆星整團走）、停住＝膠囊＋變粗發光、保留的詞呼吸、整片星雲一起呼吸（_lhSp.zb，_lhSpZv）。
  - 2：20fps、不轉、星系一張圖（_lhSpClImg，cl.ver 變了或縮放換級才重畫，>2048px 不做）＋整團呼吸（cl.b、cl.bp）、黑洞放大（240px、最大約 2.3 倍）、保留的詞呼吸、拖到哪停在哪。
  - 3：30fps、軌道 0.6、流星（微彎、較快）＋尾巴＋加亮、甩動拉回、保留＝外框＋柔光、黑洞放大。
  - 4、5（40／60fps）：再加水彩偏移（排版時 jitter）、行星晃動、恆星飄移與互斥、保留閃＋光暈、隨機星星閃爍（每秒約 5 顆，常用最多多 15%，亮時放大 6%）。
  - 每級：綻放浮現、保留＝外框、停住＝膠囊。拖曳放手的共用收尾 _lhSpSettle（行星換新軌道）。
- 英文暗 L：hell、well、tell 歸ㄠ（和「好」同族），-ool→ㄨ、-ol→ㄡ、-eel→ㄧㄡ（js/rhyme-core.js LH_EN_DARK_L、lhEnGuess）。
- 韻腳預覽「像辛得勒名單」併到上一行；預覽上方多出的空白拿掉（#mapSettingsSection > .lm-preview-block:first-child）。
- AI 服務商說明文字照 Andy 版本；常用度預設改前 60%（lhAiTune freq 40）。

## 2026-11-15 v0.98.07（已 push，待 Andy 實機驗收；全套 1283 通過）
- 星雲（js/word-space.js）：恆星飄速落差加大（_lhSpLayout k＝2.6→0.45 × 恆星常用度 1～1.8，約 10 倍）；開場縮放改看 25%（_lhSpFitZoom p25）；畫小圖改時間預算（浮現每幀 ≤6ms、縮放重畫每幀 ≤4ms，手指／滑鼠按著時暫停 _lhSpRescale）。
- 星雲點詞＝釘住＋保留（saveWord），再點＝取消兩者；拿掉 📌，只剩右上角隱藏鈕（槓掉的眼睛 LH_SP_EYE_OFF）；點空白不再取消選取；面板 .ws-clear「取消選取」兩下確認（_lhSpClearAsk，同保留池清除全部，會一起取消保留）。
- 星座（_lhSpPin）：2 點一線、3 點三角形；第 4 點起新點連 1～3 個舊點（45/35/20%），機率 ∝ 1/距離²，夾角 <2° 不連；拿掉點後落單的點就近連一條。
- 第 5～9 點各級效果：先不改程式，做了對照表 https://claude.ai/artifact/NUoEJt5851vJEZdNq814Mf 等 Andy 勾完貼回。
- 偏好設定：背景動畫改滑桿 #prefsFxRange（簡單／省電／預設／流暢／全開，無說明）；AI 分頁用量在上、服務商在下，說明文字移到服務商下拉下面；候選上限預設 300（state.js AI_POOL_MAX）、常用度預設前 40%（lhAiTune freq 60）。韻腳預覽歌詞縮短、預覽 sticky 凍結。
- AI：Jev 加回（ai-client.js BYOK_PROVIDERS.jev，kind 'jev'，POST /v1/systemone 一題 choice、候選詞當選項 ≤255，byokJevRank 照機率排）；其他要寫文字的功能用 Jev 會白話報錯。AI 造詞暫停（generateAISuggestions 不呼叫 generateAIWords，函式保留）。結果說明改「從 yy 個詞（yy/xx）中，挑出 zz 個」。AI 會參考：關掉＝灰底（不劃線）、沒歌詞時灰色「歌詞」不能按、閃框不被切（.ai-ref padding 3px）。
- 版面：詞卡同聲調／排除借韻緊接比對方式、回報移到選項列最右（#wsRepSlot）、顯示全部和數量同一列；AI「回報」改成跟中間一樣的 batch-btn btn-report；AI 詞卡至少兩欄、7rem 起自動多欄；主畫面「找到 N 個字」前加彩色韻腳（results.js _lhRhymeTags）。
- 待驗：Jev 能不能從瀏覽器直連（CORS）、choice 選項上限 255。

## 2026-11-15 v0.98.06（已 push 7056550，待 Andy 實機驗收；全套 1284 通過）
- 背景動畫與特效改 1–5 級（js/bgfx.js lhFxLevel／lhFxSetLevel，lh:bgFx 存 '1'～'5'，舊 off→1、on→3，預設 3；偏好設定外觀 #prefsBgFx 五段＋說明，js/search-ui.js _lhPrefsBgFxSync）。
  - 星雲各級（js/word-space.js LH_SP_LV）：1 靜止、不逐幀畫（有變化才畫）、滑過直接變粗發光、保留＝外框、詞不能拖；2 靜止＋Dock 式靠近放大、拖了彈回、保留＝外框＋柔光；3 30fps、軌道 0.6 倍、無團互推、保留閃（便宜版）；4 40fps 全效果；5 60fps 全效果。背景飄字 1–2 關、3 約 20fps 字少、4 30fps、5 60fps。
- 星雲：保留閃爍 1.2 秒一次（快一倍）；📌 再按＝取消保留（removeSavedWord）；縮放時不重畫小圖，手停 160ms 後在背景照新縮放整批畫好再一次換上（_lhSpRescale）；打開時面板慢慢收走 1.2 秒（body.ws-in），這段時間先畫小圖，之後一團團浮現（_lhSpReveal、queue）；流星走弧線（cv）、尾巴沿軌跡、加亮；恆星飄速照團大小分 20 級＋恆星越不常用越快；超過 800 詞「宇宙 1/n」翻頁（_lhSpPage，.ws-pages）；關聯詞加字數篩選兩字／三字／多字可多選（_lhRel.len）；關聯詞圖例固定 開頭→中間→結尾。
- 保留池清除全部：不跳視窗，按鈕變「確定清除 N 個？」4 秒內再按（js/panels.js lhSavedClearAll）。導覽第 2 步文字更新（js/tour.js）。
- 三直排收起一邊：平板／窄桌機 lhPanelRoom 改成 --lp-room／--rp-room 逐漸縮（主畫面最窄後再拉會整塊移過去，不跳）；電腦 dock 三直排照完整三欄排、收起那欄空著，拖交界到中間最窄時吃收起那欄的位置（js/dock.js lhDockRender／_dkResizeStart）。
- 韻腳與句構設定：預覽完整顯示不捲；三個細項一行；大小＋濃淡一行；標記位置改「靠左欄／靠右欄」（舊 tail 自動轉 left，js/rhyme-core.js）。
- AI：AI 會參考三樣變開關（預設有標籤或情境時歌詞關；歌詞送整首）；偏好設定 AI 分頁改「服務商下拉＋一行金鑰」：Anthropic、OpenAI、Gemini、xAI、Groq、DeepSeek、Ollama、其他 OpenAI 相容（本機／自訂存 lh:aiLocal，測試連線讀 /models）；Jev 不支援（判斷型模型不產生文字）；模型選單每家一組。用量三滑桿 lh:aiTune（一次幾個 8–60、候選上限 40–1000 預設 120、常用度前 %）；候選詞照常用度排名送前 N，AI 挑走的扣掉下次往後補（js/ai-generate.js）。
- 待驗：各家直連的 CORS（xAI、DeepSeek 不確定瀏覽器能不能直接連）；OpenAI 新模型不送 temperature。

## 2026-11-14 v0.98.05（已 push，待 Andy 實機驗收）
- 星雲改 canvas（js/word-space.js 後半）：一張 .ws-canvas 畫全部；每個詞先畫成小圖（字＋淡光暈，_lhSpSprite，縮放跨半個八度才重畫、每幀最多 60 個），每幀只貼圖；停住／釘住的詞畫膠囊外框光暈在最上層；保留的詞 lighter 疊光 2.4 秒呼吸；流星尾巴 6 段漸淡；星座線 _lhSp.segs。點擊用 _lhSpHit 自己算；📌✕ 是真按鈕 .ws-acts，只浮在游標停住（觸控：最後釘住）的詞上。顏色經 .ws-probe 換成 canvas 看得懂的值（_lhSpColor／_lhSpTheme，每次打開重讀）。dpr 最多 2。量測：481 詞 60fps。
- 釘住的詞再點一次＝取消釘選，滑鼠還停著也不會再亮（_lhSp.mute，離開再回來才亮）。
- 自訂詞彙（新檔 js/custom-words.js，載在 word-space.js 前；lh:customWords 加進 safety.js 登錄、scan 29 鍵）：設定 → 查詢與詞庫，詞庫包區塊先 hidden（邏輯不動，測試會打開它）。新增（2–6 字，自動猜讀音）、全域／只在這首歌、清單改讀音（驗證節數與注音）、勾選刪除、重設全部。lhCwMerge 讓詞卡、星雲、關聯詞彙一起索引，自訂詞排最前、卡片右上「自訂」；換歌 lhCwSongChanged 重畫。備份檔還沒包含自訂詞。
- 歌曲顏色標籤：song.color（#rrggbb，壞值讀入時拿掉、匯入驗證）；分頁列最後「●」開選色（角色同一組 8 色＋無），分頁上方色條、歌曲清單歌名前色點（js/songs.js lhSongSetColor、js/lyrics.js _lhSongColorPop）。
- 保留池「清除全部」（先 lhAsk 確認，js/panels.js lhSavedClearAll）；標題「韻」「器」只帶 10% 強調色、不發光。
- 測試：新增 tests/custom-words.spec.mjs；word-space 改用 _lhSp 狀態與 _lhSpScreenOf 定位、加「再點取消釘選」；split-tags 36 個 js；lexicon-packs 打開藏起來的區塊。全套只剩舊的 rhyme-map-ui:280。

## 2026-11-14 v0.98.04（已 push，待 Andy 實機驗收）
- 星雲開關動畫分段（js/word-space.js _lhSpShow／lhWsClose）：body.ws-leave 三塊面板先收走 0.45s → 0.48s 後才顯示星雲、加 ws-open 淡入；關閉反過來。背景飄字改成非常淡（js/bgfx.js lhBgFxFaint，×0.28），不再整個藏起來。
- 關聯詞彙（新）：查單字選了字卡 → #wsRelBtn（index.html，results-section 上方；js/cards.js updateBatchCount 開關，body[data-q=char] 才顯示）→ lhWsRelOpen：詞庫裡含選取字的 2–6 字詞（_lhWsRelList），左上「字首／字尾」二選一或都不選（.ws-pos）；分團＝字＋位置（任意）或字＋字數；圖例大類＝每個字。_lhSpLayout 改吃 cfg（groupOf／headOf／colorOf）。
- 詞卡回報：.ws-header 數量那列右邊 .ws-rep（回報 → 挑詞卡 report-picked → 送出回報（n）／取消），送 kind:'word'。
- 星座：第五點起的額外連線，和現有任何一條線夾角 < 2° 就改試別的點（_lhSpPin）。
- 軌道「水彩筆」：同圈半徑偏差 ±30% 間距、角度偏差 35%、每個詞呼吸幅度 3–7（同速度，彼此距離不變）。
- 拿掉：句構分析面板的「關閉句構」（點外面／Esc 收）、星雲的「取消選取」（點空白處）。
- 「顯示全部」加星形 icon；標題「韻」「器」低調混強調色＋微光（.h1-cap）；Moon 字卡底色 #f7eed6（更淺）。
- 歌詞面板寬 ≥ 畫面一半＝lp-wide（自由／吸附、分頁出現）。
- 平板／窄桌機：左右面板收起時主畫面留在原地（js/panels.js lhPanelRoom → body.lp-room／rp-room 保留位置；放不下、縮放、拖交界時重算），面板滑出動畫 0.38s 同歌詞展開曲線。dock（寬螢幕分割）沒動。
- 測試：line-analysis、line-audit、word-space（關聯詞彙、詞卡回報）、editor-layout、lyrics-editor 跟著新規格；visual 快照更新；transition 額度 +1。全套 1118 通過，只剩舊的 rhyme-map-ui:280。

## 2026-11-14 v0.98.03（已 push，待 Andy 實機驗收）
- 歌詞面板＝完整編輯器（js/lyrics.js lhLpFull／_lhLpSync／lhEditorToggle；css/panels.css 檔尾）：平板、電腦按「展開」不再開浮動面板，body.lp-full 讓 #leftPanel 貼著原本的邊拉到整個可用範圍（transition 只在 lp-anim 0.42s）；歌詞欄寬 ≥ 44rem（不管是展開還是拖交界）＝body.lp-wide：#lpTabs 歌曲分頁、#canvasTools 才出現，lhEditorIsOpen() 也回 true（自由畫布、分列拖曳跟著）。Esc／再按「收回」收回。手機（≤ 900）照舊浮動面板。songs.js 改名錨點也找 #lpTabs。
- 星雲：同一圈共用扁度／傾角／速度（只留很小的偏差，不再越轉越擠）；彈簧拉回慢三倍（K 0.155、阻尼 0.53）；團太近會在約 12 秒內慢慢互推；星座兩點就連線、三點以上頭尾相連、第五點起七成機會多一條隨機對角線（_lhSpPin／chords，path）；點空白處＝取消選取；保留的詞疊一層更亮的發光字慢慢閃（.ws-txt::after）；聲調色：支援 oklch from 時從強調色每聲轉 72°，一團＝第一、二字聲調色互混（_lhWsToneMix）；面板寬 10rem。
- 恆星被隱藏：剩下最常用的詞慢慢飄到中心接任（_lhSpPromote，rising）。釘住的詞被隱藏：從星座拿掉、前後點直接接上、相關對角線拿掉，之後再釘的接在最後。修：按住恆星還沒拖時整團被拉到畫面中央（frame 裡 star && free 才帶整團）。
- 詞卡字距一個半形空格；Moon 字卡／詞卡底色 --char-card-bg #f1e3bd；查詢器標題列按鈕墊 86% 容器色＋強調色。
- 測試：編輯器相關（lyrics-editor、canvas、dock、workflow-polish、layout 流程）改成新行為；sections-audit transition 額度 +2。全套 1116 通過，只剩舊的 rhyme-map-ui:280。

## 2026-11-14 v0.98.02（已 push，待 Andy 實機驗收）
- 星雲開著時把交界把手（.pane-divider、.dock-divider）藏起來（panels.css body.ws-open）。
- 平板三直排：一邊收起來，另一條交界照樣能拉（panels.css 改成 lp-open／rp-open 各自顯示；js/panels.js _lhPaneClamp 收著的那邊寬度算 0）。交界線改放在面板和主畫面中間的空隙（寬＝--page-pad），不再蓋到面板邊的收合分頁；拖曳改照移動距離算（不跳）。layout-lib 觸控稽核豁免 .pane-divider。
- 詞卡注音／拼音上色（js/word-space.js _lhWsPhonEl）：第 i 個字用 search-highlight-(i+1)；同母音標韻母、同子音標聲母、同讀音整個標；跟著「標記搜尋」開關。
- (i) 置中：直立、字距 0、行高 1（base.css 檔尾）。「AI 建議」標題不換行（.ai-title-group nowrap）。
- 平板加到主畫面（display-mode standalone／fullscreen＋coarse＋≥768）：--pad-t 多 1.25rem 讓開 iOS 狀態列。
- 待討論（未動）：第 3 點「展開完整版」改成面板拉寬到接近全螢幕、仍貼著原本的邊；夠寬才出現自由／吸附等按鈕。牽動 lyrics.js lhEditorOpen（把歌詞搬進 #lyricsEditor 浮窗）、canvas.js、歌曲分頁，先跟 Andy 確認設計。
- 測試：editor-layout 加「一邊收起來仍能拉」。全套除了這輪改到的檔都綠，重跑受影響檔 170＋13 通過。

## 2026-11-14 v0.98.01（已 push，待 Andy 實機驗收）
- 星雲（js/word-space.js）：軌道改成每個詞各自隨機的半徑／橢圓扁度／傾角／起始角／速度（_lhSpOrbit）；恆星在 D 範圍內慢慢飄（_lhSpDrift＝和最近一團空隙的一半，兩團各飄各的碰不到）；甩出去的行星被恆星像彈簧拉回軌道；拖恆星＝整團被沖散跟著走，停下後那裡變新的家；釘 3 個以上照順序連星座線（svg .ws-stars，線寬不隨縮放）。
- 顏色：第一個字聲調決定色系（LH_WS_TONE_C 五色），同團每個詞依常用度＋隨機混 --text-primary／secondary 出深淺。
- 左上面板固定 14rem 一欄：一～輕聲開頭五顆，點開顯示該聲調開頭的組合（.ws-sub），點組合導覽；取消選取連星座一起清。
- 已保留的詞：不留圖釘、不加外框，整個詞慢慢閃（lhPulse 2.4s）。
- 「顯示全部」同「新增段落」「提供詞語建議」高度規則（panels.css html .ws-expand-btn）。三塊側邊分頁拿掉 title 提示文字（aria-label 保留）。
- 詞卡：字跟字之間兩個半形空格（white-space: pre），欄寬 8.5rem→7.5rem、手機 7rem→6.125rem（×0.88），高度不動。
- 測試：word-space 加圖例收納、星座線。全套 1115 通過。

## 2026-11-14 v0.98（已 push，待 Andy 實機驗收）
- 補充：選項列（字卡模式鈕＋批次鈕，含手機 #m-batchPanel）搜尋欄空的時候收起；查單字顯示原本那兩組、查整個詞換成同排樣式的「同母音／同子音／同讀音」（三選一）＋「同聲調」「排除借韻」（可多選）。
  - 切換：js/results.js displayResults 設 body[data-q]=none/char/word；CSS 在 panels.css .ws-header 附近（.q-char／.q-word）。index.html #wsModeGroup、.ws-filters；search-ui.js 模式鈕改綁 .mode-button[data-mode]。
  - js/word-space.js lhWsMatch 加 mode：initial＝每字 _effInitial 相同；same＝至少一字 stripTone 讀音相同，其他字押韻（受排除借韻影響）或同聲母。排序固定 p 大在前。詞卡標題的勾選框拿掉。
- 第 3 輪 18 點（同一個 commit）：「顯示全部」改名、bgfx 開啟時隱藏＋用歌詞／標籤／情境的字詞、📌✕ 圖示、75% 起始縮放、字級依常用度 2.5×、行星繞恆星、流星、取消選取＋常用度滑桿、圖例可點跳轉、10 色、✕ 關閉、三直排三角分頁（data-dk-side，中間不收、兩側可收）、導覽 11 步、(i) 陽刻、新角色就地輸入名稱＋顏色。
- 測試：word-space 加同讀音（誇張→誇獎、看漲、跨行）與選項列切換；golden／layout／report-entry 因選項列平常收起改成先搜尋或直接點。全套只剩舊的 rhyme-map-ui:280。
- 待驗：側邊三角分頁觸控寬 18px（低於 44px 建議，依 Andy 指定 40% 寬，測試已豁免）；圖例超過 10 團顏色會重複。
- 版本 0.98（?v=、關於、README、LH_APP_VERSION、.claude/CLAUDE.md）。

## 2026-11-14 v0.97.03（已 push，待 Andy 實機驗收）
- 0 「自訂」主題起始色改冷調鼠尾草紙＋覆盆子紅（css/base.css :root），和 Moon 分開。
- 1 觸控選字列躲開系統拷貝／貼上選單：選取在上半貼可見範圍底部、下半貼頂（js/rhyme-map.js _lhMapBarPlace）。
- 2 導引線閃爍亮 40%／暗 15%：lhPulse 改吃 --pulse-hi／--pulse-lo（預設不變），.cv-guide、#lhRowGuide.snap 設 0.4／0.15。
- 3 頁尾 (i)（.about-btn、手機 .about-btn-mobile）土耳其綠（css/base.css 檔尾）。
- 4 自由畫布右鍵不再平移（js/canvas.js），左鍵拖空白處／中鍵照舊。
- 5 詞卡＋詞宇宙（新檔 js/word-space.js，載在 results.js 之前；CSS 在 panels.css 檔尾）：
  - 「安打」（2–6 字、無空白、可含 *）＝查整個詞的韻；「安 打」照舊。displayResults 一開始問 lhWsRender，所有重畫路徑都會走到。
  - lhWsMatch：每個字都押（lhRhymeMatch，strict＝排除借韻），可加同聲調；常用（p 大）在前；詞卡每頁 240 張、捲到底再補。點詞卡＝保留；可拖到歌詞（.char-card data-char）。
  - 「✦ 展開詞宇宙」：body.ws-open 讓三塊面板 translate 往左／上／右收走（ws-anim 期間才有 transition）；bgfx 加深 ×2.4（lhBgFxBoost）。最多 800 詞，依聲調組合分群上色＋圖例，開啟時自動縮放（最小 55%）。
  - 互動：滑過＝定格＋光暈＋淡淡「保留」「隱藏」；單擊＝釘住；拖曳甩動（摩擦減速）；空白處拖＝平移；滾輪／雙指／± 縮放；Esc／收合。隱藏的詞存在本次工作階段，清單也拿掉。
- 測試：新增 tests/word-space.spec.mjs；golden word-anda／word-aiqing 改輸入「安 打」「愛 情」（結果相同）；選字列、右鍵平移、重設顏色、split 順序、transition 上限（WS_EXTRA 5）跟著新規格改。全套只剩舊的 rhyme-map-ui:280。
- 版本 0.97.03（?v=、關於、README、LH_APP_VERSION、.claude/CLAUDE.md）。

## 2026-11-14 回報 10 點（?v=0.97.1，已 push，待 Andy 實機驗收）
- 1 匯出 icon 改往上箭頭（index.html #exportToggle）。
- 2 刪除段落確認窗：只留標題、按鈕「刪除｜取消」（js/sections.js lhSecRemoveAsk；js/ui-common.js lhAsk 沒內文就藏 #lhAskBody）。
- 3 吸附分列不再限 > 900：手機、平板直版也能拖標題列排版（js/sections.js lhRowsDragOn、js/canvas.js _lhRowsOn、css/panels.css 兩段改 @media all）。
- 4 角色改字色：鏡像層 span.rl 字色＝角色色混主題文字色（淺底 55%、其他 75%，tests/roles 量 4 主題對比 ≥ 4.5）；段落 .rl-text 時輸入框字透明、鏡像層字顯示；打字中 .rl-typing 退回輸入框的字（js/roles.js input 監聽加、js/rhyme-map.js lhMapPaint 拿掉）。
- 5 自由畫布貼齊別張卡片相反邊時留 1px（js/canvas.js _lhCvSnap 的 theirs - mine）。
- 6 雙指只縮放、不平移，錨點固定在兩指落下時的中點（js/canvas.js pinch）。
- 7 導引線：--snap-guide #ff2da0（base.css :root）混 80% 半透明，沿用 lhPulse steps(1) 0.4167s＝2.4Hz 閃；減少動態不閃。
- 8 「歌曲」鈕：panels.css 同權重 .song-toggle（卡片底）較晚載入蓋掉綠色 → base.css 改 html .song-toggle，字色 --song-btn-ink。
- 9 三直排：中間那塊不給收合（dk-mid-lyrics／dk-mid-ai 藏小三角與分頁）；查詢區換到側邊時有「查詢」側邊分頁（.results-side-tab，dk-rs-l／dk-rs-r），收起＝dk-rs-fold 貼邊只露分頁，存 resultsPanelCollapsed；同側抽屜面板收著時不讓查詢區收（避免分頁疊在同一邊）。js/dock.js lhDockRender／toggleResultsPanel、css/panels.css 檔尾。
- 10 未修：Chromium 模擬 iPad／iPhone 的四主題變數與元件顏色和電腦完全相同；Playwright WebKit 在這台機器卡住無法比對。疑似 iOS 畫 SVG 雜訊質地（feTurbulence）不同、或 True Tone／夜覽。等 Andy 給同主題的電腦＋iPad 截圖再決定（可選：把質地烤成 PNG）。
- 測試：全套只剩舊的 rhyme-map-ui:280；roles 改測字色、canvas 吸附改 407、scan 鍵數 28。

## 2026-11-14 v0.97（已 push）
- 版本號 0.97：index.html ?v=0.97 與「關於」、README、js/safety.js LH_APP_VERSION、.claude/CLAUDE.md。
- 「歌曲」鈕所有主題都是土耳其綠 #4fd1c5＋深色字（css/base.css 檔尾；style.spec 白名單只留 #4fd1c5）。
- 新增段落／提供詞語建議：固定 height 2.25rem（不是 min-height，實機上圖示＋字會撐高其中一顆）。
- 平板側邊面板拖曳不帶整頁：js/panels.js 檔尾 touchmove 攔截（> 900、往那方向沒有可捲元素就 preventDefault）；觸控裝置 html overscroll-behavior: none（桌機不加，會讓 Mac End 鍵變捲動）。
- 待實機確認：iPad 上文字框內拖選取把手不受影響。

## 2026-11-14 回報 10 點＋選字列（?v=0.96.42，待 Andy 實機驗收）
- 1 寬螢幕吸附門檻 1600→1400（比 13 吋 iPad 橫放 1376 寬、且是滑鼠）：js/layout.js LH_MQ_DOCK；測試在 tests/helpers.mjs 設 window.__lhDockMinW=1600 沿用舊門檻。
- 2 美術：寬螢幕兩側標題列往上／左右延伸貼齊面板（panels.css 檔尾「美術修正」）；新增段落與提供詞語建議同 2.25rem 高、同字級；電腦上左側面板 ⋮⋮ 也隱藏（手機平板左側保留，手指要靠它拖）；保留池內容加內距＋fill-soft 底；「歌曲」鈕土耳其綠（css/base.css 檔尾，淺 #16766f／深 #4fd1c5，style.spec 白名單加這兩色）。
- 3 電腦字卡也縮 8%：css/responsive.css 平板那組改成 (min-width: 441px)。
- 4 浮動列查韻／AI：選 5 個中文字內就整組查（慢吞吞＝ㄢ ㄨㄣ ㄨㄣ），更長退回最後一字（js/rhyme-map.js LH_MAP_MULTI_MAX）；讀音列仍看最後一字。
- 5 自由畫布拉右下角：右緣／下緣吸別張卡片的邊、Shift 等比例、Alt 不吸（js/canvas.js _lhCvSnap mode）。
- 6/7 主視窗拖放：結果和現在一樣（版型＋位置相同）就不提示、不動（js/dock.js _dkShape）；原本會把比例砍半。
- 8 三直排的側邊分頁只給外側：歌詞在最左（dk-tab-l）、AI 在最右（dk-tab-r）；排到中間改小三角形。
- 9 段落設定選單拿掉「關閉設定」（點空白、Esc 關）。
- 10 金幣往上噴 ×1.2（落下不變）；token 文字改寫在「回報詞語」右邊 #aiStatus，4 秒後 WAAPI 淡出（不管特效開關都顯示）。
- 選字列：選字前後那一列高度不變（不推擠）、已選字同一行左右捲、黏頂底色帶面板紋理（css/base.css「已選的字」）。
- 測試：全套 1275 過；新增 canvas「拉大小吸附＋Shift」；截圖基準更新。

## 2026-11-14 收尾 11 點（?v=0.96.41，待 Andy 實機驗收）
- 1 三直排收起一側仍算三直排：js/dock.js lhDockRender 改看整棵樹（含收起的）判斷 dock-classic。
- 2 拿掉 ⋮⋮：主視窗三個標題列的 ::before 與 1.5rem 左內距刪掉（css/panels.css「三個標題列」）；完整編輯器的 .section-handle 視覺隱藏、Tab 仍可聚焦（panels.css 檔尾）。左側窄面板的 ⋮⋮ 保留（觸控在那裡只能抓 ⋮⋮）。
- 3 新增段落＝提供詞語建議同色（--action-bg）。4 保留池內容區加框＋左邊重點色，和標題列連成一塊。
- 5／9／10 吸附分列（js/canvas.js 檔尾「拖卡片之間的縫」）：同列直縫拉寬度（段落 rw，120 格）、隔空吸到別列的縫（3 格內，Alt 關閉）、拖曳中就有導引線 #lhRowGuide；兩列之間橫縫＝上高下矮（列首段落 rh，px）；雙擊縫回預設；一步復原。純函式 js/sections-core.js lhRowSpans、lhRowsApply（成員變動的列清掉 rw／rh）；undo.js _sig 含 rw、rh。格線改成 column-gap 0、卡片用 --r-ml／--r-mr 分攤縫寬（原本 119 個欄間距會把卡片擠出右邊）。拖排預覽框 z-index 850→955（被 950 的編輯器蓋住，所以「放開才出現」）。自由畫布吸附拿掉 50% 中線。
- 6 平板：編輯器標題列觸控可拖（touch-action:none），名稱鈕／▾ 在觸控時也能當起點（觸控校正會把手指吸到名稱鈕）；setPointerCapture 延到真的開始拖，點名稱鈕照常開選單；移動／放開改聽 document。
- 7 自由畫布手掌：根因是卡片都在畫面內時畫布沒有可捲範圍。_lhCvExtent 在卡片外多留 75% 可視區（::after 撐開）；單指拖卡片內任何非標題列／按鈕處都平移。副作用：Mac 的 End 鍵＝捲動，canvas.spec 縮放測試改用 setSelectionRange。
- 8 設定「韻腳與句構」：預覽移到最上面並 sticky（只在 ≥600×600；手機仍一起捲），預覽自己最高 11rem。
- 11 重點跟隨：偵測仍只看指標所在段落，浮出顏色改整首歌（js/rhyme-map.js _lhHvBoxesOf）。
- 測試：全套 1273 過，只剩舊的 rhyme-map-ui:280；新增 editor-layout「拖卡片之間的縫」；lyrics 三張截圖基準更新；line-analysis-ui 預覽順序／黏頂改新規格。
- 沒做：橫縫的 y 隔空對齊（整列等寬，橫縫本來就是整條對齊）；單欄（沒有並排）時沒有拖縫（那時不是格線，改成格線會動到拖曳排序的落點線）。
- 未驗：iPad 實機（觸控校正、單指平移、捏合）只用 Chrome 模擬測過。

## 2026-11-14 批次 1–3（?v=0.96.36，待 Andy 實機驗收）
- 批次 1（d76cdf4）：標籤晶片移到「標籤 ＆ 情境」標題列（index.html 405，css/panels.css 單行橫捲、輸入框固定不動）；「自由」鈕補左框（#canvasSnapBtn／#canvasFreeBtn 圓角＋重疊 1px）；js/rhyme-map.js 2 處吞錯改 lhWarn；golden 快照刷新、tests/sections-audit.spec.mjs 動畫守門起點改 29e7c27。
- 批次 2（7abb78d，0.96.35）：角色新增／改名／改色／刪除進復原歷史（js/undo.js `_snap` 帶 .roles、`_sig(sections, roles)`；js/roles.js `_lhRoleCommit`、`lhRolesChanged`）；「移到段落」搬字帶角色標記（js/sections-core.js `lhMarksSlice`、js/sections.js `lhSecMoveText`）。
- 超大段落（>20 萬字或 >5000 行）角色淡底：不做。這種長度鏡像層本來就整個不畫（效能），歌詞幾乎碰不到，為它另開一條畫法不划算。
- 批次 3（a612463，0.96.36）：自由畫布 Part B（js/canvas.js）：`lhCanvasZoom`（40%–150%，只在記憶體、每首歌一個、重整回 100%）、縮放鈕 `.canvas-zoom`（index.html 402）、Ctrl／⌘＋滾輪、雙指捏合、滑鼠拖空白處／中鍵平移、拖曳與拉大小的座標除以倍率、方向鍵移卡片（⋮⋮ 上 8px，Shift 40px）。CSS：卡片用 `left/top × --cv-z` 加 `transform: scale`（css/panels.css）。
- 已知：tests/rhyme-map-ui.spec.mjs:280（鏡像逐像素對齊）在較早 commit 也會失敗、:156 偶發，與本批無關。縮放後的 caret 量測只測了選字列與打字，word-drag（拖字）在縮放下未驗證。雙指捏合只能實機測。-linux 視覺基準未更新。

## 2026-11-14 自由畫布 Part A（quick 261113-t1z，?v=0.96.32，待 Andy 實機驗收）
編輯器工具列多「吸附／自由」。自由模式下每段是畫布上的卡片：拖 ⋮⋮ 或標題列空白處移動、拉右下角改大小、放手把壓到的卡片推開、一步復原；畫布超出畫面用原生捲動。

### 改了什麼（檔案:行）
- 純函式：js/sections-core.js 301 `lhSecPosClean`、310 `lhCanvasClean`（只存 mode）、323 `lhCanvasLayout`（沒位置的卡片預設 3 欄）、343 `lhCanvasPushApart`（推開，上限 400 次＋保底）；`lhSecFields`／`lhSecFinalize` 帶 s.pos。
- 資料：段落 `s.pos = {x,y,w,h}`、歌 `song.canvas = {mode}`；沒用過畫布的歌存檔沒有這兩個欄位。js/songs.js `_normalizeSong`、js/safety.js `lhNormalizeSong` 整理壞值；js/undo.js 14 `_sig` 含 s.pos（改位置算一步）。
- 畫布本體：js/canvas.js（新檔）：27 `lhCanvasApply`（排版）、70 `lhCanvasSetMode`、91 `_lhCvCommit`（推開＋一次寫入＝一步）、188 捕獲階段 pointerdown（手勢）、224 `lhCanvasReveal`（只捲畫布）。
- 呼叫點：js/lyrics.js 250／353／377 套排版；露出卡片改走 `lhCanvasReveal`：lyrics.js 152、360、sections.js 146、1118、undo.js 127；js/sections.js ⋮⋮ 在自由模式不啟動排序、標籤改「拖曳移動…」；js/layout.js 122／131 鍵盤開關時重套（鍵盤打開退回整齊直列）。
- 介面：index.html 402 `#canvasTools`（吸附／自由，只在編輯器）；css/panels.css 2362 起（自由畫布整段）。
- 測試：tests/canvas-core.spec.mjs（純函式）、tests/canvas.spec.mjs（26 個：資料、切換、移動、拉大小、推開、復原、只捲畫布、手機觸控與鍵盤、自由模式下選字列／角色標記／打字／移到段落）。

### 已知限制
- 模式（吸附／自由）是檢視狀態，不進復原；位置與大小進復原。
- 還沒有縮放、平移（Part B）；畫布很寬要靠捲動。方向鍵移動卡片也留到 Part B。
- 從 AI／結果卡拖字進編輯器不可行（遮罩蓋住）；舊的單曲路徑（songs.js:66）不存畫布資料。
- 「移到段落」搬進「新」段落時，那張卡片沒有位置，會顯示在其他卡片下方的預設位置。
- 收合的卡片推開時仍佔用它存的完整大小；舊的並排角色欄在卡片裡只會捲動。
- ≤ 900px 時編輯器欄本身仍會捲動（和吸附模式一樣），手機細修留 Part B；-linux 截圖基準未動。

### 下一個 quick（Part B，0.96.33）
縮放與平移（Ctrl／⌘＋滾輪、雙指捏合、空白處拖動、工具列 −／％／＋／重設，zoom／pan 存進 song.canvas 並經 lhCanvasClean）、縮放下的座標補償（word-drag.js lhCaretIndexAt／lhCaretRect 除以縮放比、選字列、右鍵選單）、鍵盤移動卡片（方向鍵 10px／Shift 50px、Alt＋方向鍵改大小，一次按住算一步；要處理 Alt＋↑↓ 目前是排序）、手機細修（「全部看得到」、拉伸角落反向縮放、≤900px 外層不捲、iOS 實機）。

### 待 Andy 實測（回答「1.是 2.否…」即可）
1. 編輯器工具列有「吸附／自由」，左側歌詞面板沒有？
2. 切到自由，段落變成卡片，拖 ⋮⋮ 或標題列空白處能移動？
3. 點名稱鈕、字母條照常開選單，不會拖到卡片？
4. 拉卡片右下角能改大小，字跟著換行？
5. 把卡片放到別張上面，被壓到的會被推開、不會重疊？
6. ↶ 一次能把剛才的移動（含被推開的）整個復原？
7. 卡片放到畫面外，用滾輪／觸控板／手指捲得到；新增段落或復原時畫布自己捲過去，外面不亂跳？
8. 切回吸附再切回自由，位置還在；重新整理、切歌後也還在？
9. 手機打字（鍵盤打開）時正在打的那段撐滿畫面、好打字？

## 先前（仍有效）
- 261113-s3k 角色標記 Part B（?v=0.96.31）11 題實測尚未回覆：工具列「角色 ▾」面板、匯出在角色轉換處標 [角色名]、列印顏色、關掉「＋ 並排角色欄」入口。
- 261113-qlv 完整編輯器近全螢幕、桌機浮動列「移到段落 ▸」、底部 sheet 把手可拖（?v=0.96.29）待 Andy 實機驗收（上一份 handoff 的 9 題尚未回覆）。
- 261113-r05 角色標記 Part A（?v=0.96.30）的 12 題實測尚未回覆（浮動列「指定角色 ▸」、平移、復原、8 個上限）。
- 261113-lha 寬螢幕吸附版面（?v=0.96.28）已 push、待實機驗收：≥1600 寬＋滑鼠三塊並排，拖分隔線／標題列、設定「重設版面」。細節見 git log 66a14c9／d28e3ce／093e630。
- 261113-j3a 選取文字「移到段落 ▸」（?v=0.96.27）待實測：Mac 反白右鍵→選段→Cmd+Z；iPhone／iPad 浮動列。
- 0.96.26 韻腳地圖十點待 Andy 驗收；待：Worker 部署、sections.js 舊 resize 死碼、台語、-linux 截圖

## 0.96.38（2026-11-14）編輯器吸附分列＋右鍵選單＋動畫特效
- 吸附分列：段落的 `rj`（同列旗標）＋順序；純函式 js/sections-core.js（lhRowsOf／lhRowsZone／lhRowsDrop／lhRowsApply），拖放 js/sections.js（lhRowsDragTarget／lhRowsCommit），格線排版 js/canvas.js `_lhRowsLayout` ＋ css/panels.css 檔尾。標題列可直接拖（觸控只能抓 ⋮⋮）。
- 區塊：`align`（靠左／置中／靠右）、右鍵（標題列與空白處；文字框內維持瀏覽器選單）有複製段落／複製文字／刪除；刪除一律先問（lhAsk，js/ui-common.js 檔尾）。
- 電燈泡：已有情境／標籤時問取代／擴充／取消（js/ai-generate.js）。
- 畫布：touch-action:none，單指平移、雙指縮放自己處理；右鍵拖空白處＝手掌（js/canvas.js）。注意：加 overscroll-behavior:contain 會讓 canvas.spec 的 End 鍵測試失敗，別加。
- 主視窗：dock 非三直排時隱藏側邊分頁、標題列小三角形（.panel-fold-btn）；標題列加底色與 ⋮⋮；tooltip 改為 title 也浮出。
- 平板三直排：js/panels.js 檔尾 .pane-divider，寬度存 lh:panelW（rem）。
- AI 完成特效：js/ai-client.js 檔尾 lhAiNotice／lhFxBurst（WAAPI，無 @keyframes），受 lh:bgFx（設定「背景動畫與特效」）與 reduced-motion 控制，關閉時連 token 提示也不出。
- 導覽改 10 步（js/tour.js）。
- 待 Andy 手感確認：手機實機雙指／單指手勢、特效觀感。已知失敗：rhyme-map-ui:280（舊）。
- 0.96.39：已選字大字降兩級（1.75→1.25rem）、黏頂列改用 container 底色（去掉淡色塊）、保留池標題列加底色與左邊框。
- 0.96.40：tooltip 2 秒才出且淡底；dock 預覽加說明文字；分隔線十字路口同拉兩向＋隔空對齊（js/dock.js _dkCross／LH_DOCK_SNAP、#dockSnap）；自由畫布卡片移動貼齊其他卡片＋導引線（_lhCvSnap，Alt 關閉）；金幣特效放慢約 1.8 倍。
