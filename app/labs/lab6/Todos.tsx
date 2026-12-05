"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function Todos() {
  const [todos, setTodos] = useState<client.Todo[]>([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("");
  const [error, setError] = useState("");

  const load = async (completed = filter) => {
    try {
      setError("");
      setTodos(await client.fetchTodos(completed));
    } catch {
      setError("Unable to reach the server.");
    }
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onAdd = async () => {
    if (!title.trim()) return;
    await client.createTodo({ title: title.trim(), completed: false });
    setTitle("");
    await load();
  };
  const onToggle = async (todo: client.Todo) => {
    await client.updateTodo({ ...todo, completed: !todo.completed });
    await load();
  };
  const onDelete = async (todo: client.Todo) => {
    await client.deleteTodo(todo._id);
    await load();
  };

  return (
    <div id="wd-lab6-todos">
      <h2>Todos stored in MongoDB</h2>
      <p>
        <a id="wd-lab6-todos-link" href={`${client.LAB6_API}/todos`} target="_blank" rel="noreferrer">
          /lab6/todos
        </a>
      </p>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <input
          id="wd-lab6-todo-title"
          className="rounded border border-neutral-300 px-3 py-1.5"
          placeholder="New todo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="button" id="wd-lab6-add-todo" onClick={onAdd} className="rounded bg-blue-600 px-3 py-1.5 text-white">
          Add
        </button>
        <select
          id="wd-lab6-todo-filter"
          className="rounded border border-neutral-300 px-2 py-1.5"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            load(e.target.value);
          }}
        >
          <option value="">All</option>
          <option value="true">Completed</option>
          <option value="false">Not completed</option>
        </select>
      </div>
      {error && <p className="text-red-700">{error}</p>}
      <ul id="wd-lab6-todo-list" className="m-0 list-none p-0">
        {todos.map((todo) => (
          <li key={todo._id} className="wd-lab6-todo mb-1 flex items-center gap-2">
            <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo)} />
            <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>
            <button type="button" onClick={() => onDelete(todo)} className="rounded bg-red-600 px-2 py-0.5 text-sm text-white">
              Delete
            </button>
          </li>
        ))}
        {todos.length === 0 && !error && <li>No todos yet.</li>}
      </ul>
    </div>
  );
}
