# 好韻器 Lucky Hawaii

**中文押韻產生器與押韻字典（beta）**

👉 [andy-coin.github.io/Lucky-Hawaii](https://andy-coin.github.io/Lucky-Hawaii)

網路上的韻腳工具幾乎都以「詞」為架構，又混雜大量冷僻詞彙，於是有了好韻器：以常用「字」為索引，支援雙押與多押，按常用度排序，再讓 AI 依歌詞情境建議詞彙。祝大家想出絕妙好詞！

## 功能

### 查韻
- 輸入漢字、注音或拼音（例如「唉」「ㄞ」「ai」），列出同韻的字
- 雙押、多押：輸入連續的詞（例如「洋流」）；`*` 代替不必押的字（例如「*莉蓮」）；空白分開可一次查多個詞
- 依常用度或聲調排序，冷僻字詞不會淹沒常用詞
- 字卡可點選、拖進歌詞；讀音可切換注音／拼音

### 多重宇宙
- 押韻詞依常用度畫成大小不同的星系，拖曳、縮放瀏覽
- 依詞首／詞尾、字數、聲調、常用度篩選
- 骰子隨機抽詞、AI 依歌詞挑詞；喜歡的詞收進保留池

### 歌詞編輯器
- 多首歌、多段落；段落類型與編號、拖曳換順序
- 三種排版：吸附、自由、合併
- 韻腳地圖：押韻的句尾自動上色；角色標色，適合對唱
- 匯出 TXT／Markdown／PDF，快照與復原

### AI 建議
- 從詞庫候選挑出符合韻腳與字數的詞，雙押、多押都行
- 參考標籤、情境與已寫好的歌詞
- 只建議詞彙，不代寫歌詞
- 免費額度；也可以填自己的 API 金鑰

### 其他
- 三塊面板自由拖曳排版
- 晝夜模式、自訂顏色與特效
- 自訂詞彙；專案與設定可匯出、匯入
- 可加到手機／iPad 主畫面，像 App 一樣全螢幕

## 詞庫

v1.0 詞庫共約 24 萬詞：主詞庫約 21 萬詞，另有專業詞彙、古詩詞、中國用語、港澳用語、專有名詞五個附加詞庫包，約 2.7 萬詞；以及英文詞彙包約 8,900 字（大考中心高中英文參考詞彙表＋常用口語，逐字標注音，可跟中文詞雙向互押）。附加包預設關閉，可在偏好設定開啟。

- **字庫：** [小麥注音](https://github.com/openvanilla/McBopomofo)（data-plain-bpmf）
- **詞庫來源：**
  - [唯音輸入法](https://github.com/vChewing/vChewing-VanguardLexicon) VanguardLexicon（MulanPSL-2.0；libtabe 詞條 BSD-3-Clause）
  - [新酷音詞庫](https://github.com/chewing/libchewing-data) libchewing-data（LGPL-2.1-or-later）
  - 善解（BopoMola）唯音辭典 vchewing-dict-2（CC BY-SA 4.0）
  - 中文維基百科地區詞轉換表與條目標題（CC BY-SA 4.0）、Wikidata（CC0）
  - 國家教育研究院「樂詞網」學術名詞（政府資料開放授權條款第 1 版）
  - 簡繁字形比對：OpenCC（Apache-2.0）

v1.0 詞庫以 **CC BY-SA 4.0** 釋出，完整來源與授權見 [`data/packs/v10/NOTICE.txt`](data/packs/v10/NOTICE.txt)。

## 贊助

[贊助好韻器](https://andy-coin.github.io/Lucky-Hawaii/donate.html)

## 使用

用瀏覽器打開就能用，免安裝，純前端運行。

歡迎自由分享～
