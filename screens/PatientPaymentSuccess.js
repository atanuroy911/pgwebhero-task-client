// SCREEN: /patient/payment-success
// The payment page sends the patient here. The server then VERIFIES the payment.
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "../lib/api";
import Message from "../components/Message";

export default function PatientPaymentSuccess() {
  const [message, setMessage] = useState("Checking your payment...");
  const [type, setType] = useState("");

  useEffect(() => {
    // read ?session_id=... from the address
    const sessionId = new URLSearchParams(window.location.search).get("session_id");

    apiRequest("/payments/confirm", "POST", { sessionId: sessionId })
      .then((data) => {
        if (data.appointment.paymentStatus === "Refunded") {
          setMessage("This booking was cancelled, so your money was refunded.");
        } else {
          setMessage("Payment successful! Now wait for the doctor to approve.");
          setType("success");
        }
      })
      .catch((err) => {
        setMessage(err.message);
        setType("error");
      });
  }, []);

  return (
    <div className="card">
      <h1>Payment</h1>
      <Message type={type} text={message} />
      <Link href="/patient/appointments">Back to my appointments</Link>
    </div>
  );
}
