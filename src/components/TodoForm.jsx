import React, { useState, useRef } from "react";

export default function TodoForm({ onAdd }) {
  const [kaam, setKaam] = useState("");
  const addSound = useRef(new Audio("/sounds/add-todo.mp3"));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!kaam.trim()) {
      alert("براہ کرم ٹوڈو لکھیں!");
      return;
    }
    
    // نیا ٹوڈو شامل کرنے کی آواز چلائیں
    addSound.current.play().catch(error => {
      console.log("آواز نہیں چل سکی:", error);
    });
    
    onAdd(kaam.trim());
    setKaam("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={kaam}
        onChange={(e) => setKaam(e.target.value)}
        placeholder="نیا ٹوڈو لکھیں..."
      />
      <button type="submit">شامل کریں</button>
    </form>
  );
}