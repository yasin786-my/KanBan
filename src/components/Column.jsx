import TaskCard from "./TaskCard";
import { theme } from "../theme";

// One column: colored header + count + the cards that belong to it.
// Props:
//   column         -> { id, title, color }
//   tasks          -> ONLY the tasks for this column (App already filtered them)
//   isHovered      -> true while a card is being dragged over this column
//   canDelete      -> false when it's the last column (we always keep one)
//   onDeleteColumn -> function from App to remove this column
//   onDragOver, onDragLeave, onDrop -> drag-and-drop functions from App
//   onDragStart, onDelete           -> passed down to every TaskCard
export default function Column({
  column,
  tasks,
  isHovered,
  canDelete,
  onDeleteColumn,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragStart,
  onDelete,
}) {
  return (
    <div
      onDragOver={(event) => {
        event.preventDefault(); // without this line, the browser refuses drops
        onDragOver(column.id);
      }}
      onDragLeave={onDragLeave}
      onDrop={() => onDrop(column.id)}
      // Tailwind classes, in plain words:
      //   min-h-[220px] -> never shorter than 220px, even when empty
      //   min-w-[260px] -> never narrower than 260px (page scrolls sideways
      //                    when there are many columns)
      //   flex-1        -> columns share the free width equally
      //   overflow-hidden + rounded-md -> header corners get rounded too
      //   shadow-lg     -> soft shadow under the box
      //   ring-2        -> 2px outline, only added while dragging over
      className={`min-h-[220px] min-w-[260px] flex-1 overflow-hidden rounded-md shadow-lg ${theme.column} ${
        isHovered ? `ring-2 ${theme.columnHighlight}` : ""
      }`}
    >
      {/* Header: bg-gradient-to-r = gradient going left to right.
          The from-/to- colors come from the column's "color". */}
      <div
        className={`flex items-center gap-2 bg-gradient-to-r px-4 py-3 font-semibold text-white ${column.color}`}
      >
        {column.title}
        <span className={`rounded-full px-2 py-0.5 text-xs ${theme.countBadge}`}>
          {tasks.length}
        </span>

        {/* ml-auto pushes this button to the far right of the header.
            It only shows if there is more than one column. */}
        {canDelete && (
          <button
            onClick={() => onDeleteColumn(column.id)}
            aria-label={`Delete column ${column.title}`}
            className="ml-auto text-white/70 hover:text-white"
          >
            ×
          </button>
        )}
      </div>

      {/* The cards. "gap-2" = space between cards, "p-2" = padding around. */}
      <div className="flex flex-col gap-2 p-2">
        {tasks.map((task) => (
          <TaskCard
            key={task.id} // React needs a unique key for each item in a list
            task={task}
            onDragStart={onDragStart}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
