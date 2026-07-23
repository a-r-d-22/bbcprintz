# PrintPress Ghana 🖨️

A fully functional printing-press website for Ghana: browse print services, configure
& order them, request bookings/quotes, choose delivery or pickup, pay securely with
**ExpressPay** (cards + mobile money), and track orders. Includes an admin dashboard.

Built with **Next.js (App Router)** + **Tailwind CSS**. Prices in **GHS**.

Currently runs in **TEST / DEMO mode** with a built-in mock ExpressPay simulator, so
you can test the entire flow without a real merchant account. Add your real ExpressPay
keys later to go live.

---

## Features

- 🛍️ **Services catalog** — business cards, flyers, banners, booklets, stickers, T-shirts
- ⚙️ **Configurable options** — quantity, size, finish, etc. with live price calculation
- 🛒 **Cart** — persists in the browser (localStorage)
- 📅 **Bookings** — pick a preferred date/time, or request a custom quote
- 🚚 **Delivery** — pickup or nationwide delivery zones with fees & ETAs
- 💳 **Payments** — ExpressPay (cards + MTN/Telecel/AirtelTigo mobile money)
- 🔎 **Order tracking** — customers look up orders by ID
- 🛠️ **Admin dashboard** — view orders, update status (`/admin`)

---

## Getting started

> Requires Node.js 18+ (you have v24). On Windows PowerShell, use `npm.cmd` if `npm` is blocked.

```powershell
# 1. Install dependencies
npm.cmd install

# 2. Create your local env file
Copy-Item .env.example .env.local

# 3. Run the dev server
npm.cmd run dev
```

Then open http://localhost:3000

### Try the flow (test mode)
1. Go to **Services** → pick one → configure → **Buy now**
2. Fill checkout (details, delivery, booking date) → **Pay**
3. On the **ExpressPay Sandbox** page, click **Pay now (simulate success)**
4. You land on the **order confirmation** page with a tracking status
5. Visit **/admin** (password `admin123`) to manage the order
6. Use **Track Order** with your `PP-...` ID anytime

---

## Going live (real payments)

1. Register a merchant account at **https://expresspaygh.com** and get your
   `merchant-id` and `api-key`.
2. In `.env.local` set:
   ```
   PAYMENT_MODE=live
   EXPRESSPAY_MERCHANT_ID=your_real_id
   EXPRESSPAY_API_KEY=your_real_key
   EXPRESSPAY_BASE_URL=https://expresspaygh.com/api/
   NEXT_PUBLIC_SITE_URL=https://your-live-domain.com
   ADMIN_PASSWORD=something_strong
   ```
   > As soon as real credentials are present, the app automatically switches from the
   > mock simulator to the real ExpressPay API. Use the sandbox URL
   > (`https://sandbox.expresspaygh.com/api/`) with sandbox credentials to test first.
3. Make sure your live site is reachable over HTTPS so ExpressPay can call:
   - Webhook (server): `/api/payments/expresspay/webhook`
   - Return (browser): `/api/payments/expresspay/return`
4. Deploy (e.g. **Vercel**): `npm.cmd run build` then host it.

### Important production note
The demo stores orders in a JSON file at `data/orders.json`. This is fine for local
testing but **not** for production (it won't work on serverless/Vercel and doesn't
scale). Replace `src/lib/orderStore.js` with a real database
(Postgres/Supabase/MySQL/MongoDB). All order reads/writes go through that one file, so
it's a contained change.

---

## Project structure

```
src/
  app/
    page.js                    Home
    services/                  Catalog + service detail
    cart/                      Cart
    checkout/                  Checkout (customer, delivery, booking, pay)
    booking/                   Standalone booking / quote request
    order/[id]/                Order confirmation + tracking view
    track/                     Look up order by ID
    admin/                     Admin dashboard
    pay/mock/                  Mock ExpressPay page (test mode only)
    api/
      checkout/                Creates order + initiates payment
      bookings/                Creates a booking/quote
      orders/[id]/             Public order lookup
      admin/orders/            Admin list + status update
      payments/
        mock/confirm/          Confirms a simulated payment
        expresspay/return/     Real ExpressPay browser return
        expresspay/webhook/    Real ExpressPay server webhook
  components/                  Header, Footer, forms, etc.
  lib/
    catalog.js                 Services + pricing
    delivery.js                Delivery zones
    cartStore.js               Cart state (zustand)
    orderStore.js              Order persistence (swap for a DB in prod)
    expresspay.js              ExpressPay integration + mock fallback
```

---

## Notes on payment providers

- **M-Pesa** is a Kenyan (Safaricom) service and is **not** available in Ghana. In
  Ghana, mobile money (MTN MoMo, Telecel Cash, AirtelTigo Money) is collected through
  aggregators like **ExpressPay**, which this site uses. So ExpressPay alone covers
  both cards and mobile money.
