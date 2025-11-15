import { useState } from "react";
import { API } from "../api/api";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await API.post("/tasks", { title });
    onAdd(res.data);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-2 flex gap-2">
      <input
        className="border p-2 flex-1"
        placeholder="Add new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">Add</button>
    </form>
  );
}