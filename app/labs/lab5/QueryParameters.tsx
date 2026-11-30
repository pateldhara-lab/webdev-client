"use client";
import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function QueryParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  const link = "mr-3 inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white";
  const input = "mr-2 w-24 rounded border border-neutral-300 px-2 py-1";
  const base = `${HTTP_SERVER}/lab5/calculator`;
  return (
    <div id="wd-query-parameters">
      <h4>Query Parameters</h4>
      <input className={input} type="number" value={a} onChange={(e) => setA(e.target.value)} />
      <input className={input} type="number" value={b} onChange={(e) => setB(e.target.value)} />
      <div className="mt-2">
        <a id="wd-query-parameter-add" className={link} href={`${base}?operation=add&a=${a}&b=${b}`}>
          Add {a} + {b}
        </a>
        <a id="wd-query-parameter-subtract" className={link} href={`${base}?operation=subtract&a=${a}&b=${b}`}>
          Subtract {a} - {b}
        </a>
        <a id="wd-query-parameter-multiply" className={link} href={`${base}?operation=multiply&a=${a}&b=${b}`}>
          Multiply {a} × {b}
        </a>
        <a id="wd-query-parameter-divide" className={link} href={`${base}?operation=divide&a=${a}&b=${b}`}>
          Divide {a} ÷ {b}
        </a>
      </div>
      <hr />
    </div>
  );
}
