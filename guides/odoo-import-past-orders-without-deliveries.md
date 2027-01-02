# Import past orders into Odoo without creating deliveries (Shopify, WooCommerce, any CSV)

You move to Odoo and want last year's orders in it, for the sales reports. Two things get in the way:

- **The connector brings only the last 60 days.** That is Shopify's rule, not a fault in Odoo.
- **You import the orders yourself, press Confirm, and Odoo plans to ship them all again.** Every order also gets today's date.

This is the way around both. No paid app. I clicked through every step in Odoo 18 and Odoo 19, Community edition, with 24 made-up Shopify orders from January 2025 to September 2026. Then I ran the same import with 5,000 made-up orders from three years.

## What happens to old orders

| What you do | Status | Order dates | Deliveries | Stock forecast |
|---|---|---|---|---|
| Import, then press **Confirm** | Sales Order | all changed to today | **one for every order** | goes down |
| Put a `state` column in the file | **stays a quotation** | right | none | right |
| Import, then the three lines below | Sales Order | right | none | right |

The second row surprised me, because the first guide I found tells you to do it. Odoo's import screen does not offer the Status field for sales orders. It skips the column and the orders stay quotations. Invoice Status is skipped too.

## Step 1. Get all the orders out of the shop

**Shopify.** Orders > **Export** > **Orders by date**, plain CSV. Shopify sends the file by email. [Its help page](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) gives no limit on how old the orders can be.

The 60 days are a rule for apps. An app sees only [orders created within the last 60 days](https://shopify.dev/docs/api/usage/access-scopes) unless it also has the permission `read_all_orders`. If your connector uses an app that you created in your own Shopify organization, you can add that permission yourself, and Shopify does not have to approve it. The app of another company needs Shopify's approval. If your connector can do it, use the connector. The file is for when it cannot.

**WooCommerce.** Export the orders with the free WebToffee plugin. The page below reads that file.

## Step 2. Put the file in the shape Odoo reads

One order with three products has to stay one order. Every order and every line needs its own ID. Without line IDs, a second import adds every line again: my test orders went from $215 to $430.

**[Drop the export in this free page](https://binchang2026.github.io/open-old-files/odoo-import.html)** and save the file for Odoo. It is not uploaded. The day of each order is kept; the time becomes 12:00. To try it first, take [the 24 made-up orders](shopify-old-orders-sample.csv).

## Step 3. Import them as quotations

1. Sales > Orders > Quotations > gear icon > **Import records**. Choose the file and press **Test**.
2. Customers or products are missing? Under Customer and under Order Lines / Product, Odoo asks what to do "when a value cannot be matched". Choose **Create new values** in both and press Test again.
3. Press **Import**. Look at a few orders now. The list shows the creation date, which is today. The order date is inside the order. As long as they are quotations, you can correct the file and import it again.
4. Do **not** press Confirm.

In an empty Odoo, "Create new values" made 6 customers and 5 products from the 24 orders. They have a name and little else: no address, a sales price of 1.00, the default tax, no stock tracking. Two buyers with the same name become one customer. If you want proper records, import your customer and product lists first, with the same names as in the orders.

## Step 4. Turn them into past sales

1. Switch on developer mode. Go to Settings > Technical > Actions > **Server Actions** > New.
2. Name: `Mark as past sales`. Model: `Sales Order`. Type: **Execute Code**.
3. Paste this and save:

```python
orders = records.filtered(lambda o: o.state == 'draft')
orders.write({'state': 'sale', 'locked': True})
orders.order_line.write({'invoice_status': 'invoiced'})
```

4. Press **Create Contextual Action**.
5. Go back to the quotations. Select **only the imported ones**, then Actions > **Mark as past sales**.

![Odoo 19: the server action, and the imported orders with their old dates, marked Fully Invoiced](odoo-past-orders-server-action.png)

Try it on a copy of your database, or on one order, before you run it on all of them. Delete the action when you are done, so that nobody runs it on a real quotation.

What the lines do:

- **`state`** makes them sales orders without the Confirm button, so there is no delivery and the date stays.
- **`locked`** keeps them that way. I left one order unlocked and changed a quantity from 10 to 11. Odoo planned a delivery for all 11.
- **`invoice_status`** keeps them out of the To Invoice list. No invoice is made.

## Check it

- Inventory > Operations > Deliveries: nothing new.
- Sales > Reporting > Sales: the orders stand in the year they were made. Mine: 2025 $904.75, 2026 $779.50, together the $1,684.25 of the Shopify file.
- Sales > To Invoice: none of them.

## What this does not do

- **Your books do not change.** These are orders, not invoices. Revenue of past years belongs in the opening balance.
- Cancelled and refunded orders count as sales if they are in the file. The free page finds them in a Shopify or WooCommerce file. Press **Leave out** before you save. Do not delete the rows in Excel: a Shopify file has the status only on the first row of an order, and the rest of the order stays behind.
- An order with a part of the money given back goes in with its full amount.
- Shipping charges and coupons for a whole order are not carried over. The free page names what it did not use, and your totals differ by that amount.
- Payments are not carried over.
- **Tax comes from the product in Odoo, not from the shop's file.** A new product gets your company's default sales tax, 15% in my test, so an order that had no tax in the shop can show some. The totals before tax are right.
- **Create Invoice** still works on such an order if somebody presses it.
- After step 4 the file cannot be loaded again. Odoo refuses changes to a locked order, and an unlocked one can start a delivery.
- I have not tried it on Odoo Online, on Enterprise, or with a real shop's file.

## With thousands of orders

The page saves files of up to 2,000 rows and never cuts an order in two. My 5,000 orders made six files. All six went in within two minutes, run by a script. In the browser one full file, 1,010 orders, took about 45 seconds. The three lines took four seconds for all 5,000. In Odoo 18 and in Odoo 19 the total was the same as in the shop's file, no date had changed and there was no delivery.

The list shows 80 orders at a time. In step 4, tick the box at the top, then press **Select all** next to "80 selected".

Customers, products and stock to move as well? **[Leave me a message](https://binchang2026.github.io/open-old-files/odoo-import.html?s=gh)** or write to b2blinktw@gmail.com, and say which shop or system you come from.
