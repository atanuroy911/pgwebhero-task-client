// SCREEN: /register
// Register page: creates a new patient account
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "../lib/api";
import { saveLogin, pageAfterLogin } from "../lib/auth";
import GoogleButton from "../components/GoogleButton";
import Message from "../components/Message";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    // client side validation (the server checks again)
    if (name.trim().length < 2) {
      setError("Name must be at least 2 letters");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      const data = await apiRequest("/auth/register", "POST", { name: name, email: email, password: password });
      saveLogin(data);
      router.push(pageAfterLogin(data.user.role));
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="card narrow">
      <h1>Create account</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input value={name} maxLength={60} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={password} maxLength={72} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        <Message type="error" text={error} />
        <button disabled={loading}>{loading ? "Please wait..." : "Register"}</button>
      </form>
      <div style={{ marginTop: 12 }}>
        <GoogleButton />
      </div>
    </div>
  );
}
