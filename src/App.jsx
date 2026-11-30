import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoStats from "./components/TodoStats";
import "./App.css";

export default function App() {
  // Load awal dari localStorage saat inisialisasi state
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  // Simpan ke localStorage setiap kali state todos berubah
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const tambah = (teks) => {
    setTodos((prevTodos) => [
      ...prevTodos,
      { id: Date.now(), teks, selesai: false },
    ]);
  };

  const hapus = (id) => {
    setTodos((prevTodos) => prevTodos.filter((t) => t.id !== id));
  };

  const toggle = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((t) =>
        t.id === id ? { ...t, selesai: !t.selesai } : t
      )
    );
  };

  return (
    <div className="app">
      <h1>📝 To-Do List React</h1>
      <TodoForm onTambah={tambah} />
      <TodoStats todos={todos} />
      <TodoList todos={todos} onHapus={hapus} onToggle={toggle} />
    </div>
  );
}