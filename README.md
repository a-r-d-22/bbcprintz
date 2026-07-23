# B.B.C PRINTZ — WordPress + WooCommerce (Docker)

A full printing-press online store for **B.B.C PRINTZ** (Sunyani–Berekum Rd,
Catholic University Road, Fiapre) built on **WordPress + WooCommerce**, running in
**Docker**, configured for **Ghana (GHS)**, with:

- 🖨️ Print-service products (business cards, flyers, banners, booklets, stickers, T-shirts)
- 📅 **Bookings** — a preferred date/time field on checkout, saved to each order
- 🚚 **Delivery** — Ghana shipping zones (Bono Region local, Greater Accra, Kumasi, Takoradi, rest of Ghana) + free shop pickup
- 💳 **Payments** — a custom **ExpressPay** gateway (cards + MTN/Telecel/AirtelTigo mobile money) with a **test/simulation mode** so you can try the whole flow before adding a real merchant account
- 🎨 **Custom Theme** — branded with B.B.C PRINTZ logo colours (Royal Blue, Red, Navy)

Everything (WordPress, MySQL, WooCommerce, products, delivery zones, the payment
gateway) is provisioned automatically.

---

## Prerequisites

1. **Docker Desktop** installed and running — https://www.docker.com/products/docker-desktop/
   - On Windows this needs WSL2 (Docker Desktop sets this up for you).

That's the only thing you install. Everything else runs inside Docker.

---

## Quick start (Windows)

From this folder (`printpress-wp`):

```powershell
powershell -ExecutionPolicy Bypass -File .\setup.ps1
```

This will:
1. Start MySQL + WordPress containers
2. Install WordPress and WooCommerce
3. Set the store to Ghana / GHS
4. Create all print products
5. Configure delivery zones + pickup
6. Activate the ExpressPay gateway (in test mode)

When it finishes, open:

- **Store:** http://localhost:8080
- **Shop:** http://localhost:8080/shop
- **Admin:** http://localhost:8080/wp-admin — user `admin`, password `admin12345`

### Manual start (any OS)

```bash
cp .env.example .env            # (Windows: Copy-Item .env.example .env)
docker compose up -d db wordpress
docker compose --profile tools run --rm --entrypoint sh wpcli /scripts/setup.sh
```

---

## Test the full flow (no real money)

1. Go to **/shop**, add a print service to the cart, and check out.
2. Fill in your details and pick a **booking date** and **delivery zone**.
3. Choose **Card / Mobile Money (ExpressPay)** and place the order.
4. You'll land on a **simulated ExpressPay page** — click **Pay now (simulate success)**.
5. The order is marked paid; view it under **WooCommerce → Orders** in wp-admin.

The booking date and delivery zone appear on the order in the admin.

---

## Going live with real ExpressPay

1. Get your **Merchant ID** and **API key** from https://expresspaygh.com.
2. Edit `.env`:
   ```
   EXPRESSPAY_TESTMODE=no
   EXPRESSPAY_MERCHANT_ID=your_real_id
   EXPRESSPAY_API_KEY=your_real_key
   EXPRESSPAY_BASE_URL=https://expresspaygh.com/api/    # or sandbox URL to test first
   ```
   (You can also set these in **WooCommerce → Settings → Payments → ExpressPay**;
   settings entered there override `.env`.)
3. Restart: `docker compose up -d`
4. **Important:** ExpressPay must be able to reach your callback URL over the public
   internet:
   ```
   https://YOUR-DOMAIN/?wc-api=printpress_expresspay
   ```
   `localhost` will not work for live payments — deploy to a public host (or use a
   tunnel like ngrok/Cloudflare Tunnel for testing) and set `WP_URL` accordingly.

---

## Common commands

```bash
docker compose ps                 # container status
docker compose logs -f wordpress  # WordPress logs
docker compose down               # stop (keeps data)
docker compose down -v            # stop and DELETE all data (fresh start)

# Re-run provisioning (safe/idempotent):
docker compose --profile tools run --rm --entrypoint sh wpcli /scripts/setup.sh

# Open a WP-CLI shell:
docker compose --profile tools run --rm wpcli wp --info
```

---

## Project structure

```
printpress-wp/
  docker-compose.yml        WordPress + MySQL + WP-CLI services
  .env.example / .env       Configuration (DB, site, ExpressPay)
  setup.ps1                 One-command Windows setup
  scripts/
    setup.sh                Installs WP + WooCommerce, runs provisioning
    provision.php           GHS currency, products, delivery zones, gateway
  wp-content/
    plugins/printpress-expresspay/
      printpress-expresspay.php                     Plugin bootstrap
      includes/class-wc-gateway-printpress-expresspay.php   ExpressPay gateway
    mu-plugins/
      printpress-bookings.php                        Booking date/time on checkout
```

WordPress core, uploads and the database live in Docker volumes (`wp_data`, `db_data`),
so they persist across restarts. Your custom code (gateway + bookings) is mounted from
this folder, so you can edit it and see changes immediately.

---

## Notes

- **Mobile money:** In Ghana, mobile money (MTN MoMo, Telecel Cash, AirtelTigo Money) is
  collected through aggregators like ExpressPay, which this gateway uses. M-Pesa is a
  Kenyan service and is not available in Ghana, so it is intentionally not included.
- **Product options** (quantity, finish, size, etc.) are described per product and
  confirmed with the customer after ordering. If you want fully self-service option
  pricing, these can be upgraded to WooCommerce *variable products* — ask and I can add
  that.
- Change the admin password immediately for any non-local use.
