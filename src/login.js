export function validateLogin({ email, password }) {
  const errors = [];
  if (!email || !email.includes("@")) errors.push("A valid email is required.");
  if (!password || password.length < 8) {
    errors.push("Password must be at least 8 characters.");
  }
  return { ok: errors.length === 0, errors };
}

export function renderLoginForm({ container, onSubmit }) {
  container.innerHTML = `
    <div class="login-container" style="max-width: 400px; margin: 0 auto; padding: 1.5rem; font-family: sans-serif;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1rem; text-align: center;">Welcome Back</h2>
      <form id="login-form" style="display: flex; flex-direction: column; gap: 1rem;">
        <div style="display: flex; flex-direction: column; gap: 0.3rem;">
          <label for="email" style="font-size: 0.875rem; font-weight: 600;">Email</label>
          <input type="email" id="email" name="email" required style="padding: 0.75rem; font-size: 1rem; border: 1px solid #ccc; border-radius: 8px;" />
        </div>
        <div style="display: flex; flex-direction: column; gap: 0.3rem;">
          <label for="password" style="font-size: 0.875rem; font-weight: 600;">Password</label>
          <input type="password" id="password" name="password" required style="padding: 0.75rem; font-size: 1rem; border: 1px solid #ccc; border-radius: 8px;" />
        </div>
        <div id="error-container" style="color: #e53e3e; font-size: 0.875rem; display: none;"></div>
        <button type="submit" style="background-color: #3182ce; color: white; padding: 0.875rem; font-size: 1rem; font-weight: 600; border: none; border-radius: 8px; cursor: pointer;">Sign In</button>
      </form>
    </div>
  `;

  const form = container.querySelector("#login-form");
  const errorContainer = container.querySelector("#error-container");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = form.email.value;
    const password = form.password.value;
    const validation = validateLogin({ email, password });

    if (!validation.ok) {
      errorContainer.style.display = "block";
      errorContainer.textContent = validation.errors.join(" ");
      return;
    }

    errorContainer.style.display = "none";
    errorContainer.textContent = "";
    if (onSubmit) {
      onSubmit({ email, password });
    }
  });
}
