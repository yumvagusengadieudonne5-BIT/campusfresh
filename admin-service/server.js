"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const express = require("express");
const session = require("express-session");
const connectPgSimple = require("connect-pg-simple");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const { Pool } = require("pg");

const PgSessionStore = connectPgSimple(session);
const SERVICE_RATES = Object.freeze({
  "wash-fold": { name: "Wash & fold", rate: 1500 },
  "dry-fold": { name: "Dry & fold", rate: 1200 },
  ironing: { name: "Ironing", rate: 1000 },
  bedding: { name: "Bedding", rate: 2500 },
  express: { name: "Express", rate: 2500 }
});
const PAYMENT_METHODS = new Set(["Pay at pickup", "Mobile money", "Card on delivery"]);
const PICKUP_SLOTS = new Set([
  "Tomorrow, 09:00–11:00",
  "Tomorrow, 11:00–13:00",
  "Tomorrow, 13:00–15:00",
  "Tomorrow, 15:00–17:00"
]);
const NEXT_STATUS = Object.freeze({
  Scheduled: "Collection",
  Collection: "Washing",
  Washing: "Drying",
  Drying: "Ready",
  Ready: "Delivered"
});
const PUBLIC_FIELDS = `o.id, o.service_name AS service, o.total, o.payment_status AS payment,
  o.status, o.location, o.slot, o.weight, o.created_at AS "createdAt"`;
const ADMIN_FIELDS = `${PUBLIC_FIELDS}, c.id AS "customerId", c.name AS customer, c.phone`;

function passwordHashParts(encodedHash) {
  if (typeof encodedHash !== "string") return null;
  const [algorithm, salt, hash] = encodedHash.split("$");
  if (algorithm !== "scrypt" || !salt || !hash) return null;
  try {
    const saltBuffer = Buffer.from(salt, "base64url");
    const hashBuffer = Buffer.from(hash, "base64url");
    if (saltBuffer.length !== 16 || hashBuffer.length !== 64) return null;
    return { saltBuffer, hashBuffer };
  } catch {
    return null;
  }
}

function verifyPassword(password, encodedHash) {
  const parts = passwordHashParts(encodedHash);
  if (!parts || typeof password !== "string") return false;
  const actual = crypto.scryptSync(password, parts.saltBuffer, parts.hashBuffer.length, {
    N: 16384,
    r: 8,
    p: 1,
    maxmem: 64 * 1024 * 1024
  });
  return crypto.timingSafeEqual(actual, parts.hashBuffer);
}

function verifyAdminCredentials(username, password, expectedUsername, encodedHash) {
  const normalizedUsername = typeof username === "string"
    ? username.trim().toLocaleLowerCase("en-US")
    : "";
  return normalizedUsername === expectedUsername && verifyPassword(password, encodedHash);
}

function validateBooking(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const location = typeof body.location === "string" ? body.location.trim() : "";
  const slot = typeof body.slot === "string" ? body.slot.trim() : "";
  const serviceId = typeof body.serviceId === "string" ? body.serviceId : "";
  const weight = Number(body.weight);
  const paymentMethod = typeof body.paymentMethod === "string" ? body.paymentMethod : "";
  const service = Object.prototype.hasOwnProperty.call(SERVICE_RATES, serviceId) ? SERVICE_RATES[serviceId] : null;
  const digits = phone.replace(/\D/g, "");

  if (!name || name.length > 120 || !location || location.length > 240) return null;
  if (digits.length < 8 || digits.length > 15 || !PICKUP_SLOTS.has(slot)) return null;
  if (!service || !Number.isInteger(weight) || weight < 3 || weight > 20) return null;
  if (!PAYMENT_METHODS.has(paymentMethod)) return null;

  return {
    name,
    phone,
    location,
    slot,
    serviceId,
    serviceName: service.name,
    rate: service.rate,
    weight,
    total: service.rate * weight,
    paymentMethod,
    paymentStatus: paymentMethod === "Pay at pickup" ? "At pickup" : "Pending"
  };
}

function normalizeCustomer(value) {
  return value.normalize("NFKC").trim().toLocaleLowerCase("en-US");
}

function safeOrderId(value) {
  return typeof value === "string" && /^CF-[A-F0-9]{20}$/.test(value);
}

