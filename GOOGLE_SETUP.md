# Google Sheets 設定（可選）

未完成以下設定也沒有問題。V1 會自動使用內置的 60 Chord 資料。

## Step 1：建立 Google Sheet

1. 把 `Chord Database.xlsx` 上載到 Google Drive。
2. 用 Google Sheets 開啟。
3. 確認工作表名稱是 `Chord Database`，欄位名稱保持不變。

## Step 2：建立只讀 API

1. 在 Google Sheet 選擇「擴充功能」→「Apps Script」。
2. 把 `google-apps-script/Code.gs` 的內容貼到編輯器並儲存。
3. 選擇「部署」→「新增部署」→「網頁應用程式」。
4. 執行身分選擇自己；存取權選擇「任何人」。
5. 完成授權後，複製 Web App URL。

這個 API 只讀取資料，不會新增、修改或刪除 Chord。

## Step 3：把 URL 加入 V1

1. 用文字編輯器開啟 `app-config.js`。
2. 把 Web App URL 貼在以下雙引號之間：

   `GOOGLE_SHEETS_API_URL: "貼上 Web App URL"`

3. 儲存後重新開啟 `index.html`。

如果 URL 空白、沒有網絡或 Google 暫時無法讀取，V1 會繼續使用 Local Fallback，不會停止運作。
