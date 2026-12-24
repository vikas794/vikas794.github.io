import test from "node:test";
import assert from "node:assert/strict";
import { COOLDOWN_MS, clean, rateLimitMessage, recordSend, validate } from "../src/lib/contactForm.ts";

const ok = { name: "Ada Lovelace", email: "ada@example.com", message: "We are hiring a backend engineer." };

test("contact form validates input and limits repeat sends", () => {
  assert.deepEqual(validate(ok), {});
  assert.ok(validate({ ...ok, email: "ada@example" }).email);
  assert.ok(validate({ ...ok, email: "ada@example.com\nBcc: x@y.com" }).email);
  assert.ok(validate({ ...ok, message: "short" }).message);
  assert.equal(clean({ ...ok, email: " ADA@Example.com " }).email, "ada@example.com");
  assert.equal(rateLimitMessage(1_000_000), null);
  recordSend(1_000_000);
  assert.match(rateLimitMessage(1_001_000), /wait/i);
  assert.equal(rateLimitMessage(1_000_000 + COOLDOWN_MS + 1), null);
});
