// SCREEN: /patient/checkout
// The pretend card payment page of our mock gateway
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest } from "../lib/api";
import Message from "../components/Message";

export default function PatientCheckout() {
  // details of what we are paying for
  const [payment, setPayment] = useState(null);
  const [sessionId, setSessionId] = useState("");
  // card form fields
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  // load the payment details when the page opens
  useEffect(() => {
    // read ?session_id=... from the address
    const id = new URLSearchParams(window.location.search).get("session_id");
    setSessionId(id);

    apiRequest("/payments/session/" + encodeURIComponent(id))
      .then((data) => setPayment(data))
      .catch((err) => setError(err.message));
  }, []);

  // runs when the Pay button is clicked
  async function handlePay(event) {
    event.preventDefault();
    setError("");

    // client side validation (the server checks again)
    if (cardNumber.replace(/ /g, "").length !== 16) {
      setError("Card number must be 16 digits");
      return;
    }

    setBusy(true);
    try {
      await apiRequest("/payments/pay", "POST", {
        sessionId: sessionId,
        cardNumber: cardNumber,
        expiry: expiry,
        cvc: cvc,
      });
      // the next page asks the server to verify the payment
      router.push("/patient/payment-success?session_id=" + sessionId);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  // loading or error state
  if (!payment) {
    return <Message type={error ? "error" : ""} text={error || "Loading..."} />;
  }

  return (
    <div className="card narrow">
      <h1>Checkout</h1>
      <p className="message">Demo payment: no real money. Do not enter a real card.</p>

      <p>
        {payment.doctorName}, {payment.date} at {payment.time}
      </p>
      <p className="big">${payment.amount}</p>

      {payment.status === "Pending" ? (
        <form onSubmit={handlePay}>
          <label>
            Card number
            <input
              placeholder="4242 4242 4242 4242"
              inputMode="numeric"
              maxLength={19}
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              required
            />
          </label>
          <label>
            Expiry (MM/YY)
            <input placeholder="12/30" maxLength={5} value={expiry} onChange={(e) => setExpiry(e.target.value)} required />
          </label>
          <label>
            CVC
            <input placeholder="123" inputMode="numeric" maxLength={3} value={cvc} onChange={(e) => setCvc(e.target.value)} required />
          </label>
          <Message type="error" text={error} />
          <button disabled={busy}>{busy ? "Paying..." : "Pay now"}</button>
        </form>
      ) : (
        <Message text="This appointment does not need payment." />
      )}

      <p className="mt-4 text-center text-sm">
        <Link href="/patient/appointments">Cancel and go back</Link>
      </p>
    </div>
  );
}
