import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const config = window.RESET_OS_CONFIG;
const supabase = createClient(config.supabaseUrl, config.supabasePublishableKey);
const $ = (id) => document.getElementById(id);
const authPanel = $("authPanel"), appPanel = $("appPanel");
const message = (text, error = false) => { $("authMessage").textContent = text; $("authMessage").className = error ? "message error" : "message"; };

async function showSession(session) {
  const signedIn = !!session;
  authPanel.hidden = signedIn;
  appPanel.hidden = !signedIn;
  $("sessionBadge").textContent = signedIn ? "Secure session active" : "Not signed in";
  if (signedIn) {
    $("userEmail").textContent = session.user.email || "";
    $("cloudStatus").textContent = "Connected to Supabase Auth. Your database tables are protected by Row Level Security.";
  }
}

$("authForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = $("email").value.trim(), password = $("password").value;
  $("loginBtn").disabled = true; message("Signing in…");
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  $("loginBtn").disabled = false;
  if (error) return message(error.message, true);
  message("Signed in successfully."); await showSession(data.session);
});

$("signupBtn").addEventListener("click", async () => {
  const email = $("email").value.trim(), password = $("password").value;
  if (!email || password.length < 8) return message("Enter a valid email and a password of at least 8 characters.", true);
  $("signupBtn").disabled = true; message("Creating your account…");
  const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } });
  $("signupBtn").disabled = false;
  if (error) return message(error.message, true);
  if (data.session) { message("Account created. You are signed in."); await showSession(data.session); }
  else message("Account created. Check your email and click the confirmation link, then return here to sign in.");
});

$("resetBtn").addEventListener("click", async () => {
  const email = $("email").value.trim();
  if (!email) return message("Enter your email address first.", true);
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
  message(error ? error.message : "If an account exists for that email, a password-reset link has been sent.", !!error);
});

$("logoutBtn").addEventListener("click", async () => {
  const { error } = await supabase.auth.signOut();
  if (error) return ($("cloudStatus").textContent = error.message);
  await showSession(null);
});

supabase.auth.onAuthStateChange((_event, session) => { showSession(session); });
const { data: { session }, error } = await supabase.auth.getSession();
if (error) message(error.message, true);
await showSession(session);
