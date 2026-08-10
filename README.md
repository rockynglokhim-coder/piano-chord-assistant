# 鋼琴 Chord 自彈自唱助手 V1

Piano Chord Assistant 是一個可直接在手機、平板及電腦瀏覽器使用的純 HTML 鋼琴 Chord 助手。

## 開啟方法

直接用 Safari、Chrome 或其他現代瀏覽器開啟 `index.html`。

## V1 功能

- 60 個 Chord：Major、Minor、7、m7、maj7
- Root / Type 選擇
- 大小寫不敏感的 Chord 快速搜尋
- 左手 151、15、1；預設 151
- 右手 351、513、135；預設 351
- 三個八度 Piano Keyboard
- 左右手及同鍵 L/R 標示
- iPhone、iPad、Mac 響應式顯示
- 內置 Local Fallback Database
- 可選 Google Sheets 只讀資料更新
- Practice Mode：12 個 Major Keys、1564、1645、6415
- Progression Chord 直接選擇及循環上一個／下一個

## 主要檔案

- `index.html`：正式 V1
- `chord-data.js`：由已核對的 `Chord Database.xlsx` 匯出的 60 Chord Local Fallback
- `app-config.js`：可選 Google Web App URL
- `GOOGLE_SETUP.md`：Google Sheets 設定步驟
- `google-apps-script/Code.gs`：只讀資料 API

Google 尚未設定時，請把 `app-config.js` 的 URL 保持空白。
