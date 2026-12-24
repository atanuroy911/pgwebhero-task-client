// Everything under /patient is private and only for patients
"use client";

import PrivateDashboard from "../../components/PrivateDashboard";

// the patient menu
const menu = [
  { href: "/patient", label: "Overview" },
  { href: "/patient/appointments", label: "My appointments" },
  { href: "/", label: "Find a doctor" },
];

export default function PatientLayout({ children }) {
  return (
    <PrivateDashboard role="patient" menu={menu}>
      {children}
    </PrivateDashboard>
  );
}
