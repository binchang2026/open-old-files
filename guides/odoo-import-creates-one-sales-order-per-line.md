# Odoo import creates one sales order per line. How to keep the order in one piece

You import a CSV with three products on one order, and Odoo gives you three orders. There is no error and no warning.

**[Drop your file in the free page and get it back in the right shape](https://binchang2026.github.io/open-old-files/odoo-import.html)**. The file is not uploaded.

## Why it happens

Odoo starts a new order on every row that has order details in it. Old systems repeat the order number, customer and date on every row. So every row becomes an order.

I loaded 73 rows that belong to 21 orders into Odoo 18, 19 and 20. Each version made 73 orders.

## The wrong shape

| Order | Customer | Date | Product | Qty |
|---|---|---|---|---:|
| 11008 | Ernst Handel | 1996-05-08 | Rössle Sauerkraut | 70 |
| 11008 | Ernst Handel | 1996-05-08 | Sasquatch Ale | 90 |
| 11008 | Ernst Handel | 1996-05-08 | Fløtemysost | 21 |

## The right shape

Order details stand on the first row only. The rows below carry just the lines.

| Order | Customer | Date | Product | Qty |
|---|---|---|---|---:|
| 11008 | Ernst Handel | 1996-05-08 | Rössle Sauerkraut | 70 |
| | | | Sasquatch Ale | 90 |
| | | | Fløtemysost | 21 |

For a few orders you can clear the repeated cells by hand in Excel. Sort by order number first, or lines end up on the wrong order.

## Orders from Shopify or WooCommerce

- **Shopify.** The order export has one row per product. The order number is on every row, under `Name`. A discount on one line stands in its own column, `Lineitem discount`, and `Lineitem price` is still the full price.
- **WooCommerce.** The free WebToffee export plugin puts each product in one cell, in columns `line_item_1`, `line_item_2` and so on: `name:Mirrors|product_id:204|sku:MIR|quantity:2|total:60.00`. Odoo has no field for that.

The free page takes both files as they are. It takes the line discount off only when the subtotal of the order proves it, and tells you when it does not. Checked on files I made up in the shape of the real exports, not yet on a shop with thousands of orders.

## Five more things that go wrong without a warning

- **Discounts.** Old files often write 25% as 0.25. Odoo reads that as 0.25%. In my test the orders came out $1,491.24 too high.
- **Small prices.** In an Odoo 18 without the 2026 updates, 10,000 bolts at 0.0125 came in as 100.00, not 125.00. Import one order and look.
- **Dates.** When you press Confirm, Odoo sets the order date to today. Load the same file once more and the old dates come back.
- **Deliveries.** Confirm also plans a delivery for every order. For orders that were shipped long ago, [do this instead](odoo-import-past-orders-without-deliveries.md).
- **Countries.** Odoo knows United States, not USA. In my test this stopped 45 of 120 companies.

Press **Test** before **Import**. If a customer or product is not in Odoo yet, choose **Create new values** next to it, or import those lists first.

Moving customers, products and stock out of an old database too? **[Leave me a message](https://binchang2026.github.io/open-old-files/odoo-import.html?s=gh)** or write to b2blinktw@gmail.com, and say what the old system is.
