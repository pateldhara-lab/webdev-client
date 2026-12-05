"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function Connection() {
  const [status, setStatus] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      setStatus(await client.fetchStatus());
    } catch {
      setStatus(null);
      setError("Unable to reach the server.");
    }
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  return (
    <div id="wd-lab6-connection">
      <h2>Connecting to MongoDB</h2>
      <p>
        The server connects to MongoDB with Mongoose using the
        DATABASE_CONNECTION_STRING environment variable.{" "}
        <a id="wd-lab6-status-link" href={`${client.LAB6_API}/status`} target="_blank" rel="noreferrer">
          /lab6/status
        </a>
      </p>
      <button type="button" id="wd-lab6-refresh-status" onClick={load} className="mb-2 rounded bg-blue-600 px-3 py-1.5 text-white">
        Check connection
      </button>
      {error && <p className="text-red-700">{error}</p>}
      {status && (
        <>
          <p id="wd-lab6-connection-state">
            Mongoose is <b>{status.mongo ? "connected" : "not connected"}</b>
            {status.database ? <> to database <b>{String(status.database)}</b></> : null}.
          </p>
          <pre id="wd-lab6-status-json" className="overflow-x-auto rounded bg-neutral-100 p-3 text-sm">
            {JSON.stringify(status, null, 2)}
          </pre>
        </>
      )}
    </div>
  );
}
