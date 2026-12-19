import { useState, useEffect } from "react";

// A CUSTOM HOOK: our own reusable function that uses React features.
// (By convention its name starts with "use".)
//
// It works exactly like useState, but the value is also saved in the
// browser's localStorage, so it survives a refresh.
//
//   const [tasks, setTasks] = useLocalStorage("kanban-tasks", startingTasks);
//
//   key          -> the name of the "drawer" in the storage box
//   initialValue -> what to use the very first time (nothing saved yet)
//
// localStorage only stores TEXT, so we convert:
//   saving  -> JSON.stringify(value)  (array/object -> text)
//   loading -> JSON.parse(text)       (text -> array/object)
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue; // saved text was broken: start fresh
    }
  });

  // Runs after every change to `value`, and saves it.
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
