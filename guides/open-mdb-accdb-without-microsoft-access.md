# How to open an .mdb or .accdb file without Microsoft Access

It depends on what you need from the file. Most people only want the tables.

| You have | Use | You get |
|---|---|---|
| Any computer with a browser, also a Mac or a Chromebook | **[Open Old Files](https://binchang2026.github.io/open-old-files/mdb.html)**, free. The file is not uploaded | Every table on the screen, Excel or CSV |
| Excel on Windows | Data > Get Data > From Database > From Microsoft Access Database | Tables and queries in Excel. Excel for the Mac does not list Access as a source ([Microsoft's table](https://support.microsoft.com/en-us/office/power-query-data-sources-in-excel-versions-e9332067-8e49-46fc-97ff-f2e1bfa0cb16)) |
| Windows, and the file is a program with buttons and forms | [Microsoft 365 Access Runtime](https://support.microsoft.com/en-us/access/download-and-install-microsoft-365-access-runtime), free | The program runs. You cannot change its design |
| Linux or a Mac, and you like the command line | [mdbtools](https://github.com/mdbtools/mdbtools), free | One CSV for each table, see below |

The first row is my own page. I have not tested the two Microsoft ways myself.

## All tables to CSV with mdbtools

On Ubuntu or Debian, `sudo apt install mdbtools`. On a Mac with Homebrew, `brew install mdbtools`. Then, in the folder of the file:

```bash
mdb-tables -1 old.mdb | while read -r t; do
  mdb-export -b strip -T '%Y-%m-%d %H:%M:%S' old.mdb "$t" > "$t.csv"
done
```

I ran this on Ubuntu with mdbtools 1.0.0 and an Access 97 sample database: 9 tables, 4,032 rows, the same count as in my page. For an .accdb, put its name in place of `old.mdb`. mdbtools knows that format too, but I have not run this line on a real .accdb yet, so compare the row counts.

Two parts of that line matter:

- **`-T` writes the year with four digits.** Without it, a birth date came out as `12/08/48`. Excel reads that as 1948, Python as 2048.
- **`-b strip` leaves pictures out.** Without it, photos land in the CSV as unreadable signs.

## Before you delete the old file

1. **Count the rows** of every table and compare them with what you exported.
2. **Look at names with accents** and at Chinese, Russian or Greek text. An Access 97 file does not use Unicode, so a program can pick the wrong alphabet. If that happens, [click the line you can read](https://binchang2026.github.io/open-old-files/garbled.html).
3. **Check for attachments.** In an .accdb, pictures and documents can sit inside a table. A CSV does not carry them. My page has a button, Attached files, that saves them as a ZIP.
4. **Keep the original.** Forms, reports, macros and code are not in any of these exports.

## What will not work

- A file with a password: you need the password first.
- "Unrecognized database format": the file is from a newer Access than yours, or the start of it is damaged. My page looks for the tables anyway and says what it could not read.
- An .mde or .accde file opens the same way. The tables are there, the source code is not.

## Want it done for you?

Many files, damage, or a new system waiting? I convert them and count every record, from $40. The first look at your files costs nothing. **[Leave me a message](https://binchang2026.github.io/open-old-files/?s=gh)** and say which program made them.

Bin Chang. Written and tested with an AI tool, on 29 December 2026.
