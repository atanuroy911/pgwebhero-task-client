// SCREEN: /login
// Login page: email + password, or Google
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest } from "../lib/api";
import { saveLogin, pageAfterLogin } from "../lib/auth";
import GoogleButton from "../components/GoogleButton";
import Message from "../components/Message";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(event) {
    event.preventDefault(); // do not reload the page
    setError("");
    setLoading(true);
    try {
      const data = await apiRequest("/auth/login", "POST", { email: email, password: password });
      saveLogin(data);
      // go back to the wanted page, or to the dashboard
      router.push(pageAfterLogin(data.user.role));
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="card narrow">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        <Message type="error" text={error} />
        <button disabled={loading}>{loading ? "Please wait..." : "Login"}</button>
      </form>
      <p className="muted" style={{ margin: "12px 0" }}>
        No account? <Link href="/register">Register</Link>
      </p>
      <GoogleButton />
    </div>
  );
}
