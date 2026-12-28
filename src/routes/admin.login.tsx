import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { Icon } from "@/components/site/icons";
import { Brand } from "@/components/site/SiteLayout";
import { useToast } from "@/components/site/ui";
import { useSite } from "@/lib/site-store";
import { ADMIN_EMAIL, ADMIN_PASSWORD, checkAdminCredentials } from "@/lib/validation";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Admin Login | Jay Industries and Dynamics" }, { name: "robots", content: "noindex" }] }),
  component: AdminLogin,
});

function AdminLogin() {
  const { authed, ready, login } = useSite();
  const toast = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (ready && authed) void navigate({ to: "/admin/dashboard" });
  }, [ready, authed, navigate]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("Please enter both email and password.");
      return;
    }
    if (!checkAdminCredentials(email, password)) {
      setError("Invalid email or password.");
      toast("error", "Invalid credentials. Please try again.");
      return;
    }
    setError("");
    login();
    toast("success", "Login successful. Welcome back!");
  };

  return (
    <div className="bg-gradient-navy relative grid min-h-screen place-items-center px-4 py-10">
      <div className="bg-grid-lines absolute inset-0 opacity-25" />
      <div className="animate-page relative w-full max-w-md">
        <Link to="/" className="mb-6 flex justify-center"><Brand /></Link>
        <form onSubmit={submit} noValidate className="rounded-2xl bg-card p-6 shadow-lift sm:p-8">
          <h1 className="text-2xl font-extrabold text-ink">Admin Login</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to manage the website content.</p>
          <div className="mt-5 rounded-xl border border-orange/40 bg-orange/10 p-4 text-sm">
            <p className="text-xs font-extrabold tracking-wider text-steel uppercase">Demo Credentials</p>
            <p className="mt-2 text-ink">Email: <strong>{ADMIN_EMAIL}</strong></p>
            <p className="text-ink">Password: <strong>{ADMIN_PASSWORD}</strong></p>
            <button type="button" className="btn btn-navy mt-3 px-4 py-2 text-xs" onClick={() => { setEmail(ADMIN_EMAIL); setPassword(ADMIN_PASSWORD); setError(""); }}>
              Auto Fill Credentials
            </button>
          </div>
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="admin-email" className="field-label">Email</label>
              <input id="admin-email" type="email" autoComplete="username" className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <label htmlFor="admin-password" className="field-label">Password</label>
              <div className="relative">
                <input id="admin-password" type={show ? "text" : "password"} autoComplete="current-password" className="field pr-11" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow((v) => !v)} className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded text-muted-foreground hover:text-ink">
                  <Icon name={show ? "eyeOff" : "eye"} className="size-4" />
                </button>
              </div>
            </div>
            {error ? <p role="alert" className="text-sm font-semibold text-destructive">{error}</p> : null}
            <button type="submit" className="btn btn-orange w-full">Login</button>
          </div>
          <Link to="/" className="mt-5 block text-center text-sm font-bold text-electric hover:underline">← Back to website</Link>
        </form>
      </div>
    </div>
  );
}
