"use client";
import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function WorkingWithRemoteObjects() {
  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10",
    completed: false,
    score: 0,
  });
  const [moduleObj, setModuleObj] = useState({
    id: "M101",
    name: "Introduction to Rocket Propulsion",
    description: "Basics of propulsion and rocket motors",
    course: "RS101",
  });
  const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
  const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;
  const btn = "mr-3 inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white";
  const input = "mb-2 block w-full max-w-md rounded border border-neutral-300 px-2 py-1";
  return (
    <div id="wd-working-with-objects">
      <h3>Working With Objects</h3>

      <h4>Retrieving Objects</h4>
      <a id="wd-retrieve-assignments" className={btn} href={ASSIGNMENT_API_URL}>
        Get Assignment
      </a>
      <hr />

      <h4>Retrieving Properties</h4>
      <a id="wd-retrieve-assignment-title" className={btn} href={`${ASSIGNMENT_API_URL}/title`}>
        Get Title
      </a>
      <hr />

      <h4>Modifying Properties</h4>
      <input
        id="wd-assignment-title"
        className={input}
        value={assignment.title}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
      />
      <a id="wd-update-assignment-title" className={btn} href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}>
        Update Title
      </a>
      <input
        id="wd-assignment-score"
        className={`${input} mt-3`}
        type="number"
        value={assignment.score}
        onChange={(e) => setAssignment({ ...assignment, score: Number(e.target.value) })}
      />
      <a id="wd-update-assignment-score" className={btn} href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}>
        Update Score
      </a>
      <label className="mt-3 block">
        <input
          id="wd-assignment-completed"
          type="checkbox"
          checked={assignment.completed}
          onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })}
        />{" "}
        Completed
      </label>
      <a
        id="wd-update-assignment-completed"
        className={btn}
        href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}
      >
        Update Completed
      </a>
      <hr />

      <h4>Module (On Your Own)</h4>
      <a id="wd-retrieve-module" className={btn} href={MODULE_API_URL}>
        Get Module
      </a>
      <a id="wd-retrieve-module-name" className={btn} href={`${MODULE_API_URL}/name`}>
        Get Module Name
      </a>
      <input
        id="wd-module-name"
        className={`${input} mt-3`}
        value={moduleObj.name}
        onChange={(e) => setModuleObj({ ...moduleObj, name: e.target.value })}
      />
      <a id="wd-update-module-name" className={btn} href={`${MODULE_API_URL}/name/${moduleObj.name}`}>
        Update Module Name
      </a>
      <input
        id="wd-module-description"
        className={`${input} mt-3`}
        value={moduleObj.description}
        onChange={(e) => setModuleObj({ ...moduleObj, description: e.target.value })}
      />
      <a
        id="wd-update-module-description"
        className={btn}
        href={`${MODULE_API_URL}/description/${moduleObj.description}`}
      >
        Update Module Description
      </a>
      <hr />
    </div>
  );
}
