export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex justify-between items-center bg-gray-100 p-2 rounded mb-2">
      <div
        onClick={() => onToggle(task._id, !task.completed)}
        className={\`cursor-pointer \${task.completed ? "line-through text-gray-500" : ""}\`}
      >
        {task.title}
      </div>
      <button onClick={() => onDelete(task._id)} className="text-red-500">✖</button>
    </div>
  );
}