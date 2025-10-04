import { useState } from "react";

function TaskList() {
  const [tasks, setTasks] = useState([
    "Meet friends",
    "Change your picture",
    "Buy theatre ticket",
    "Go to gym",
    "Add your portfolio",
    "Send project files",
    "Pay bills",
    "Watch Westworld",
  ]);

  const [showInput, setShowInput] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleFabClick = () => {
    setShowInput(true);
    setEditIndex(null);
  };

  const handleAddTask = () => {
    if (newTask.trim() === "") return;

    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex] = newTask;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      setTasks([...tasks, newTask]);
    }

    setNewTask("");
    setShowInput(false);
  };

  const handleDelete = (i) => {
    setTasks(tasks.filter((_, index) => index !== i));
  };

  const handleEdit = (i) => {
    setNewTask(tasks[i]);
    setEditIndex(i);
    setShowInput(true);
  };

  return (
    <div className="screen">
      <h2>Personal Tasks</h2>
      <ul className="task-list">
        {tasks.map((t, i) => (
          <li key={i} className="task-item">
            <label className="task-label">
              <input type="checkbox" />
              <span>{t}</span>
            </label>
            <div className="task-actions">
              <button onClick={() => handleEdit(i)} className="btn-edit">
                ✏️ Edit
              </button>
              <button onClick={() => handleDelete(i)} className="btn-delete">
                🗑 Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {showInput && (
        <div className="input-container">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter task"
          />
          <button onClick={handleAddTask} className="btn-primary">
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </div>
      )}

      <button className="fab" onClick={handleFabClick}>
        ＋
      </button>
    </div>
  );
}

export default TaskList;
