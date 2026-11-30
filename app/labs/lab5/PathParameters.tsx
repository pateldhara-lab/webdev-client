"use client";
import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function PathParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  const link = "mr-3 inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white";
  const input = "mr-2 w-24 rounded border border-neutral-300 px-2 py-1";
  return (
    <div id="wd-path-parameters">
      <h4>Path Parameters</h4>
      <input className={input} type="number" value={a} onChange={(e) => setA(e.target.value)} />
      <input className={input} type="number" value={b} onChange={(e) => setB(e.target.value)} />
      <div className="mt-2">
        <a id="wd-path-parameter-add" className={link} href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}>
          Add {a} + {b}
        </a>
        <a id="wd-path-parameter-subtract" className={link} href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}>
          Subtract {a} - {b}
        </a>
        <a id="wd-path-parameter-multiply" className={link} href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}>
          Multiply {a} × {b}
        </a>
        <a id="wd-path-parameter-divide" className={link} href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}>
          Divide {a} ÷ {b}
        </a>
      </div>
      <hr />
    </div>
  );
}
