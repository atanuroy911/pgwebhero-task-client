// The top bar shown on every page
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getUser, logout } from "../lib/auth";

export default function Navbar() {
  // the logged in user (null = not logged in)
  const [user, setUser] = useState(null);
  // current page address
  const pathname = usePathname();
  const router = useRouter();

  // read the saved user again every time the page changes
  useEffect(() => {
    setUser(getUser());
  }, [pathname]);

  // runs when the Logout button is clicked
  function handleLogout() {
    logout();
    setUser(null);
    router.push("/login");
  }

  return (
    <header className="navbar">
      <div className="navbar-inside">
        <Link href="/" className="brand">
          <span className="brand-icon">+</span>
          DocBook
        </Link>
        <nav>
          <Link href="/">Doctors</Link>
          {/* logged in users see their dashboard and logout */}
          {user ? (
            <>
              <Link href={"/" + user.role}>Dashboard</Link>
              <button className="secondary" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
