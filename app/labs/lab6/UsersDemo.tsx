"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function UsersDemo() {
  const [users, setUsers] = useState<Awaited<ReturnType<typeof client.fetchUsers>>>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const load = async (r = role, n = name) => {
    try {
      setError("");
      setUsers(await client.fetchUsers(r, n));
    } catch {
      setError("Unable to reach the server.");
    }
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div id="wd-lab6-users">
      <h2>Users stored in MongoDB</h2>
      <p>
        <a id="wd-lab6-users-link" href={`${client.HTTP_SERVER}/api/users`} target="_blank" rel="noreferrer">
          /api/users
        </a>{" "}
        supports <code>?role=</code> and <code>?name=</code> filters.
      </p>
      <div className="mb-2 flex flex-wrap gap-2">
        <select
          id="wd-lab6-user-role"
          className="rounded border border-neutral-300 px-2 py-1.5"
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            setName("");
            load(e.target.value, "");
          }}
        >
          <option value="">All roles</option>
          <option value="STUDENT">Student</option>
          <option value="FACULTY">Faculty</option>
          <option value="TA">TA</option>
          <option value="ADMIN">Admin</option>
          <option value="USER">User</option>
        </select>
        <input
          id="wd-lab6-user-name"
          className="rounded border border-neutral-300 px-3 py-1.5"
          placeholder="Search name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setRole("");
            load("", e.target.value);
          }}
        />
      </div>
      {error && <p className="text-red-700">{error}</p>}
      <ul id="wd-lab6-user-list">
        {users.map((user) => (
          <li key={user._id}>
            {user.firstName} {user.lastName} ({user.username}) — {user.role}
          </li>
        ))}
      </ul>
    </div>
  );
}
