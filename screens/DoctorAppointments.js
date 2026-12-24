// SCREEN: /doctor/appointments
// The doctor approves, declines or completes appointments
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";
import Message from "../components/Message";
import StatusBadge from "../components/StatusBadge";

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // get the list from the server
  async function load() {
    try {
      const data = await apiRequest("/appointments/doctor");
      setAppointments(data.appointments);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  // action is "approve", "complete" or "cancel"
  async function act(id, action) {
    if (action === "cancel" && !window.confirm("Decline this appointment? A paid fee will be refunded.")) {
      return;
    }
    setError("");
    setBusy(true);
    try {
      await apiRequest("/appointments/" + id + "/" + action, "PATCH");
    } catch (err) {
      setError(err.message);
    }
    await load();
    setBusy(false);
  }

  if (loading) {
    return <Message text="Loading..." />;
  }

  return (
    <>
      <h1>Appointments</h1>
      <Message type="error" text={error} />
      {appointments.length === 0 && <Message text="No appointments yet." />}

      {appointments.length > 0 && (
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Date</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Payment</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((item) => (
                <tr key={item._id}>
                  <td>{item.patientId ? item.patientId.name : "-"}</td>
                  <td>
                    {item.date} {item.time}
                  </td>
                  <td>{item.reason}</td>
                  <td>
                    <StatusBadge value={item.status} />
                  </td>
                  <td>{item.paymentStatus}</td>
                  <td>
                    {item.status === "Paid" && (
                      <button disabled={busy} onClick={() => act(item._id, "approve")}>
                        Confirm
                      </button>
                    )}{" "}
                    {item.status === "Approved" && (
                      <button disabled={busy} onClick={() => act(item._id, "complete")}>
                        Complete
                      </button>
                    )}{" "}
                    {item.status !== "Completed" && item.status !== "Cancelled" && (
                      <button className="danger" disabled={busy} onClick={() => act(item._id, "cancel")}>
                        Decline
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
