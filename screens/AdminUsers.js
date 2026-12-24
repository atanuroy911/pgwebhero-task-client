// SCREEN: /admin/users
// The admin views users, changes roles and blocks users
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";
import { getUser } from "../lib/auth";
import Message from "../components/Message";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // my own id, so I cannot change myself
  const [myId, setMyId] = useState("");

  // get one page of users
  async function load() {
    try {
      const data = await apiRequest("/admin/users?page=" + page);
      setUsers(data.users);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  // load again when the page number changes
  useEffect(() => {
    setMyId(getUser().id);
    load();
  }, [page]);

  // send a change, then reload
  async function change(path, body) {
    setError("");
    try {
      await apiRequest(path, "PATCH", body);
    } catch (err) {
      setError(err.message);
    }
    await load();
  }

  if (loading) {
    return <Message text="Loading..." />;
  }

  return (
    <>
      <h1>Users</h1>
      <Message type="error" text={error} />
      {users.length === 0 && <Message text="No users found." />}

      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Access</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <select
                    value={user.role}
                    disabled={user._id === myId}
                    onChange={(e) => change("/admin/users/" + user._id + "/role", { role: e.target.value })}
                  >
                    <option value="patient">patient</option>
                    <option value="doctor">doctor</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
                <td>
                  <button
                    className={user.isBlocked ? "secondary" : "danger"}
                    disabled={user._id === myId}
                    onClick={() => change("/admin/users/" + user._id + "/block", { isBlocked: !user.isBlocked })}
                  >
                    {user.isBlocked ? "Unblock" : "Block"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
    </>
  );
}
