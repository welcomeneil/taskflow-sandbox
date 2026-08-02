import assert from "node:assert/strict";
import { test } from "node:test";
import { validateLogin, renderLoginForm } from "../src/login.js";

test("accepts a well-formed login", () => {
  assert.deepEqual(validateLogin({ email: "neil@example.com", password: "hunter2hunter2" }), {
    ok: true,
    errors: [],
  });
});

test("rejects a malformed email", () => {
  const result = validateLogin({ email: "nope", password: "hunter2hunter2" });
  assert.equal(result.ok, false);
  assert.match(result.errors[0], /valid email/);
});

test("rejects a short password", () => {
  const result = validateLogin({ email: "neil@example.com", password: "short" });
  assert.equal(result.ok, false);
  assert.match(result.errors[0], /8 characters/);
});

test("renders mobile-friendly login form structure", () => {
  const container = { innerHTML: "" };
  renderLoginForm({ container });
  assert.match(container.innerHTML, /max-width: 400px/);
  assert.match(container.innerHTML, /id="login-form"/);
  assert.match(container.innerHTML, /type="email"/);
  assert.match(container.innerHTML, /type="password"/);
});