function createApp({ pool, env = process.env }) {
  const adminUsername = String(env.ADMIN_USERNAME || env.ADMIN_EMAIL || "").trim().toLocaleLowerCase("en-US");
  const adminPasswordHash = env.ADMIN_PASSWORD_HASH;
  const sessionSecret = env.SESSION_SECRET;
  const allowedOrigins = new Set(
    String(env.PUBLIC_SITE_ORIGIN || "")
      .split(",")
      .map(origin => origin.trim())
      .filter(Boolean)
  );
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  app.use(helmet());
  app.use(express.json({ limit: "16kb" }));
  app.use(express.urlencoded({ extended: false, limit: "8kb" }));
  app.use((req, res, next) => {
    const origin = req.get("Origin");
    if (!origin) return next();
    const ownOrigin = `${req.protocol}://${req.get("host")}`;
    if (origin === ownOrigin) return next();
    if (!allowedOrigins.has(origin)) return res.status(403).json({ error: "Origin is not allowed." });
    res.set("Access-Control-Allow-Origin", origin);
    res.set("Vary", "Origin");
    res.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.set("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") return res.sendStatus(204);
    return next();
  });
  app.use(session({
    name: "campusfresh.sid",
    secret: sessionSecret,
    store: new PgSessionStore({ pool, createTableIfMissing: true, tableName: "campusfresh_sessions" }),
    resave: false,
    saveUninitialized: false,
    rolling: true,
    cookie: {
      httpOnly: true,
      secure: env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 8 * 60 * 60 * 1000
    }
  }));

  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 8,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { error: "Too many sign-in attempts. Try again later." }
  });
  const publicApiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 60,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { error: "Too many requests. Try again later." }
  });
  const requireSameOrigin = (req, res, next) => {
    const origin = req.get("Origin");
    const expected = `${req.protocol}://${req.get("host")}`;
    if (origin !== expected) return res.status(403).json({ error: "Request origin was rejected." });
    return next();
  };
  const requireAdminApi = (req, res, next) => {
    if (req.session?.adminUsername !== adminUsername) return res.status(401).json({ error: "Please sign in again." });
    res.set("Cache-Control", "no-store");
    return next();
  };
  const requireAdminPage = (req, res, next) => {
    if (req.session?.adminUsername !== adminUsername) return res.redirect(303, "/login");
    res.set("Cache-Control", "no-store");
    return next();
  };
  const loginPage = path.join(__dirname, "public", "login.html");
  const loginScript = path.join(__dirname, "public", "login.js");
  const adminPage = path.join(__dirname, "public", "admin.html");
  const adminScript = path.join(__dirname, "public", "admin.js");
  const publicStyles = path.join(__dirname, "public", "admin.css");
  const logo = path.join(__dirname, "public", "campusfresh-washer.png");

  app.get("/healthz", async (req, res, next) => {
    try {
      await pool.query("SELECT 1");
      res.json({ ok: true });
    } catch (error) {
      next(error);
    }
  });
  app.get("/", (req, res) => res.redirect(302, "/login"));
  app.get("/login", (req, res) => {
    if (req.session?.adminUsername === adminUsername) return res.redirect(303, "/admin");
    return res.sendFile(loginPage);
  });
  app.get("/admin.css", (req, res) => res.sendFile(publicStyles));
  app.get("/login.js", (req, res) => res.sendFile(loginScript));
  app.get("/campusfresh-washer.png", (req, res) => res.sendFile(logo));
  app.get("/admin", requireAdminPage, (req, res) => res.sendFile(adminPage));
  app.get("/admin.js", requireAdminPage, (req, res) => res.sendFile(adminScript));

  app.post("/login", loginLimiter, requireSameOrigin, (req, res, next) => {
    const username = req.body?.username;
    const password = typeof req.body?.password === "string" ? req.body.password : "";
    if (!verifyAdminCredentials(username, password, adminUsername, adminPasswordHash)) {
      return res.redirect(303, "/login?error=1");
    }
    return req.session.regenerate(error => {
      if (error) return next(error);
      req.session.adminUsername = adminUsername;
      return req.session.save(saveError => {
        if (saveError) return next(saveError);
        return res.redirect(303, "/admin");
      });
    });
  });
  app.post("/logout", requireAdminPage, requireSameOrigin, (req, res, next) => {
    req.session.destroy(error => {
      if (error) return next(error);
      res.clearCookie("campusfresh.sid", { httpOnly: true, secure: env.NODE_ENV === "production", sameSite: "strict" });
      return res.redirect(303, "/login");
    });
  });

  app.post("/api/orders", publicApiLimiter, async (req, res, next) => {
    const booking = validateBooking(req.body);
    if (!booking) return res.status(400).json({ error: "Check the booking details and try again." });
    let client;
    try {
      client = await pool.connect();
      await client.query("BEGIN");
      const customerResult = await client.query(
        `INSERT INTO customers (name, phone, normalized_name, normalized_phone)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (normalized_name, normalized_phone)
         DO UPDATE SET name = EXCLUDED.name, phone = EXCLUDED.phone
         RETURNING id`,
        [
          booking.name,
          booking.phone,
          normalizeCustomer(booking.name),
          booking.phone.replace(/\D/g, "")
        ]
      );
      const id = `CF-${crypto.randomBytes(10).toString("hex").toUpperCase()}`;
      const result = await client.query(
        `INSERT INTO orders (
           id, customer_id, service_id, service_name, weight, total,
           payment_method, payment_status, status, location, slot
         ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'Scheduled', $9, $10)
         RETURNING id, service_name AS service, total, payment_status AS payment,
                   status, location, slot, weight, created_at AS "createdAt"`,
        [
          id,
          customerResult.rows[0].id,
          booking.serviceId,
          booking.serviceName,
          booking.weight,
          booking.total,
          booking.paymentMethod,
          booking.paymentStatus,
          booking.location,
          booking.slot
        ]
      );
      await client.query("COMMIT");
      return res.status(201).json({ order: result.rows[0] });
    } catch (error) {
      if (client) {
        try {
          await client.query("ROLLBACK");
        } catch (rollbackError) {
          console.error("CampusFresh booking transaction rollback failed.", rollbackError);
        }
      }
      return next(error);
    } finally {
      if (client) client.release();
    }
  });

  app.get("/api/orders/:id", publicApiLimiter, async (req, res, next) => {
    if (!safeOrderId(req.params.id)) return res.status(404).json({ error: "Order not found." });
    try {
      const result = await pool.query(
        `SELECT ${PUBLIC_FIELDS} FROM orders o WHERE o.id = $1`,
        [req.params.id]
      );
      if (!result.rowCount) return res.status(404).json({ error: "Order not found." });
      return res.json({ order: result.rows[0] });
    } catch (error) {
      return next(error);
    }
  });

  app.get("/api/admin/orders", requireAdminApi, async (req, res, next) => {
    try {
      const result = await pool.query(
        `SELECT ${ADMIN_FIELDS}
         FROM orders o JOIN customers c ON c.id = o.customer_id
         ORDER BY o.created_at DESC LIMIT 500`
      );
      return res.json({ orders: result.rows });
    } catch (error) {
      return next(error);
    }
  });
  app.get("/api/admin/customers", requireAdminApi, async (req, res, next) => {
    try {
      const result = await pool.query(
        `SELECT c.id, c.name AS customer, c.phone,
                latest.id AS "latestOrderId", latest.service_name AS service,
                latest.status, latest.location
         FROM customers c
         LEFT JOIN LATERAL (
           SELECT id, service_name, status, location
           FROM orders WHERE customer_id = c.id
           ORDER BY created_at DESC LIMIT 1
         ) latest ON true
         ORDER BY c.created_at DESC LIMIT 500`
      );
      return res.json({ customers: result.rows });
    } catch (error) {
      return next(error);
    }
  });
  app.get("/api/admin/summary", requireAdminApi, async (req, res, next) => {
    try {
      const result = await pool.query(
        `SELECT COUNT(*)::int AS total,
                COUNT(*) FILTER (WHERE status NOT IN ('Ready', 'Delivered'))::int AS in_progress,
                COALESCE(SUM(total) FILTER (WHERE payment_status = 'Paid'), 0)::int AS collected,
                COUNT(*) FILTER (WHERE payment_status IN ('At pickup', 'Pending'))::int AS pending
         FROM orders`
      );
      const row = result.rows[0];
      return res.json({
        summary: {
          total: row.total,
          inProgress: row.in_progress,
          collected: row.collected,
          pending: row.pending
        }
      });
    } catch (error) {
      return next(error);
    }
  });
  app.patch("/api/admin/orders/:id/status", requireSameOrigin, requireAdminApi, async (req, res, next) => {
    const nextStatus = Object.prototype.hasOwnProperty.call(NEXT_STATUS, req.body?.status)
      ? NEXT_STATUS[req.body.status]
      : null;
    if (!safeOrderId(req.params.id) || !nextStatus) return res.status(400).json({ error: "Invalid order update." });
    try {
      const result = await pool.query(
        `UPDATE orders SET status = $2, updated_at = now()
         WHERE id = $1 AND status = $3
         RETURNING id`,
        [req.params.id, nextStatus, req.body.status]
      );
      if (!result.rowCount) return res.status(404).json({ error: "Order not found or status has changed." });
      return res.json({ ok: true });
    } catch (error) {
      return next(error);
    }
  });
  app.patch("/api/admin/orders/:id/payment", requireSameOrigin, requireAdminApi, async (req, res, next) => {
    const paymentStatus = req.body?.status;
    if (!safeOrderId(req.params.id) || !["Paid", "Pending"].includes(paymentStatus)) {
      return res.status(400).json({ error: "Invalid payment update." });
    }
    try {
      const result = await pool.query(
        `UPDATE orders SET payment_status = $2, updated_at = now()
         WHERE id = $1 AND payment_status <> $2 RETURNING id`,
        [req.params.id, paymentStatus]
      );
      if (!result.rowCount) return res.status(404).json({ error: "Order not found or payment already has that status." });
      return res.json({ ok: true });
    } catch (error) {
      return next(error);
    }
  });
  app.delete("/api/admin/orders/:id", requireSameOrigin, requireAdminApi, async (req, res, next) => {
    if (!safeOrderId(req.params.id)) return res.status(400).json({ error: "Invalid order reference." });
    try {
      const result = await pool.query("DELETE FROM orders WHERE id = $1 RETURNING id", [req.params.id]);
      if (!result.rowCount) return res.status(404).json({ error: "Order not found." });
      return res.json({ ok: true });
    } catch (error) {
      return next(error);
    }
  });
  app.delete("/api/admin/customers/:id", requireSameOrigin, requireAdminApi, async (req, res, next) => {
    if (!/^[0-9a-f-]{36}$/i.test(req.params.id)) return res.status(400).json({ error: "Invalid customer reference." });
    try {
      const result = await pool.query("DELETE FROM customers WHERE id = $1 RETURNING id", [req.params.id]);
      if (!result.rowCount) return res.status(404).json({ error: "Customer not found." });
      return res.json({ ok: true });
    } catch (error) {
      return next(error);
    }
  });

  app.use((req, res) => res.status(404).json({ error: "Not found." }));
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    console.error("CampusFresh request failed.", error);
    return res.status(500).json({ error: "The request could not be completed. Please try again." });
  });
  return app;
}

async function start() {
  const env = process.env;
  if (!env.DATABASE_URL || !String(env.ADMIN_USERNAME || env.ADMIN_EMAIL || "").trim() || !passwordHashParts(env.ADMIN_PASSWORD_HASH) || !env.SESSION_SECRET || env.SESSION_SECRET.length < 32) {
    throw new Error("Set DATABASE_URL, ADMIN_USERNAME, a valid ADMIN_PASSWORD_HASH, and a 32-character SESSION_SECRET.");
  }
  const pool = new Pool({ connectionString: env.DATABASE_URL });
  try {
    const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
    await pool.query(schema);
    const app = createApp({ pool, env });
    const port = Number(env.PORT || 10000);
    app.listen(port, "0.0.0.0", () => console.log(`CampusFresh admin service listening on port ${port}.`));
  } catch (error) {
    await pool.end();
    throw error;
  }
}

if (require.main === module) {
  start().catch(error => {
    console.error("CampusFresh admin service could not start.", error);
    process.exitCode = 1;
  });
}

module.exports = { SERVICE_RATES, createApp, normalizeCustomer, passwordHashParts, safeOrderId, validateBooking, verifyAdminCredentials, verifyPassword };
