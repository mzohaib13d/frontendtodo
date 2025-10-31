import React, { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/todos";

export default function App() {
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      console.error("Fetch todos error:", err);
    }
  };

  useEffect(() => { fetchTodos(); }, []);

  const addTodo = async (kaam) => {
    if (!kaam.trim()) { alert("Todo خالی نہیں ہو سکتا!"); return; }
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kaam: kaam.trim() }),
      });
      const newTodo = await res.json();
      setTodos(prev => [newTodo, ...prev]);
    } catch (err) { console.error("Add todo error:", err); }
  };

  const updateTodo = async (id, newKaam) => {
    if (!newKaam.trim()) { alert("Todo خالی نہیں ہو سکتا!"); return; }
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kaam: newKaam.trim() }),
      });
      const updated = await res.json();
      setTodos(prev => prev.map(t => t._id === id ? updated : t));
    } catch (err) { console.error("Update todo error:", err); }
  };

  const toggleComplete = async (id, completed) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),
      });
      const updated = await res.json();
      setTodos(prev => prev.map(t => t._id === id ? updated : t));
    } catch (err) { console.error("Toggle error:", err); }
  };

  const deleteTodo = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setTodos(prev => prev.filter(t => t._id !== id));
    } catch (err) { console.error("Delete error:", err); }
  };

  return (
    <div className="container">
      <h1> میراٹوڈوایپ — Zohaib Farooq </h1>
      <TodoForm onAdd={addTodo} />
      <TodoList
        todos={todos}
        onToggle={toggleComplete}
        onDelete={deleteTodo}
        onEdit={updateTodo}
      />
    </div>
  );
}