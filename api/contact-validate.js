// Pure validation for the contact form. Shared by the serverless route and tests.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX = { name: 80, email: 120, message: 2000 };

export function validateContact(input) {
  const errors = {};
  if (input === null || typeof input !== "object") {
    return { ok: false, errors: { body: "Invalid request body." } };
  }
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";

  if (name.length < 2 || name.length > MAX.name) errors.name = "Please enter your name (2–80 characters).";
  if (!EMAIL.test(email) || email.length > MAX.email) errors.email = "Please enter a valid email address.";
  if (message.length < 10 || message.length > MAX.message) errors.message = "Message should be 10–2000 characters.";

  // Honeypot: real users leave this empty. Bots tend to fill it.
  const isBot = typeof input.website === "string" && input.website.trim() !== "";

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: { name, email, message }, isBot };
}
