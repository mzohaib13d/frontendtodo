import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faPenToSquare } from "@fortawesome/free-solid-svg-icons";

function TodoItem({ todo, deleteTodo, editTodo }) {
  return (
    <li className="todo-item">
      <span>{todo.text}</span>
      <div className="actions">
        <FontAwesomeIcon
          icon={faPenToSquare}
          className="edit-btn"
          onClick={() => editTodo(todo._id, todo.text)}
        />
        <FontAwesomeIcon
          icon={faTrash}
          className="delete-btn"
          onClick={() => deleteTodo(todo._id)}
        />
      </div>
    </li>
  );
}

export default TodoItem;
