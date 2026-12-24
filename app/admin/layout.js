// Everything under /admin is private and only for the admin
"use client";

import PrivateDashboard from "../../components/PrivateDashboard";

// the admin menu
const menu = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/payments", label: "Payments" },
];

export default function AdminLayout({ children }) {
  return (
    <PrivateDashboard role="admin" menu={menu}>
      {children}
    </PrivateDashboard>
  );
}
