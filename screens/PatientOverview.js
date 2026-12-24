// SCREEN: /patient
// My overview: numbers and a chart from the database
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";
import StatsCards from "../components/StatsCards";
import Message from "../components/Message";

export default function PatientOverview() {
  // null until the server answers
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  // load the numbers when the page opens
  useEffect(() => {
    apiRequest("/appointments/stats")
      .then((data) => setStats(data))
      .catch((err) => setError(err.message));
  }, []);

  // loading or error state
  if (!stats) {
    return <Message type={error ? "error" : ""} text={error || "Loading..."} />;
  }

  // the boxes at the top
  const cards = [
    { label: "My appointments", value: stats.total },
    { label: "Approved", value: stats.byStatus.Approved },
    { label: "Total paid", value: "$" + stats.money },
  ];

  return (
    <>
      <h1>My overview</h1>
      <StatsCards cards={cards} byStatus={stats.byStatus} />
    </>
  );
}
