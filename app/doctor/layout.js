// Everything under /doctor is private and only for doctors
"use client";

import PrivateDashboard from "../../components/PrivateDashboard";

// the doctor menu
const menu = [
  { href: "/doctor", label: "Overview" },
  { href: "/doctor/appointments", label: "Appointments" },
  { href: "/doctor/profile", label: "My profile" },
];

export default function DoctorLayout({ children }) {
  return (
    <PrivateDashboard role="doctor" menu={menu}>
      {children}
    </PrivateDashboard>
  );
}
