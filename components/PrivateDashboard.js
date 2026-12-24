// Protects a private area and shows the menu of that role
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { apiRequest } from "../lib/api";
import Message from "./Message";

// role: who may enter, menu: list of links, children: the page itself
export default function PrivateDashboard({ role, menu, children }) {
  // becomes true after the server confirms who we are
  const [allowed, setAllowed] = useState(false);
  const [error, setError] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // the login page, remembering where the user wanted to go
    const loginPage = "/login?redirect=" + encodeURIComponent(pathname + window.location.search);

    async function check() {
      // no token = not logged in
      if (!localStorage.getItem("token")) {
        router.replace(loginPage);
        return;
      }
      try {
        // ask the server, so a changed role or a block is noticed
        const data = await apiRequest("/auth/me");
        localStorage.setItem("user", JSON.stringify(data.user));

        // wrong role: send to the user's own dashboard
        if (data.user.role !== role) {
          router.replace("/" + data.user.role);
          return;
        }
        setAllowed(true);
      } catch (err) {
        if (err.status === 401) {
          router.replace(loginPage);
        } else {
          setError(err.message);
        }
      }
    }

    check();
  }, [pathname, role, router]);

  if (error) {
    return <Message type="error" text={error} />;
  }
  // show a loading text until the check is finished
  if (!allowed) {
    return <Message text="Loading..." />;
  }

  return (
    <div className="dashboard">
      <aside className="menu">
        {/* one link for every menu item; "key" helps React track list items */}
        {menu.map((item) => (
          <Link key={item.href} href={item.href} className={pathname === item.href ? "active" : ""}>
            {item.label}
          </Link>
        ))}
      </aside>
      <section>{children}</section>
    </div>
  );
}
