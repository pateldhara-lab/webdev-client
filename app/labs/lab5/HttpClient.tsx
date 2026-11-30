"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function HttpClient() {
  const [welcomeOnClick, setWelcomeOnClick] = useState("");
  const [welcomeOnLoad, setWelcomeOnLoad] = useState("");
  const [error, setError] = useState("");

  const fetchWelcomeOnClick = async () => {
    try {
      setError("");
      setWelcomeOnClick(await client.fetchWelcomeMessage());
    } catch (e) {
      setError((e as Error).message);
    }
  };

  useEffect(() => {
    const fetchWelcomeOnLoad = async () => {
      try {
        setWelcomeOnLoad(await client.fetchWelcomeMessage());
      } catch (e) {
        setError((e as Error).message);
      }
    };
    fetchWelcomeOnLoad();
  }, []);

  return (
    <div id="wd-http-client">
      <h3>HTTP Client</h3>
      <h4>Requesting on Click</h4>
      <button
        id="wd-fetch-welcome"
        type="button"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={fetchWelcomeOnClick}
      >
        Fetch Welcome
      </button>
      <p>
        Response from server: <b id="wd-welcome-on-click">{welcomeOnClick}</b>
      </p>
      <h4>Requesting on Load</h4>
      <p>
        Response from server: <b id="wd-welcome-on-load">{welcomeOnLoad}</b>
      </p>
      {error && <p className="rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}
      <hr />
    </div>
  );
}
