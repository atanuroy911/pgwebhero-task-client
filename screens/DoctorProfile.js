// SCREEN: /doctor/profile
// The doctor creates, edits and deletes their public profile
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";
import Message from "../components/Message";

// an empty form
const emptyForm = { name: "", specialty: "", fee: "", experience: "", about: "", slots: "09:00, 10:00, 11:00" };

export default function DoctorProfile() {
  const [form, setForm] = useState(emptyForm);
  // true if the profile is already saved in the database
  const [exists, setExists] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // turn a database profile into form text
  function fillForm(doctor) {
    setForm({
      name: doctor.name,
      specialty: doctor.specialty,
      fee: doctor.fee,
      experience: doctor.experience,
      about: doctor.about,
      slots: doctor.slots.join(", "), // list to "09:00, 10:00"
    });
    setExists(true);
  }

  // load my profile when the page opens
  useEffect(() => {
    apiRequest("/doctors/mine")
      .then((data) => {
        if (data.doctor) {
          fillForm(data.doctor);
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // change one field of the form (the field name comes from the input's "name")
  function handleChange(event) {
    const copy = Object.assign({}, form);
    copy[event.target.name] = event.target.value;
    setForm(copy);
  }

  // create or update
  async function handleSave(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    // "09:00, 10:00" to ["09:00", "10:00"]
    const slots = [];
    for (const part of form.slots.split(",")) {
      const time = part.trim();
      if (time) {
        // client side validation of the time format
        if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
          setError("Time slots must look like 09:00, 14:30");
          return;
        }
        slots.push(time);
      }
    }
    if (slots.length === 0) {
      setError("Add at least one time slot");
      return;
    }

    const body = Object.assign({}, form);
    body.slots = slots;

    try {
      // PUT updates an old profile, POST makes a new one
      const data = await apiRequest("/doctors/mine", exists ? "PUT" : "POST", body);
      fillForm(data.doctor);
      setSuccess("Profile saved");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete your profile?")) {
      return;
    }
    setError("");
    setSuccess("");
    try {
      await apiRequest("/doctors/mine", "DELETE");
      setForm(emptyForm);
      setExists(false);
      setSuccess("Profile deleted");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <Message text="Loading..." />;
  }

  return (
    <div className="card narrow">
      <h1>My profile</h1>
      {!exists && <Message text="Create your profile so patients can book you." />}
      <form onSubmit={handleSave}>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} minLength={2} maxLength={60} required />
        </label>
        <label>
          Specialty
          <input name="specialty" value={form.specialty} onChange={handleChange} minLength={2} maxLength={40} required />
        </label>
        <label>
          Fee (USD)
          <input name="fee" type="number" min="1" max="10000" value={form.fee} onChange={handleChange} required />
        </label>
        <label>
          Experience (years)
          <input name="experience" type="number" min="0" max="60" value={form.experience} onChange={handleChange} required />
        </label>
        <label>
          About
          <textarea name="about" maxLength={500} value={form.about} onChange={handleChange} />
        </label>
        <label>
          Time slots (separate with commas)
          <input name="slots" value={form.slots} onChange={handleChange} required />
        </label>
        <Message type="error" text={error} />
        <Message type="success" text={success} />
        <button>{exists ? "Update profile" : "Create profile"}</button>
        {exists && (
          <button type="button" className="danger" onClick={handleDelete}>
            Delete profile
          </button>
        )}
      </form>
    </div>
  );
}
