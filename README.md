# React Kanban Board

Drag and drop Kanban board built with React + Tailwind CSS. Tasks and columns are saved in your browser (localStorage).

## Run it
```
npm install
npm run dev
```
Open the address it prints (usually http://localhost:5173).

## Build for deploy
```
npm run build
```
Upload the `dist` folder to Vercel, Netlify or GitHub Pages.

## Where things are
- `src/theme.js` - all colors, default columns, column color choices
- `src/App.jsx` - data and logic
- `src/components/` - TaskCard, Column, AddTaskForm, AddColumnForm
- `src/useLocalStorage.js` - saves data in the browser
