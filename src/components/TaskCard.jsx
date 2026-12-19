import { theme } from "../theme";

// A COMPONENT is a function that returns JSX (HTML-like code).
// PROPS are the values the parent (Column) passes in:
//   task        -> the data to show: { id, text, status }
//   onDragStart -> function to call when the user picks up this card
//   onDelete    -> function to call when the user clicks the ×
export default function TaskCard({ task, onDragStart, onDelete }) {
  return (
    <div
      draggable // lets the browser drag this element
      onDragStart={() => onDragStart(task.id)}
      // Tailwind classes, in plain words:
      //   flex items-center justify-between -> text on the left, × on the right
      //   cursor-grab                       -> hand cursor on hover
      //   rounded-md                        -> rounded corners
      //   px-3 py-3                         -> padding left/right and top/bottom
      //   text-sm                           -> small text
      //   break-words                       -> long words wrap instead of overflowing
      //   active:cursor-grabbing            -> closed-hand cursor while pressing
      // The color (bg-zinc-700) comes from theme.js, so change it there.
      className={`flex cursor-grab items-center justify-between break-words rounded-md px-3 py-3 text-sm active:cursor-grabbing ${theme.card}`}
    >
      {task.text}

      <button
        onClick={() => onDelete(task.id)}
        aria-label={`Delete ${task.text}`}
        className={`ml-2 ${theme.deleteButton}`}
      >
        ×
      </button>
    </div>
  );
}
