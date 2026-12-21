# CampusFresh

CampusFresh is a responsive laundry-service website for University of Rwanda students in Huye. The public website is a vanilla HTML/CSS/JavaScript app. The separate `admin-service` is a Node.js/PostgreSQL service for private operations and shared bookings.

## Public website

Run the site locally from the project directory:

```powershell
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). Until `api-config.js` is configured with the deployed service URL, bookings and tracking use the browser's local demo data.

## Private operations setup

The website's public hosting cannot securely protect an admin password. The Operations link opens a separate server-hosted portal; admin pages, sessions, order management, and deletion APIs are protected on the server. Never put an admin password or database credential in `app.js`, `api-config.js`, or Git.

### Deploy the service

1. Create a persistent PostgreSQL database with your hosting provider and keep its connection URL private.
2. In Render, create a **Blueprint** from this repository and use the included `render.yaml` to create the `campusfresh-admin` web service. Connect a persistent PostgreSQL database and set the service's `DATABASE_URL` to the database's private connection URL.
3. Generate an admin password hash locally from a terminal in `admin-service`:

   ```powershell
   npm install
   npm run create-admin-hash
   ```

   Enter a unique password of at least 14 characters at the hidden prompts. Do not reuse a password previously sent in a chat. Copy only the value after `ADMIN_PASSWORD_HASH=` into the Render service's environment settings; do not share or commit it. Set `ADMIN_USERNAME` there (the Blueprint defaults it to `dieudonne`). Render generates `SESSION_SECRET` from the Blueprint configuration. Never put the plaintext password in source code or commit it.
4. Deploy the service and verify `https://<your-service>.onrender.com/healthz` returns `{"ok":true}`. Open `https://<your-service>.onrender.com/login` to access the portal.
5. Edit `api-config.js` with the service's actual base URL (no trailing slash):

   ```js
   window.CAMPUSFRESH_CONFIG = {
     apiBaseUrl: "https://<your-service>.onrender.com",
     adminPortalUrl: "https://<your-service>.onrender.com"
   };
   ```

6. Publish the updated public website to Vercel. Confirm `PUBLIC_SITE_ORIGIN` on Render matches the deployed site origin. New public bookings will then be stored in PostgreSQL and available to the private Operations portal; order tracking will look up the same records. Bookings made while `apiBaseUrl` is empty remain local demo data and are not visible in Operations.

The Blueprint defaults to `campusfresh-admin.onrender.com`; Render may require a different available subdomain. Update both values in `api-config.js` to match the URL actually assigned. The Blueprint allows `https://campusfresh.vercel.app`; update `PUBLIC_SITE_ORIGIN` in the Render environment if the public website's origin changes.

### Local service checks

From `admin-service`:

```powershell
npm install
npm test
```

`npm start` requires the private `DATABASE_URL`, `ADMIN_USERNAME` (older deployments may continue using `ADMIN_EMAIL`), `ADMIN_PASSWORD_HASH`, and `SESSION_SECRET` environment variables. Do not put production secrets in a local `.env` file that could be committed.

## Website features

- Landing page with services, pricing, FAQs, and About Us
- Booking, order confirmation, and order tracking
- Partner inquiry and confirmation views
- English, French, and Kinyarwanda language options, plus light and dark themes
- FreshBot demo replies; it does not connect to Copilot or another AI provider
- Private server-hosted Operations portal for orders, customers, and payments

Deleting an order removes its payment information. Deleting a customer also removes all linked orders and their payment information. These actions cannot be undone.
