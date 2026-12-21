"use strict";

const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const test = require("node:test");
const { createApp, normalizeCustomer, safeOrderId, validateBooking, verifyAdminCredentials, verifyPassword } = require("./server");

test("booking totals are calculated from the approved service rate and weight", () => {
  const booking = validateBooking({
    name: "Student Example",
    phone: "+250 798 010 753",
    location: "UR Huye campus",
    slot: "Tomorrow, 09:00–11:00",
    serviceId: "wash-fold",
    weight: 6,
    paymentMethod: "Mobile money",
    total: 1
  });

  assert.equal(booking.total, 9000);
  assert.equal(booking.serviceName, "Wash & fold");
  assert.equal(booking.paymentStatus, "Pending");
});

test("booking validation rejects unsupported services, weights and payment methods", () => {
  const booking = {
    name: "Student Example",
    phone: "+250 798 010 753",
    location: "UR Huye campus",
    slot: "Tomorrow, 09:00–11:00",
    serviceId: "wash-fold",
    weight: 6,
    paymentMethod: "Mobile money"
  };

  assert.equal(validateBooking({ ...booking, serviceId: "unknown" }), null);
  assert.equal(validateBooking({ ...booking, weight: 21 }), null);
  assert.equal(validateBooking({ ...booking, paymentMethod: "Cashapp" }), null);
  assert.equal(validateBooking({ ...booking, phone: "123" }), null);
  assert.equal(validateBooking({ ...booking, slot: "Next month, whenever" }), null);
  assert.equal(validateBooking({ ...booking, serviceId: "toString" }), null);
});

test("order references accept only generated CF identifiers", () => {
  assert.equal(safeOrderId("CF-0123456789ABCDEF0123"), true);
  assert.equal(safeOrderId("CF-2050"), false);
  assert.equal(safeOrderId("CF-0123456789abcdef0123"), false);
});

test("admin password verification checks the scrypt hash in constant-time", () => {
  const password = "a-private-test-password";
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
  const encoded = `scrypt$${salt.toString("base64url")}$${hash.toString("base64url")}`;

  assert.equal(verifyPassword(password, encoded), true);
  assert.equal(verifyPassword("incorrect-password", encoded), false);
  assert.equal(verifyPassword(password, "plain-text-password"), false);
});

test("admin credentials accept the configured username case-insensitively and require the password", () => {
  const password = "test-only-admin-password";
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
  const encoded = `scrypt$${salt.toString("base64url")}$${hash.toString("base64url")}`;

  assert.equal(verifyAdminCredentials(" Dieudonne ", password, "dieudonne", encoded), true);
  assert.equal(verifyAdminCredentials("another-user", password, "dieudonne", encoded), false);
  assert.equal(verifyAdminCredentials("dieudonne", "incorrect-password", "dieudonne", encoded), false);
});

test("customer deduplication normalization ignores casing and Unicode composition", () => {
  assert.equal(normalizeCustomer("  Éric  "), normalizeCustomer("e\u0301ric"));
});

test("admin pages and data APIs deny requests without an authenticated session", async t => {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync("test-only-admin-password", salt, 64, {
    N: 16384,
    r: 8,
    p: 1,
    maxmem: 64 * 1024 * 1024
  });
  const app = createApp({
    pool: { query: async () => ({ rows: [] }) },
    env: {
      ADMIN_EMAIL: "admin@example.test",
      ADMIN_PASSWORD_HASH: `scrypt$${salt.toString("base64url")}$${hash.toString("base64url")}`,
      SESSION_SECRET: "a-test-session-secret-with-at-least-32-characters",
      PUBLIC_SITE_ORIGIN: "https://example.test"
    }
  });
  const server = app.listen(0, "127.0.0.1");
  await new Promise(resolve => server.once("listening", resolve));
  t.after(() => new Promise((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  }));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  const apiResponse = await fetch(`${baseUrl}/api/admin/orders`);
  const pageResponse = await fetch(`${baseUrl}/admin`, { redirect: "manual" });
  const scriptResponse = await fetch(`${baseUrl}/admin.js`, { redirect: "manual" });

  assert.equal(apiResponse.status, 401);
  assert.equal(pageResponse.status, 303);
  assert.equal(pageResponse.headers.get("location"), "/login");
  assert.equal(scriptResponse.status, 303);
});
