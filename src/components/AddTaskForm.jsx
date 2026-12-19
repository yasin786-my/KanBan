import { useState } from "react";
import { theme } from "../theme";

// The form for new tasks: text box + column dropdown + Add button.
// Props:
//   columns -> the current list of columns (for the dropdown)
//   onAdd   -> function from App. We call onAdd(text, status) on "Add".
//
// What the user is TYPING only matters to this form, so that state lives
// here. App only needs to know when a task is actually added.
export default function AddTaskForm({ columns, onAdd }) {
  const [text, setText] = useState("");
  const [status, setStatus] = useState(columns[0].id);

  // If the chosen column was deleted, fall back to the first column.
  const selectedStatus = columns.some((c) => c.id === status)
    ? status
    : columns[0].id;

  function handleSubmit() {
    if (text.trim() === "") return; // ignore empty input
    onAdd(text.trim(), selectedStatus);
    setText(""); // clear the box
  }

  return (
    // Tailwind: mx-auto + max-w-md = centered box, at most 448px wide.
    // overflow-hidden + rounded-md = the input and button share rounded corners.
    <div className="mx-auto mt-10 flex max-w-md overflow-hidden rounded-md">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()} // Enter key works too
        placeholder="New task..."
        // min-w-0 + flex-1 -> the input takes all leftover width
        // outline-none     -> removes the browser's default focus outline
        className={`min-w-0 flex-1 px-3 py-2 text-sm outline-none ${theme.input}`}
      />

      <select
        value={selectedStatus}
        onChange={(e) => setStatus(e.target.value)}
        className={`px-2 text-sm outline-none ${theme.select}`}
      >
        {/* One <option> for each column */}
        {columns.map((col) => (
          <option key={col.id} value={col.id}>
            {col.title}
          </option>
        ))}
      </select>

      <button
        onClick={handleSubmit}
        className={`px-5 text-sm font-medium text-white ${theme.addButton}`}
      >
        Add
      </button>
    </div>
  );
}
