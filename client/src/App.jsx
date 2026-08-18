import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import SearchBar from './components/SearchBar';
import StatusFilter from './components/StatusFilter';
import { createTask, deleteTask, fetchTasks, updateTask } from './api';

const STATUS_OPTIONS = ['all', 'incomplete', 'completed'];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState('');

  const loadTasks = async () => {
    try {
      const data = await fetchTasks({ search, status });
      setTasks(data);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    const timer = setTimeout(loadTasks, 300);
    return () => clearTimeout(timer);
  }, [search, status]);

  const handleCreate = async (taskData) => {
    try {
      await createTask(taskData);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdate = async (id, updates) => {
    try {
      await updateTask(id, updates);
      setEditingTask(null);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggle = (task) =>
    handleUpdate(task.id, { is_completed: !task.is_completed });

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await deleteTask(id);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <div className="controls">
        <SearchBar search={search} onChange={setSearch} />
        <StatusFilter value={status} onChange={setStatus} options={STATUS_OPTIONS} />
      </div>

      <TaskForm
        editingTask={editingTask}
        onSubmit={editingTask
          ? (data) => handleUpdate(editingTask.id, data)
          : handleCreate}
        onCancel={() => setEditingTask(null)}
      />

      {error && <p className="error">{error}</p>}

      <TaskList
        tasks={tasks}
        onToggle={handleToggle}
        onEdit={setEditingTask}
        onDelete={handleDelete}
      />
    </div>
  );
}