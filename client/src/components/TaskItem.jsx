export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <li className={task.is_completed ? 'task completed' : 'task'}>
      <label className="task-check">
        <input
          type="checkbox"
          checked={task.is_completed}
          onChange={() => onToggle(task)}
        />
      </label>

      <div className="task-body">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
      </div>

      <div className="task-actions">
        <button onClick={() => onEdit(task)}>Edit</button>
        <button className="danger" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}