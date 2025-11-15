import { useEffect, useState } from "react";
import { API } from "../api/api";
import TaskItem from "./TaskItem";
import TaskForm from "./TaskForm";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => { fetchTasks(); }, []);

  const addTask = (task) => setTasks([...tasks, task]);
  const toggleTask = async (id, completed) => {
    const res = await API.put(\`/tasks/\${id}\`, { completed });
    setTasks(tasks.map(t => (t._id === id ? res.data : t)));
  };
  const deleteTask = async (id) => {
    await API.delete(\`/tasks/\${id}\`);
    setTasks(tasks.filter(t => t._id !== id));
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-center">Task Tracker</h1>
      <TaskForm onAdd={addTask} />
      <div>
        {tasks.map(t => (
          <TaskItem key={t._id} task={t} onToggle={toggleTask} onDelete={deleteTask} />
        ))}
      </div>
    </div>
  );
}