// SCREEN: /admin/payments
// The admin sees every payment
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";
import Message from "../components/Message";

export default function AdminPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // load once when the page opens
  useEffect(() => {
    apiRequest("/admin/payments")
      .then((data) => {
        setPayments(data.payments);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <Message text="Loading..." />;
  }

  return (
    <>
      <h1>Payments</h1>
      <Message type="error" text={error} />
      {!error && payments.length === 0 && <Message text="No payments yet." />}

      {payments.length > 0 && (
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>Paid on</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Transaction</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((item) => (
                <tr key={item._id}>
                  <td>{new Date(item.paidAt).toLocaleDateString()}</td>
                  <td>{item.patientId ? item.patientId.name : "-"}</td>
                  <td>{item.doctorId ? item.doctorId.name : "-"}</td>
                  <td>${item.amount}</td>
                  <td>{item.paymentStatus}</td>
                  <td>{item.transactionId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
