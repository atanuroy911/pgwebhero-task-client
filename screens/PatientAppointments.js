// SCREEN: /patient/appointments
// Patient booking history: pay, edit, cancel and delete
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "../lib/api";
import Message from "../components/Message";
import StatusBadge from "../components/StatusBadge";

export default function PatientAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  // true while a request is running, so buttons cannot be clicked twice
  const [busy, setBusy] = useState(false);
  // the appointment being edited (null = none)
  const [editing, setEditing] = useState(null);

  // get the list from the server
  async function load() {
    try {
      const data = await apiRequest("/appointments/mine");
      setAppointments(data.appointments);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  // load once when the page opens
  useEffect(() => {
    load();
  }, []);

  // send a change to the server, then reload the list
  async function send(path, method, body, doneText) {
    setError("");
    setSuccess("");
    setBusy(true);
    try {
      const data = await apiRequest(path, method, body);
      setSuccess(data.message || doneText);
      setEditing(null);
    } catch (err) {
      setError(err.message);
    }
    await load();
    setBusy(false);
  }

  // ask the server for the payment page and go there
  async function pay(id) {
    setError("");
    setBusy(true);
    try {
      const data = await apiRequest("/payments/checkout", "POST", { appointmentId: id });
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      setSuccess(data.message);
      await load();
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  function handleCancel(id) {
    // confirm() shows an OK / Cancel box
    if (window.confirm("Cancel this appointment? A paid fee will be refunded.")) {
      send("/appointments/" + id + "/cancel", "PATCH", null, "Appointment cancelled");
    }
  }

  function handleDelete(id) {
    if (window.confirm("Delete this appointment?")) {
      send("/appointments/" + id, "DELETE", null, "Deleted");
    }
  }

  // save the edit form
  function handleSave(event) {
    event.preventDefault();
    if (editing.reason.trim().length < 3) {
      setError("Please write a reason (at least 3 characters)");
      return;
    }
    send(
      "/appointments/" + editing.id,
      "PUT",
      { date: editing.date, time: editing.time, reason: editing.reason },
      "Appointment updated"
    );
  }

  // copy the edit form and change one field (React needs a new object)
  function changeEdit(field, value) {
    const copy = Object.assign({}, editing);
    copy[field] = value;
    setEditing(copy);
  }

  if (loading) {
    return <Message text="Loading..." />;
  }

  return (
    <>
      <h1>My appointments</h1>
      <Message type="error" text={error} />
      <Message type="success" text={success} />

      {/* empty state */}
      {appointments.length === 0 && (
        <p className="message">
          No appointments yet. <Link href="/">Find a doctor</Link>
        </p>
      )}

      {/* edit form, shown only while editing */}
      {editing && (
        <div className="card narrow">
          <h3>Edit appointment</h3>
          <form onSubmit={handleSave}>
            <label>
              Date
              <input type="date" value={editing.date} onChange={(e) => changeEdit("date", e.target.value)} required />
            </label>
            <label>
              Time
              <select value={editing.time} onChange={(e) => changeEdit("time", e.target.value)}>
                {editing.slots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Reason
              <textarea value={editing.reason} maxLength={300} onChange={(e) => changeEdit("reason", e.target.value)} />
            </label>
            <div className="buttons">
              <button disabled={busy}>Save</button>
              <button type="button" className="secondary" onClick={() => setEditing(null)}>
                Close
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card-grid">
        {appointments.map((item) => (
          <div className="card" key={item._id}>
            <h3>{item.doctorId ? item.doctorId.name : "Doctor removed"}</h3>
            <p>
              {item.date} at {item.time}
            </p>
            <p className="muted">{item.reason}</p>
            <p>
              <StatusBadge value={item.status} />
            </p>
            <p className="muted">
              ${item.amount} · Payment: {item.paymentStatus}
            </p>

            {/* the buttons depend on the status */}
            <div className="buttons">
              {item.status === "Pending" && (
                <>
                  <button disabled={busy} onClick={() => pay(item._id)}>
                    Pay now
                  </button>
                  <button
                    className="secondary"
                    disabled={busy || !item.doctorId}
                    onClick={() =>
                      setEditing({
                        id: item._id,
                        date: item.date,
                        time: item.time,
                        reason: item.reason,
                        slots: item.doctorId.slots,
                      })
                    }
                  >
                    Edit
                  </button>
                </>
              )}
              {item.status !== "Completed" && item.status !== "Cancelled" && (
                <button className="danger" disabled={busy} onClick={() => handleCancel(item._id)}>
                  Cancel
                </button>
              )}
              {item.status === "Cancelled" && item.paymentStatus === "Unpaid" && (
                <button className="danger" disabled={busy} onClick={() => handleDelete(item._id)}>
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
