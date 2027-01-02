# Open Old Files

Open old database files in the browser. Free, no sign-up, nothing is uploaded.

**[Open the tool](https://binchang2026.github.io/open-old-files/)** | [中文](https://binchang2026.github.io/open-old-files/zh.html)

![Open Old Files](og.png)

| Opens | |
|---|---|
| .DBF | dBase II to 7, FoxPro, Visual FoxPro, Clipper, with .DBT and .FPT notes |
| .DB | Paradox 3 and later, with .MB memos |
| .MDB .ACCDB | Access 97 to 2019, tables only |

- **Whole folders:** drop the old program's folder, or a ZIP of it. Every table opens, and all of them save to one Excel file.
- **Garbled text:** the same line is shown in several alphabets. Click the one you can read. 25 character sets.
- **Damage check:** hidden rows, deleted rows, impossible dates, lost numbers, cut or custom characters.
- **Save:** Excel or CSV (UTF-8).

Pages: [DBF](https://binchang2026.github.io/open-old-files/dbf.html) | [Paradox](https://binchang2026.github.io/open-old-files/paradox.html) | [Access](https://binchang2026.github.io/open-old-files/mdb.html) | [Garbled text](https://binchang2026.github.io/open-old-files/garbled.html) | [Odoo import fix](https://binchang2026.github.io/open-old-files/odoo-import.html): one order became many | [Help](https://binchang2026.github.io/open-old-files/help.html)

## Guides

- [How to open an .mdb or .accdb file without Microsoft Access](guides/open-mdb-accdb-without-microsoft-access.md): on a Mac, a Chromebook, Windows or Linux, and what to check before you delete the old file
- [Sage BusinessVision ended on 31 December 2026: what to save before you move](guides/sage-businessvision-end-of-life-export-your-data.md)
- [Odoo import: Found multiple matches for value "WA" in field "State"](guides/odoo-import-found-multiple-matches-state.md). Washington becomes Western Australia, Alberta becomes Albacete in Spain
- [Import past orders into Odoo without creating deliveries](guides/odoo-import-past-orders-without-deliveries.md): Shopify, WooCommerce or any CSV, tested in Odoo 18 and 19 ([中文](guides/zh-odoo-import-past-orders.md))
- [Odoo import creates one sales order per line](guides/odoo-import-creates-one-sales-order-per-line.md)
- [Odoo shows a unit price like 11.9795 and the total is off by cents](guides/odoo-unit-price-too-many-decimals.md)

## 中文：舊的 DBF、MDB、Paradox 檔怎麼打開

不用裝軟體，也不用 Access。把檔案拖進網頁就看得到，檔案不上傳。

- [DBF 檔](https://binchang2026.github.io/open-old-files/zh-dbf.html)：dBase、FoxPro、Clipper 的舊會計、舊進銷存，連備註（.DBT、.FPT）一起讀
- [MDB、ACCDB 檔](https://binchang2026.github.io/open-old-files/zh-mdb.html)：沒有 Access 也能看資料表，附件也拿得出來
- [Paradox 的 .DB 檔](https://binchang2026.github.io/open-old-files/zh-paradox.html)
- [打開是亂碼](https://binchang2026.github.io/open-old-files/zh-garbled.html)：同一行用好幾種文字各顯示一次，點看得懂的那一行，Big5、GBK、日文、韓文、俄文都有
- [Odoo 匯入訂單，一張變好幾張](https://binchang2026.github.io/open-old-files/zh-odoo-import.html)：把檔案修好再匯

存成 Excel 或 CSV，附一張清單，寫每張表幾筆、哪裡壞掉。

## For AI agents: DBF, Paradox and Access over MCP

Claude Code: `/plugin install old-files --marketplace binchang2026/work-samples`

[`agent/old-files.js`](agent/) lets an AI agent list the tables in old database files, read rows, convert them to CSV and fix garbled text. One Node file, no driver, nothing to install, no network. It runs as an MCP server or from the command line:

```
curl -O https://binchang2026.github.io/open-old-files/agent/old-files.js
node old-files.js --call list_tables '{"path":"/data"}'
```

How to connect it, what it was compared with and what it cannot do: [agent/README.md](agent/README.md)

A file that does not open? Please [open an issue](https://github.com/binchang2026/open-old-files/issues) and describe it. Do not attach private data.

Access files are read with [mdb-reader](https://github.com/andipaetzold/mdb-reader) (MIT). The Paradox reader follows the public format notes by Randy Beck and Kevin Mitchell.

Questions, or a job like this? [b2blinktw@gmail.com](mailto:b2blinktw@gmail.com), in English or Chinese. Asking is free, and you get the price before any work starts.

Bin Chang
