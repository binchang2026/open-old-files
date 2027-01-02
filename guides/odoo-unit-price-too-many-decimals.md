# Odoo shows a unit price like 11.9795 and the total is off by cents

You set Product Price to 2 decimals. After an update, a sales order still uses 11.9795, and the total no longer matches your quote.

It is not your setting. Since updates in early 2026, Odoo keeps all the decimals of a price it calculates, for example after a pricelist discount. Odoo has said it will stay this way. The discussion is in [odoo/odoo #258044](https://github.com/odoo/odoo/issues/258044).

## What I measured

Community edition, Product Price set to 2, no taxes.

| | first 18.0 release | 19.0 (Feb 2026 code) | 19.0 with the lines below |
|---|---:|---:|---:|
| 12.35, pricelist -3%, quantity 1,000 | 11,980.00 | 11,979.50 | 11,980.00 |
| invoice made from that order | 11,980.00 | 11,979.50 | 11,980.00 |
| vendor bill, 0.0125 x 10,000 | 100.00 | 125.00 | 125.00 |

The last row is why Odoo changed it: before, a supplier's price of 0.0125 was cut to 0.01.

## To get the old rounding back on sales orders

Put this in a small module of your own:

```python
from odoo import fields, models

class SaleOrderLine(models.Model):
    _inherit = 'sale.order.line'

    price_unit = fields.Float(digits='Product Price')
```

Vendor bills keep their extra decimals.

Lines saved before you install it keep the long price until the price is written again. This finds them:

```sql
SELECT order_id, price_unit FROM sale_order_line WHERE price_unit <> round(price_unit, 2);
```

Try it on a copy of your database first. I did not test an updated 18.0, Enterprise, or prices with tax included.

## Importing orders? Look at the other end too

An Odoo 18 without those updates still cuts prices to 2 decimals and does not say so. If your file has prices like 0.0125, raise Product Price in Settings > Technical > Decimal Accuracy before you import. [This free page](https://binchang2026.github.io/open-old-files/odoo-import.html) tells you when a file has such prices.

A question, or an order file that will not import? Write to b2blinktw@gmail.com.

Bin Chang. The tests were written and run with an AI tool, on 29 December 2026.
