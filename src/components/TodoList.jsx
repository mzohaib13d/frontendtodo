import React, { useState, useRef } from "react";
import { FaTrash, FaEdit, FaCheck } from "react-icons/fa";
import Swal from "sweetalert2";

export default function TodoList({ todos, onToggle, onDelete, onEdit }) {
  const [editId, setEditId] = useState(null);
  const [editKaam, setEditKaam] = useState("");
  
  // MP3 آوازوں کے ریفرنس بنائیں
  const deleteSound = useRef(new Audio("/sounds/delete-success.mp3"));
  const cancelSound = useRef(new Audio("/sounds/delete-cancel.mp3"));
  const editOpenSound = useRef(new Audio("/sounds/edit-open.mp3")); 
  const editConfirmSound = useRef(new Audio("/sounds/edit-confirm.mp3"));

  const startEditing = (todo) => {
    // ایڈٹ اوپن کی آواز چلائیں
    editOpenSound.current.play().catch(error => {
      console.log("آواز نہیں چل سکی:", error);
    });
    
    setEditId(todo._id);
    setEditKaam(todo.kaam);
  };

  const finishEditing = () => {
    if (!editKaam.trim()) {
      alert("Todo خالی نہیں ہو سکتا!");
      return;
    }
    
    // ایڈٹ کنفرم کی آواز چلائیں
    editConfirmSound.current.play().catch(error => {
      console.log("آواز نہیں چل سکی:", error);
    });
    
    onEdit(editId, editKaam.trim());
    setEditId(null);
    setEditKaam("");
  };

  // ڈیلیٹ کنفرمیشن فنکشن
  const confirmDelete = async (todoId, todoKaam) => {
    Swal.fire({
      title: 'کیا آپ واقعی ڈیلیٹ کرنا چاہتے ہیں؟',
      text: `"${todoKaam}" - یہ ٹاسک حذف ہو جائے گا!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#00ffc2',
      cancelButtonColor: '#d33',
      confirmButtonText: 'جی ہاں، ڈیلیٹ کریں',
      cancelButtonText: 'منسوخ کریں',
      background: '#0b1220',
      color: '#00ffc2',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          // پہلے ڈیلیٹ آپریشن مکمل کریں
          await onDelete(todoId);
          
          // پھر آواز چلائیں
          deleteSound.current.play().catch(error => {
            console.log("آواز نہیں چل سکی:", error);
          });
          
          // کامیابی کا میسج دکھائیں
          Swal.fire({
            title: 'حذف ہو گیا!',
            text: 'ٹاسک کامیابی سے ڈیلیٹ ہو گیا۔',
            icon: 'success',
            confirmButtonColor: '#00ffc2',
            background: '#0b1220',
            color: '#00ffc2',
            timer: 1500,
            showConfirmButton: false
          });
        } catch (error) {
          console.error("Delete operation failed:", error);
          Swal.fire({
            title: 'خرابی!',
            text: 'ٹاسک ڈیلیٹ نہیں ہو سکا۔',
            icon: 'error',
            confirmButtonColor: '#d33',
            background: '#0b1220',
            color: '#00ffc2',
          });
        }
      } else {
        // منسوخ کی آواز چلائیں
        cancelSound.current.play().catch(error => {
          console.log("آواز نہیں چل سکی:", error);
        });
      }
    });
  };

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo._id} className="todo-item">
          <div className="left">
            {editId === todo._id ? (
              <input
                type="text"
                value={editKaam}
                onChange={(e) => setEditKaam(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && finishEditing()}
                autoFocus
              />
            ) : (
              <span
                onClick={() => onToggle(todo._id, todo.completed)}
                className={todo.completed ? "completed" : ""}
                title="کلک کر کے مکمل/غیر مکمل کریں"
              >
                {todo.kaam}
              </span>
            )}
          </div>

          <div className="actions">
            {editId === todo._id ? (
              <button
                className="save"
                onClick={finishEditing}
                title="محفوظ کریں"
              >
                <FaCheck />
              </button>
            ) : (
              <button
                className="edit"
                onClick={() => startEditing(todo)}
                title="ترمیم کریں"
              >
                <FaEdit />
              </button>
            )}
            <button
              className="delete"
              onClick={() => confirmDelete(todo._id, todo.kaam)}
              title="حذف کریں"
            >
              <FaTrash />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}