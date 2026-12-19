// =====================================================================
// THEME FILE: change colors for the WHOLE app from this one file.
// =====================================================================
//
// HOW TAILWIND COLOR CLASSES WORK
// --------------------------------
//   bg-zinc-900
//   |  |    |
//   |  |    +-- shade: 50 (lightest) ... 500 (middle) ... 950 (darkest)
//   |  +------- color family: zinc, slate, red, amber, blue, green, rose...
//   +---------- what to color: bg = background, text = text color,
//               border = border, ring = outline, from/to = gradient ends
//
// Examples you can try:
//   "bg-zinc-900"  ->  "bg-slate-950"   (bluish dark background)
//   "bg-amber-500" ->  "bg-purple-500"  (purple button)
//
// All colors you can use: https://tailwindcss.com/docs/colors
//
// !! IMPORTANT RULE !!
// Always write the FULL class name, like "bg-amber-500".
// Never build it from pieces, like "bg-" + color + "-500".
// Tailwind reads your files as plain text to find class names, so it
// cannot see names that are assembled while the app runs.
// =====================================================================

export const theme = {
  // Whole page: background color + default text color
  page: "bg-zinc-900 text-zinc-100",

  // Big title. A gradient needs a start color (from-) and end color (to-)
  titleFrom: "from-amber-400",
  titleTo: "to-rose-400",

  // Forms at the top (add task / add column)
  input: "bg-zinc-700 placeholder:text-zinc-400",
  select: "bg-zinc-800",
  addButton: "bg-amber-500 hover:bg-amber-400", // hover: = when mouse is over it
  secondaryButton: "bg-zinc-700 hover:bg-zinc-600", // the "Add column" button

  // Column body (the dark box under the colored header)
  column: "bg-zinc-800",
  columnHighlight: "ring-zinc-500", // outline shown while dragging over a column
  countBadge: "bg-zinc-900", // little number circle in the header

  // Task cards
  card: "bg-zinc-700",
  deleteButton: "text-zinc-400 hover:text-white",
};

// ---------------------------------------------------------------------
// DEFAULT COLUMNS: the 3 columns a new visitor starts with.
// After that, users can add or delete columns, and their choice is saved.
//   id    -> saved on every task, so don't rename ids casually
//   color -> the header gradient
// ---------------------------------------------------------------------
export const DEFAULT_COLUMNS = [
  { id: "todo", title: "To Do", color: "from-blue-600 to-blue-400" },
  { id: "inprogress", title: "In Progress", color: "from-amber-600 to-amber-400" },
  { id: "done", title: "Done", color: "from-green-600 to-green-400" },
];

// ---------------------------------------------------------------------
// COLUMN COLORS: the choices shown in the "Add column" color dropdown.
// Want another color? Copy one line, change the name and both color
// names (remember: full class names only, see the rule at the top).
// ---------------------------------------------------------------------
export const COLUMN_COLORS = [
  { name: "Blue", classes: "from-blue-600 to-blue-400" },
  { name: "Amber", classes: "from-amber-600 to-amber-400" },
  { name: "Green", classes: "from-green-600 to-green-400" },
  { name: "Red", classes: "from-red-600 to-red-400" },
  { name: "Purple", classes: "from-purple-600 to-purple-400" },
  { name: "Pink", classes: "from-pink-600 to-pink-400" },
  { name: "Teal", classes: "from-teal-600 to-teal-400" },
  { name: "Orange", classes: "from-orange-600 to-orange-400" },
];
