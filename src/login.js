export function validateLogin({ email, password }) {
  const errors = [];
  if (!email || !email.includes("@")) errors.push("A valid email is required.");
  if (!password || password.length < 8) {
    errors.push("Password must be at least 8 characters.");
  }
  return { ok: errors.length === 0, errors };
}
