// The "Sign in with Google" button
"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { apiRequest } from "../lib/api";
import { saveLogin, pageAfterLogin } from "../lib/auth";
import Message from "./Message";

const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

export default function GoogleButton() {
  // the empty box where Google draws its button
  const boxRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  // draw the button after Google's script has loaded
  useEffect(() => {
    if (!ready) {
      return;
    }

    // Google calls this after the user picks an account
    async function handleGoogle(response) {
      try {
        // send Google's proof to our server, which checks it and returns our token
        const data = await apiRequest("/auth/google", "POST", { credential: response.credential });
        saveLogin(data);
        router.push(pageAfterLogin(data.user.role));
      } catch (err) {
        setError(err.message);
      }
    }

    window.google.accounts.id.initialize({ client_id: CLIENT_ID, callback: handleGoogle });
    window.google.accounts.id.renderButton(boxRef.current, { theme: "outline", size: "large" });
  }, [ready, router]);

  // without a client id the button cannot work
  if (!CLIENT_ID) {
    return <p className="muted">Google login is not configured.</p>;
  }

  return (
    <div>
      {/* load Google's script; onReady also runs when we come back to this page */}
      <Script src="https://accounts.google.com/gsi/client" onReady={() => setReady(true)} />
      <div ref={boxRef}></div>
      <Message type="error" text={error} />
    </div>
  );
}
