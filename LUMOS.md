# Lumos 彩蛋

右上角搜尋輸入 `lumos`（或在頁面上直接打）點亮；按右下角蠟燭、按 Esc 或打 `nox` 熄滅。

| 想改什麼 | 改哪裡 |
|---|---|
| 整個關掉 | `config/_default/params.yaml` → `lumos.enable: false` |
| 換字型 | 同一處的 `lumos.font` |
| 地圖房間名稱 | `static/lumos/map.svg` 裡的 `<text>` |
| 腳印旁的名字 | `params.yaml` → `lumos.walker`、`lumos.companion` |
| 會動的照片 | 換掉 `static/lumos/portrait.mp4` |
| 腳印、魔杖、紙張紋理 | `static/lumos/` 裡對應的 SVG |
| 顏色、暗度、動畫 | `assets/css/lumos.css` |
| 腳步快慢 | `assets/js/lumos.js` 的 `roam(...)` |

搜尋框是獨立功能（`search.html`、`search.js`），關掉彩蛋後仍可使用。
