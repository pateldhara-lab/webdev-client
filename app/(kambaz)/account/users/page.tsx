"use client";
import { useEffect, useState } from "react";
import { useAccountContext } from "../AccountContext";
import * as client from "../client";
import PeopleTable, { type Person } from "../../courses/[cid]/people/Table";

type Editable = Person & { username?: string; email?: string };
const INPUT = "mb-2 block w-full max-w-md rounded border border-neutral-300 px-3 py-1.5";

export default function Users() {
  const { currentUser } = useAccountContext();
  const [users, setUsers] = useState<Editable[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [editing, setEditing] = useState<Editable | null>(null);
  const [error, setError] = useState("");

  const load = async (r = role, n = name) => {
    try {
      setError("");
      if (r) setUsers(await client.findUsersByRole(r));
      else if (n) setUsers(await client.findUsersByPartialName(n));
      else setUsers(await client.findAllUsers());
    } catch {
      setError("Unable to load users.");
    }
  };
  useEffect(() => {
    if (currentUser?.role === "ADMIN") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      load();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser]);

  if (currentUser?.role !== "ADMIN") {
    return <p id="wd-users-denied">Only an ADMIN user can open the Users screen.</p>;
  }

  const onCreate = async () => {
    const stamp = Date.now().toString().slice(-6);
    await client.createUser({
      username: `new-user-${stamp}`,
      password: "password123",
      firstName: "New",
      lastName: "User",
      role: "STUDENT",
    });
    await load();
  };
  const onSave = async () => {
    if (!editing) return;
    await client.updateUser({ ...editing, _id: editing._id });
    setEditing(null);
    await load();
  };
  const onDelete = async (user: Person) => {
    await client.deleteUser(user._id);
    if (editing?._id === user._id) setEditing(null);
    await load();
  };

  return (
    <div id="wd-users-screen">
      <h1 className="mb-3 text-2xl font-semibold">Users</h1>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button type="button" id="wd-add-user" onClick={onCreate} className="rounded bg-red-600 px-3 py-1.5 text-white">
          + People
        </button>
        <select
          id="wd-users-role-filter"
          className="rounded border border-neutral-300 px-2 py-1.5"
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            setName("");
            load(e.target.value, "");
          }}
        >
          <option value="">All roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
        <input
          id="wd-users-name-filter"
          className="rounded border border-neutral-300 px-3 py-1.5"
          placeholder="Search people"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setRole("");
            load("", e.target.value);
          }}
        />
      </div>
      {error && <p className="text-red-700">{error}</p>}
      {editing && (
        <div id="wd-user-details" className="mb-4 rounded border border-neutral-300 p-3">
          <h5 className="mb-2 font-semibold">Edit user</h5>
          <input className={INPUT} placeholder="Username" value={editing.username ?? ""} onChange={(e) => setEditing({ ...editing, username: e.target.value })} />
          <input className={INPUT} placeholder="First name" value={editing.firstName ?? ""} onChange={(e) => setEditing({ ...editing, firstName: e.target.value })} />
          <input className={INPUT} placeholder="Last name" value={editing.lastName ?? ""} onChange={(e) => setEditing({ ...editing, lastName: e.target.value })} />
          <input className={INPUT} placeholder="Email" value={editing.email ?? ""} onChange={(e) => setEditing({ ...editing, email: e.target.value })} />
          <select className={INPUT} value={editing.role ?? "USER"} onChange={(e) => setEditing({ ...editing, role: e.target.value })}>
            <option value="USER">User</option>
            <option value="STUDENT">Student</option>
            <option value="TA">TA</option>
            <option value="FACULTY">Faculty</option>
            <option value="ADMIN">Admin</option>
          </select>
          <button type="button" onClick={onSave} className="me-2 rounded bg-blue-600 px-3 py-1.5 text-white">
            Save
          </button>
          <button type="button" onClick={() => setEditing(null)} className="rounded bg-neutral-300 px-3 py-1.5">
            Cancel
          </button>
        </div>
      )}
      <PeopleTable users={users} onSelect={(u) => setEditing(u as Editable)} onDelete={onDelete} />
    </div>
  );
}
