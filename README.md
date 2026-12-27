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

Pages: [DBF](https://binchang2026.github.io/open-old-files/dbf.html) | [Paradox](https://binchang2026.github.io/open-old-files/paradox.html) | [Access](https://binchang2026.github.io/open-old-files/mdb.html) | [Garbled text](https://binchang2026.github.io/open-old-files/garbled.html) | [Help](https://binchang2026.github.io/open-old-files/help.html)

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

Bin Chang
