// SCREEN: /
// Home page: list of doctors with search, filter, sort and pagination
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "../lib/api";
import Message from "../components/Message";
import { doctorPhoto } from "../lib/photo";

export default function DoctorList() {
  // the list from the server
  const [doctors, setDoctors] = useState([]);
  const [specialties, setSpecialties] = useState([]);
  // what the user typed or chose
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [sort, setSort] = useState("");
  // pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  // loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // load the specialty names once
  useEffect(() => {
    apiRequest("/doctors/specialties")
      .then((data) => setSpecialties(data.specialties))
      // the list still works without the filter
      .catch(() => setSpecialties([]));
  }, []);

  // load doctors again whenever a search setting changes
  useEffect(() => {
    // becomes true when a newer request replaces this one
    let old = false;

    async function load() {
      setLoading(true);
      setError("");
      // builds "search=...&specialty=..." safely
      const params = new URLSearchParams({ search: search, specialty: specialty, sort: sort, page: page });
      try {
        const data = await apiRequest("/doctors?" + params.toString());
        if (!old) {
          setDoctors(data.doctors);
          setTotalPages(data.totalPages);
        }
      } catch (err) {
        if (!old) {
          setError(err.message);
        }
      }
      if (!old) {
        setLoading(false);
      }
    }

    load();
    // React runs this before the next load
    return () => {
      old = true;
    };
  }, [search, specialty, sort, page]);

  // runs when the search form is sent
  function handleSearch(event) {
    event.preventDefault(); // do not reload the page
    setSearch(text);
    setPage(1); // a new search starts from page 1
  }

  return (
    <>
      {/* page heading */}
      <div className="hero">
        <div className="fade-up">
          <h1>Find a doctor</h1>
          <p>Choose a doctor, pick a time and pay online.</p>
          <a href="#doctors" className="hero-button">
            Book now
          </a>
        </div>
        {/* the picture floats up and down */}
        <img src="/hero.svg" alt="" className="float w-full max-w-sm" />
      </div>

      <div className="filters" id="doctors">
        <form onSubmit={handleSearch} className="search-form">
          <input placeholder="Search by name" value={text} onChange={(e) => setText(e.target.value)} />
          <button type="submit">Search</button>
        </form>

        <select
          value={specialty}
          onChange={(e) => {
            setSpecialty(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All specialties</option>
          {specialties.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
        >
          <option value="">Newest first</option>
          <option value="fee_low">Fee: low to high</option>
          <option value="fee_high">Fee: high to low</option>
          <option value="experience">Most experienced</option>
        </select>
      </div>

      <Message type="error" text={error} />
      {loading && <Message text="Loading doctors..." />}
      {/* empty state */}
      {!loading && !error && doctors.length === 0 && <Message text="No doctors found." />}

      {!loading && !error && (
        <div className="card-grid">
          {doctors.map((doctor, index) => (
            // each card starts a little later than the one before
            <div className="card fade-up" key={doctor._id} style={{ animationDelay: index * 0.08 + "s" }}>
              <img src={doctorPhoto(doctor._id)} alt="" className="photo" />
              <h3>{doctor.name}</h3>
              <p className="text-sm font-medium text-indigo-600">{doctor.specialty}</p>
              <p className="muted">{doctor.experience} years experience</p>
              <p className="mt-2 text-lg font-bold">${doctor.fee}</p>
              <Link className="button-link" href={"/doctors/" + doctor._id}>
                View and book
              </Link>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="buttons">
          <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
            Previous
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
            Next
          </button>
        </div>
      )}
    </>
  );
}
