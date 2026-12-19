import { useState } from "react";
import { COLUMN_COLORS, theme } from "../theme";

// The form for new columns: name + color + "Add column" button.
// Prop:
//   onAdd -> function from App. We call onAdd(title, color) on "Add column".
export default function AddColumnForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [color, setColor] = useState(COLUMN_COLORS[0].classes);

  function handleSubmit() {
    if (title.trim() === "") return; // ignore empty names
    onAdd(title.trim(), color);
    setTitle("");
  }

  return (
    <div className="mx-auto mt-3 flex max-w-md items-center gap-2">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        placeholder="New column name..."
        className={`min-w-0 flex-1 rounded-md px-3 py-2 text-sm outline-none ${theme.input}`}
      />

      {/* Small color preview: shows the gradient you picked.
          h-6 w-6 = 24px square, bg-gradient-to-r = gradient left to right */}
      <span
        className={`h-6 w-6 shrink-0 rounded bg-gradient-to-r ${color}`}
        aria-hidden="true"
      />

      <select
        value={color}
        onChange={(e) => setColor(e.target.value)}
        aria-label="Column color"
        className={`rounded-md px-2 py-2 text-sm outline-none ${theme.select}`}
      >
        {COLUMN_COLORS.map((c) => (
          <option key={c.name} value={c.classes}>
            {c.name}
          </option>
        ))}
      </select>

      <button
        onClick={handleSubmit}
        className={`rounded-md px-3 py-2 text-sm font-medium text-white ${theme.secondaryButton}`}
      >
        Add column
      </button>
    </div>
  );
}
