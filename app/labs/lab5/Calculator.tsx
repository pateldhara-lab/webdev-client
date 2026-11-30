"use client";
import { useState } from "react";

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("10");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const symbols: Record<string, string> = { add: "+", subtract: "-", multiply: "×", divide: "÷" };

  const calculate = async (op = operation) => {
    setError("");
    const response = await fetch(
      `/api/lab5/calculator?a=${encodeURIComponent(a)}&b=${encodeURIComponent(b)}&operation=${op}`
    );
    const data = await response.json();
    if (!response.ok) {
      setResult("");
      setError(data.error ?? "Request failed");
      return;
    }
    setResult(`${data.a} ${symbols[op]} ${data.b} = ${data.result}`);
  };

  const input = "mr-2 w-24 rounded border border-neutral-300 px-2 py-1";
  return (
    <div id="wd-calculator-next-web-api">
      <h3>Calculator (Next.js Web API)</h3>
      <label>
        A: <input id="wd-calc-a" className={input} type="number" value={a} onChange={(e) => setA(e.target.value)} />
      </label>
      <label>
        B: <input id="wd-calc-b" className={input} type="number" value={b} onChange={(e) => setB(e.target.value)} />
      </label>
      <label>
        Operation:{" "}
        <select
          id="wd-calc-operation"
          className="mr-2 rounded border border-neutral-300 px-2 py-1"
          value={operation}
          onChange={(e) => {
            setOperation(e.target.value);
            calculate(e.target.value);
          }}
        >
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
      </label>
      <button
        id="wd-calc-button"
        type="button"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={() => calculate()}
      >
        Calculate
      </button>
      <div className="mt-2">
        <input
          id="wd-calc-result"
          readOnly
          className="w-64 rounded border border-neutral-300 px-2 py-1"
          value={result}
        />
      </div>
      {error && <p className="mt-2 rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>}
      <hr />
    </div>
  );
}
