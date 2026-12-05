"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import * as client from "../../../client";
import PeopleTable, { type Person } from "../Table";

export default function PeopleTablePage() {
  const { cid } = useParams<{ cid: string }>();
  const [users, setUsers] = useState<Person[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        setUsers(await client.findUsersForCourse(String(cid)));
      } catch {
        setUsers([]);
      }
    };
    load();
  }, [cid]);

  return <PeopleTable users={users} />;
}
