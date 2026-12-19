import { useState } from "react";
import AddTaskForm from "./components/AddTaskForm";
import AddColumnForm from "./components/AddColumnForm";
import Column from "./components/Column";
import useLocalStorage from "./useLocalStorage";
import { DEFAULT_COLUMNS, theme } from "./theme";

// Starting tasks. "status" is the id of the column a task is in.
const INITIAL_TASKS = [
  { id: 1, text: "Market research", status: "todo" },
  { id: 2, text: "Write projects", status: "todo" },
  { id: 3, text: "Design UI mockups", status: "inprogress" },
  { id: 4, text: "Set up repository", status: "done" },
];

// App is the "boss" component: it owns the data and the logic.
// The smaller components only receive what they need as props.
export default function App() {
  // ---------- STATE ----------
  // useLocalStorage works like useState, but also saves to the browser.
  // Tasks and columns are saved separately, so both survive a refresh.
  const [tasks, setTasks] = useLocalStorage("kanban-tasks", INITIAL_TASKS);
  const [columns, setColumns] = useLocalStorage("kanban-columns", DEFAULT_COLUMNS);

  // These two are temporary, so a normal useState is enough.
  const [draggedId, setDraggedId] = useState(null); // card being dragged
  const [hoverColumn, setHoverColumn] = useState(null); // column being hovered

  // ---------- TASKS: ADD / DELETE ----------
  function handleAddTask(text, status) {
    const newTask = { id: Date.now(), text, status };
    setTasks([...tasks, newTask]); // new array = old tasks + new one
  }

  function handleDeleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id)); // keep everything except this id
  }

  // ---------- COLUMNS: ADD / DELETE ----------
  function handleAddColumn(title, color) {
    const newColumn = { id: "col-" + Date.now(), title, color };
    setColumns([...columns, newColumn]);
  }

  function handleDeleteColumn(columnId) {
    const count = tasks.filter((task) => task.status === columnId).length;

    // If the column has tasks, ask first, because they will be deleted too.
    if (count > 0 && !window.confirm(`Delete this column and its ${count} task(s)?`)) {
      return;
    }

    setColumns(columns.filter((column) => column.id !== columnId));
    setTasks(tasks.filter((task) => task.status !== columnId));
  }

  // ---------- DRAG AND DROP ----------
  function handleDragStart(id) {
    setDraggedId(id);
  }

  function handleDragOver(columnId) {
    setHoverColumn(columnId);
  }

  function handleDragLeave() {
    setHoverColumn(null);
  }

  function handleDrop(columnId) {
    // For the dragged task, change its status. Other tasks stay the same.
    setTasks(
      tasks.map((task) =>
        task.id === draggedId ? { ...task, status: columnId } : task
      )
    );
    setDraggedId(null);
    setHoverColumn(null);
  }

  // ---------- WHAT GETS DISPLAYED ----------
  return (
    // min-h-screen = at least as tall as the screen. px/py = padding.
    <div className={`min-h-screen px-4 py-16 ${theme.page}`}>
      {/* Gradient text trick: gradient background + bg-clip-text + text-transparent.
          Change the colors in theme.js (titleFrom / titleTo). */}
      <h1
        className={`bg-gradient-to-r bg-clip-text text-center text-5xl font-bold text-transparent ${theme.titleFrom} ${theme.titleTo}`}
      >
        React Kanban Board
      </h1>

      <AddTaskForm columns={columns} onAdd={handleAddTask} />
      <AddColumnForm onAdd={handleAddColumn} />

      {/* Tailwind: flex-col = stacked on phones, md:flex-row = side by side
          from medium screens up. overflow-x-auto = scroll sideways when
          there are more columns than fit. */}
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-4 overflow-x-auto pb-4 md:flex-row">
        {columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            tasks={tasks.filter((task) => task.status === column.id)}
            isHovered={hoverColumn === column.id}
            canDelete={columns.length > 1}
            onDeleteColumn={handleDeleteColumn}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onDragStart={handleDragStart}
            onDelete={handleDeleteTask}
          />
        ))}
      </div>
    </div>
  );
}
