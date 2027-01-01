import assert from "node:assert/strict";
import { test } from "node:test";
import { forms, problemWith, problemsWith } from "../app/lib/forms.ts";

const field = (type, name) => forms[type].fields.find((f) => f.name === name);

test("empty answers name what is missing, and optional ones pass", () => {
  assert.deepEqual(Object.keys(problemsWith("contact", {})), ["name", "email", "topic", "message"]);
  assert.deepEqual(Object.keys(problemsWith("feedback", {})), ["rating", "message"]);
  assert.equal(problemWith(field("contact", "name"), "   "), "Enter your name");
  assert.deepEqual(problemsWith("waitlist", { email: "a@b.co", campus: "EKSU", town: "Ado" }), {});
});

test("phone numbers are accepted the ways people write them", () => {
  for (const ok of ["08081234567", "0808 123 4567", "+234 808 123 4567", "2348081234567", "+23408081234567"])
    assert.equal(problemWith(field("rider", "phone"), ok), null, ok);
  for (const bad of ["0808123456", "12345", "+447911123456", "phone"])
    assert.match(problemWith(field("rider", "phone"), bad), /Nigerian phone number/, bad);
});

test("email and length are checked", () => {
  assert.match(problemWith(field("contact", "email"), "ada@example"), /valid email/);
  assert.match(problemWith(field("feedback", "email"), "nope"), /valid email/);
  assert.match(problemWith(field("contact", "message"), "a".repeat(2001)), /2,000/);
  assert.equal(problemWith(field("contact", "message"), "a".repeat(2000)), null);
});
