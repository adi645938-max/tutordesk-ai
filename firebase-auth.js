import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const root = document.getElementById("auth-root");
const workspace = document.getElementById("workspace");
let appLoaded = false;

function showLogin(message = "") {
  workspace.hidden = true;
  root.hidden = false;
  root.innerHTML = `
    <main class="auth-shell">
      <section class="auth-card">
        <div class="auth-mark">◈</div>
        <p class="auth-kicker">STUDENT PERFORMANCE INTELLIGENCE</p>
        <h1>TutorDesk AI</h1>
        <p class="auth-subtitle">Sign in to access your teaching workspace.</p>
        <form id="login-form">
          <label class="auth-label" for="login-email">Email address</label>
          <input class="auth-input" id="login-email" type="email" autocomplete="username" required placeholder="you@example.com">
          <label class="auth-label" for="login-password">Password</label>
          <input class="auth-input" id="login-password" type="password" autocomplete="current-password" required placeholder="Enter your password">
          <button class="auth-submit" type="submit">Sign in</button>
          <button class="auth-reset" type="button" id="reset-password">Forgot password?</button>
          <p class="auth-message" id="auth-message" role="status">${escapeHtml(message)}</p>
        </form>
        <p class="auth-footnote">Access is restricted to authorized tutor accounts. Public sign-up is disabled.</p>
      </section>
    </main>`;

  document.getElementById("login-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = event.currentTarget.querySelector("button[type=submit]");
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    button.disabled = true;
    button.textContent = "Signing in…";
    setMessage("Checking your account…");
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      setMessage(authError(error));
      button.disabled = false;
      button.textContent = "Sign in";
    }
  });

  document.getElementById("reset-password").addEventListener("click", async () => {
    const email = document.getElementById("login-email").value.trim();
    if (!email) return setMessage("Enter your email address first, then choose Forgot password.");
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("If an account exists for this email, a password-reset email has been sent.");
    } catch (error) {
      setMessage(authError(error));
    }
  });
}

function setMessage(message) {
  const el = document.getElementById("auth-message");
  if (el) el.textContent = message;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function authError(error) {
  const code = error?.code || "";
  if (code.includes("invalid-credential") || code.includes("wrong-password") || code.includes("user-not-found")) return "Email or password is incorrect.";
  if (code.includes("too-many-requests")) return "Too many attempts. Please wait and try again.";
  if (code.includes("network-request-failed")) return "Network error. Check your internet connection.";
  if (code.includes("invalid-email")) return "Please enter a valid email address.";
  return "Sign-in could not be completed. Please check your details and try again.";
}

function enterWorkspace(user) {
  root.hidden = true;
  workspace.hidden = false;
  const header = workspace.querySelector("header");
  let account = document.getElementById("account-controls");
  if (!account) {
    account = document.createElement("div");
    account.id = "account-controls";
    account.className = "account-controls";
    header.appendChild(account);
  }
  account.innerHTML = `<span class="account-email" title="Signed in account">${escapeHtml(user.email || "Signed in")}</span><button id="sign-out" class="btn">Sign out</button>`;
  document.getElementById("sign-out").addEventListener("click", async () => {
    await signOut(auth);
  });
  if (!appLoaded) {
    appLoaded = true;
    import("./app.js").catch(() => {
      document.getElementById("app").innerHTML = '<section class="panel"><h2>Workspace could not load</h2><p class="muted">Refresh the page. If the problem continues, check the browser console.</p></section>';
    });
  }
}

onAuthStateChanged(auth, (user) => {
  if (user) enterWorkspace(user);
  else showLogin();
});
