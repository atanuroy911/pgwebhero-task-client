// SCREEN: /admin
// Admin overview: numbers and a chart from the database
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";
import StatsCards from "../components/StatsCards";
import Message from "../components/Message";

export default function AdminOverview() {
  // null until the server answers
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  // load the numbers when the page opens
  useEffect(() => {
    apiRequest("/admin/stats")
      .then((data) => setStats(data))
      .catch((err) => setError(err.message));
  }, []);

  // loading or error state
  if (!stats) {
    return <Message type={error ? "error" : ""} text={error || "Loading..."} />;
  }

  // the boxes at the top
  const cards = [
    { label: "Users", value: stats.users },
    { label: "Doctor profiles", value: stats.doctors },
    { label: "Appointments", value: stats.total },
    { label: "Revenue", value: "$" + stats.money },
  ];

  return (
    <>
      <h1>Admin overview</h1>
      <StatsCards cards={cards} byStatus={stats.byStatus} />
    </>
  );
}
