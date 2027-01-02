# Sage BusinessVision ended on 31 December 2026. What to save before you move

Sage retired every edition of BusinessVision on 31 December 2026. The program does not switch off. Sage says it keeps running on supported versions of Windows and that you keep access to your data. What stopped is updates, payroll calculations and support. ([Sage FAQ](https://ca-kb.sage.com/portal/app/portlets/results/viewsolution.jsp?solutionid=260126210415817))

So payroll comes first: from the first pay run of 2027, tax changes are not in the program. The rest can be moved with care over the next weeks.

I am not connected to Sage.

## Save these first

1. **A full backup** of the data folder, kept somewhere other than the server.
2. **Your lists, in Excel:** customers, vendors, inventory, accounts. Excel has to be installed on the computer where you run the export. If the option is grey, that is the usual reason.
3. **Open sales orders and purchase orders.** Sage says the Excel export does not include transactions. Users of version 2013 describe another way: **File > Export > Standard**, pick the kind of record and a delimiter. Orders come out as two files, `hdr` (one row per order) and `dtl` (one row per line).
4. **The same open orders as a printed report or PDF.** You need its totals to check the new system.
5. **What customers owe you and what you owe**, as a report on the day you switch.
6. **Stock count and value**, also on the day you switch.

Export from inside the program while it still opens. Its own data files (.ism and .idx) are not something my page or my tools can read.

Old invoices rarely need to move. Keep one computer with BusinessVision on it, or print the history to PDF.

## The order files have no column names

A user asked Sage's forum for the names of the columns in the `hdr` and `dtl` files, and got no list. You can find them yourself. Open one order on the screen, put it next to its rows, and use the numbers:

| Test | What it proves |
|---|---|
| Two columns multiplied give a third one | quantity, price and line amount |
| The line amounts of one order add up to a number in `hdr` | that number is the goods total, and the two files belong together |
| Two columns add up to the quantity | one is shipped, the other is still to go |
| Every value is also in your customer list | the customer code |
| Every value is also in your inventory list, with the same description | the item code |

Check at least one order that was partly shipped. On an order where nothing was shipped, ordered and still to go look the same.

Purchase orders and old invoices have the same shape as open sales orders. Keep the files apart, and write on each one what it is.

## If you move to Odoo

- **Provinces.** Do not import AB, MB, NT, NU or PE as they are. Odoo turns AB into Albacete in Spain, even when the country says Canada. Write Alberta (CA), and so on: [the list and the test](odoo-import-found-multiple-matches-state.md). The old codes PQ and NF are refused. Use Quebec (CA) and Newfoundland and Labrador (CA).
- **Orders.** `hdr` and `dtl` have to become one file, with the order details on the first row only. Otherwise [one order becomes many](odoo-import-creates-one-sales-order-per-line.md).
- **Item numbers with zeros in front.** Open the CSV in Excel and 000123 becomes 123. Import the column as text.
- **Load it into a test database first**, then compare order count and total with the PDF from step 4.

## Want it done for you?

I move old lists and open orders into Odoo and check every value against your files. Send 20 rows of each file, with names changed if you like, and I will tell you what I can read and what I would have to ask. That first look is free. **[Leave me a message](https://binchang2026.github.io/open-old-files/odoo-import.html?s=gh)** or write to b2blinktw@gmail.com, and mention BusinessVision.

To be plain about it: I have not seen a real BusinessVision export yet. The program I use was tested on made-up companies with files in this shape, and loaded into Odoo 19.

Bin Chang. Written on 29 December 2026, wording updated on 1 January 2027, with the help of an AI tool.
