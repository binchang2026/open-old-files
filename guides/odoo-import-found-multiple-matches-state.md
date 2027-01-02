# Odoo import: Found multiple matches for value "WA" in field "State"

You import contacts and Odoo answers in red: "The file contains blocking errors". Under State it says "Multiple errors occurred in field State", or for a single row, "Found multiple matches for value".

It is not blocking. **Press Import and the contacts are created, some of them in the wrong country.** In Odoo 19 the red message stays on the screen as if nothing had happened. Press Import again and you have every contact twice.

![Odoo 19 after pressing Import: the red message is still there, but the contacts have been created](odoo-import-state-blocking-errors.png)

The state codes are the reason. WA is Washington and also Western Australia. Odoo takes the first one it finds, **even when your Country column says United States**.

These rows went into Odoo 18 and 19. The result was the same in both:

| City | State in the file | Country in the file | State in Odoo |
|---|---|---|---|
| Seattle | WA | United States | **Western Australia** |
| Miami | Florida | United States | **Florida, Uruguay** |
| Calgary | AB | Canada | **Albacete, Spain** |
| Winnipeg | MB | Canada | **Monza e Brianza, Italy** |
| Charlottetown | PE | Canada | **Pernambuco, Brazil** |
| Austin | TX | United States | Texas |

The printed address still reads "Seattle WA, United States", so it is easy to miss. Taxes do notice. I made a fiscal position for customers in Washington. Odoo did not use it for the imported customer, because in Odoo that customer is in Western Australia.

## The fix: write the country behind the state

`Washington (US)`, `Alberta (CA)`. I tried this form for all 476 states and provinces of ten countries. Every one landed in the right place.

You do not have to change the whole column. In a US or Canadian list only these go wrong. Use Find and Replace, whole cell:

| In your file | Write |
|---|---|
| WA | Washington (US) |
| Florida (the full name; FL is fine) | Florida (US) |
| AB | Alberta (CA) |
| MB | Manitoba (CA) |
| NT | Northwest Territories (CA) |
| NU | Nunavut (CA) |
| PE | Prince Edward Island (CA) |

Other countries, codes that go wrong in Odoo 19:

| Country | Wrong | Which |
|---|---:|---|
| Brazil | 8 of 27 | AL, AP, MA, MS, MT, PA, PR, SC (and the name Amazonas) |
| Mexico | 6 of 32 | GUA, JAL, QUE, SIN, TAM, ZAC |
| India | 18 of 36 | AN, AP, AR, AS, BR, CH, GA, KL, MH, MN, MP, NL, PB, RJ, SK, TN, TR, TS |
| Spain | 31 of 52 | most of them, for example CA (Cádiz) becomes California. Also the name La Rioja |
| Italy | 36 of 111 | for example MI (Milano) becomes Michigan |

Full names are safe apart from the three named above. Australia, Germany and the United Kingdom had none.

## Already imported? Find them

Count your contacts first. If you pressed Import more than once in Odoo 19, look for duplicates.

```sql
SELECT p.id, p.name, p.city, s.name AS state_in_odoo
FROM res_partner p
JOIN res_country_state s ON s.id = p.state_id
WHERE s.country_id <> p.country_id
ORDER BY p.name;
```

No database access? In Contacts, group by State and look for Western Australia, Albacete or Monza e Brianza.

To repair them, export those contacts with their External ID, write the state in the form above, and import the two columns again. I did that with four contacts. All four came out right.

## How this was tested

Community edition, English, a new database with no extra states: the first 18.0 release and 19.0 with its code of February 2026. After pressing Import, 18.0 went back to the contact list without a word, and 19.0 kept the red message. A [change to how these warnings are shown](https://github.com/odoo/odoo/pull/295986) has been proposed at Odoo. I have not tested a version that has it. If someone added states by hand, your list can differ. Try your file in a test database first.

Moving customers, products and open orders from an old system into Odoo? I do that and check every value against your files. **[Leave me a message](https://binchang2026.github.io/open-old-files/odoo-import.html?s=gh)** or write to b2blinktw@gmail.com.

Bin Chang. The tests were written and run with an AI tool, on 29 December 2026.
