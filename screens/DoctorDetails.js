// SCREEN: /doctors/:id
// Doctor details page with the booking form
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { apiRequest } from "../lib/api";
import { getUser } from "../lib/auth";
import Message from "../components/Message";
import { doctorPhoto } from "../lib/photo";

export default function DoctorDetails() {
  // the id from the address /doctors/<id>
  const id = useParams().id;
  const router = useRouter();

  const [doctor, setDoctor] = useState(null);
  const [user, setUser] = useState(null);
  // form fields
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  // times already booked on the chosen date
  const [booked, setBooked] = useState([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // today as year-month-day, used to block old dates in the calendar
  const today = new Date().toLocaleDateString("en-CA");

  // load the doctor when the page opens
  useEffect(() => {
    setUser(getUser());
    apiRequest("/doctors/" + id)
      .then((data) => setDoctor(data.doctor))
      .catch((err) => setError(err.message));
  }, [id]);

  // load the taken times when the date changes
  useEffect(() => {
    setTime("");
    setBooked([]);
    if (!date) {
      return;
    }
    apiRequest("/doctors/" + id + "/booked?date=" + date)
      .then((data) => setBooked(data.times))
      .catch((err) => setError(err.message));
  }, [id, date]);

  // runs when the booking form is sent
  async function handleBook(event) {
    event.preventDefault();
    setError("");

    // client side validation (the server checks again)
    if (!date || !time) {
      setError("Please choose a date and a time");
      return;
    }
    if (reason.trim().length < 3) {
      setError("Please write a reason (at least 3 characters)");
      return;
    }

    setSaving(true);
    try {
      await apiRequest("/appointments", "POST", { doctorId: id, date: date, time: time, reason: reason });
      // next step is payment, on the appointments page
      router.push("/patient/appointments");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  // still loading, or the doctor was not found
  if (!doctor) {
    return <Message type={error ? "error" : ""} text={error || "Loading..."} />;
  }

  return (
    <>
      <div className="card">
        <img src={doctorPhoto(doctor._id)} alt="" className="photo" />
        <h1>{doctor.name}</h1>
        <p>
          {doctor.specialty} · {doctor.experience} years · Fee ${doctor.fee}
        </p>
        <p className="muted">{doctor.about}</p>
      </div>

      <div className="card narrow">
        <h2>Book an appointment</h2>

        {/* not logged in: go to login and come back here */}
        {!user && <Link href={"/login?redirect=/doctors/" + id}>Log in to book</Link>}
        {user && user.role !== "patient" && <p>Only patient accounts can book.</p>}

        {user && user.role === "patient" && (
          <form onSubmit={handleBook}>
            <label>
              Date
              <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} required />
            </label>
            <label>
              Time
              <select value={time} onChange={(e) => setTime(e.target.value)} required>
                <option value="">Choose a time</option>
                {doctor.slots.map((slot) => (
                  // taken times cannot be selected
                  <option key={slot} value={slot} disabled={booked.includes(slot)}>
                    {slot} {booked.includes(slot) ? "(booked)" : ""}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Reason
              <textarea value={reason} maxLength={300} onChange={(e) => setReason(e.target.value)} required />
            </label>
            <Message type="error" text={error} />
            <button disabled={saving}>{saving ? "Booking..." : "Book appointment"}</button>
          </form>
        )}
      </div>
    </>
  );
}
