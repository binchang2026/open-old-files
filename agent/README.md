# old-files: read DBF, Paradox and Access files from an AI agent (MCP server)

**Just want to open one old file? You do not need this.** [Open it in the browser](https://binchang2026.github.io/open-old-files/), nothing is uploaded. It will not open, or you are moving it into Odoo? **[Leave me a message](https://binchang2026.github.io/open-old-files/?s=gh)**, asking is free.

Open old database files from an AI agent. dBase, FoxPro, Clipper, Paradox and Access 97 to 2019, plus text files that show strange characters. One file, Node 18 or newer, nothing to install, no network. The files stay on the computer.

| Tool | What it does |
|---|---|
| `list_tables` | What is inside: tables, rows, columns, character set. One file, a folder or a .zip |
| `read_rows` | Look at the rows before converting |
| `convert_to_csv` | Write UTF-8 CSV files and list every damaged or doubtful value |
| `fix_text_encoding` | Work out the old character set of a .txt or .csv and save a UTF-8 copy |

## Use it

**Claude Code:** one line, then ask about the file in plain words:

```
/plugin install old-files --marketplace binchang2026/work-samples
```

**Claude Desktop:** download `old-files.mcpb` from the [releases page](https://github.com/binchang2026/open-old-files/releases), open it and choose your folders. In the official MCP Registry it is `io.github.binchang2026/old-files`.

**Any other client:** get the file: `https://binchang2026.github.io/open-old-files/agent/old-files.js`

As an MCP server (stdio; protocol 2026-07-28, and 2025-11-25 and older). Name the folders it may use; it cannot leave them:

```json
{"mcpServers":{"old-files":{"command":"node","args":["/path/to/old-files.js","/path/to/folder"]}}}
```

Without MCP, one call at a time (this way there is no folder limit):

```
node old-files.js --list
node old-files.js --call list_tables '{"path":"/data/CUSTOMER.DBF"}'
node old-files.js --call convert_to_csv '{"path":"/data","out_folder":"/data/csv"}'
```

Inputs, outputs and limits: `https://binchang2026.github.io/open-old-files/agent/tools.json`

It never changes an old file and never overwrites a file.

## How it was checked

About 102,000 cells from public sample files (Northwind and an Access 2007 sample, dBase III, IV and V, FoxPro, Visual FoxPro) were compared with dbfread and mdbtools. The few that differ were checked by hand. 30 Paradox tables, 28 of them public samples from versions 3 to 7, were compared with a second reader written separately: 15,103 cells, no difference except memo texts whose .mb file was missing, which the tool reports. dBase 7 files are read too, but were not compared. Text files in 14 character sets came back exactly. 725 deliberately broken files gave an answer or a clear refusal, with no crash. Old disks lose data in pieces of 512 bytes, so 401 .dbf files were wiped or overwritten in one such spot, 2,406 copies in all: the tool says which rows were hit in all but 6 of them, where empty columns look the same as wiped ones. None of the undamaged files was called damaged. Notes files (.dbt, .fpt, .mb), Paradox tables and an Access 97 file were tested the same way. Tried on Node 18, 20, 22 and 24.

## Limits

Tables only: no forms, queries or reports. Password-protected files are not opened. Pictures in cells become a note.

## When a file will not open

The answer then carries one extra line, `a_person_can_try`. It appears only when something could not be read. Bin Chang converts old files as a paid service: asking is free, conversion starts at 40 US dollars, with every record counted before and after. [Ask here](https://binchang2026.github.io/open-old-files/?s=agent).

For people, without an agent: https://binchang2026.github.io/open-old-files/

Free to use. © Bin Chang. Contains mdb-reader (MIT), see THIRD-PARTY.txt

