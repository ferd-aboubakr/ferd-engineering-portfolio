import { describe, expect, it } from "vitest";
import { validateContact } from "./contact-validate.js";

describe("validateContact", () => {
  const good = { name: "Sara", email: "sara@example.com", message: "Hello, I'd like to talk about a project." };

  it("accepts a valid submission and trims fields", () => {
    const r: any = validateContact({ ...good, name: "  Sara  " });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value.name).toBe("Sara");
  });

  it("rejects a bad email and a short message", () => {
    const r: any = validateContact({ ...good, email: "nope", message: "hi" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["email", "message"]);
  });

  it("rejects non-object bodies", () => {
    expect(validateContact(null).ok).toBe(false);
    expect(validateContact("text").ok).toBe(false);
  });

  it("flags the honeypot field as a bot", () => {
    const r: any = validateContact({ ...good, website: "http://spam.example" });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.isBot).toBe(true);
  });
});
