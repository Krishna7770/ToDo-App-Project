import { useState } from "react";
import { useTodos } from "../store/todos";
import { useSearchParams } from "react-router-dom";

/*
  This component lists all todos.
  I added an edit feature and a creation date for each todo.
  It also filters based on the query parameter (all, active, completed).
*/

const Todos = () => {
  const { todos, toggleTodoAsCompleted, handleDeleteTodo, editTodo } = useTodos();

  const [searchParams] = useSearchParams();
  let todosData = searchParams.get("todos");

  // Local state for edit mode
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  // Filtering logic based on URL
  let filteredData = todos;
  if (todosData === "active") {
    filteredData = todos.filter((task) => !task.completed);
  } else if (todosData === "completed") {
    filteredData = todos.filter((task) => task.completed);
  }

  // Start editing a task
  const startEdit = (id: string, currentTask: string) => {
    setEditingId(id);
    setEditText(currentTask);
  };

  // Save edited task
  const handleEdit = (id: string) => {
    if (editText.trim() !== "") {
      editTodo(id, editText);
    }
    setEditingId(null);
    setEditText("");
  };

  return (
    <ul className="main-task">
      {filteredData.map((todo) => (
        <li key={todo.id}>
          <input
            type="checkbox"
            id={`todo-${todo.id}`}
            checked={todo.completed}
            onChange={() => toggleTodoAsCompleted(todo.id)}
          />

          {/* If editing, show input box */}
          {editingId === todo.id ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onBlur={() => handleEdit(todo.id)}
              autoFocus
              className="edit-input"
            />
          ) : (
            <label htmlFor={`todo-${todo.id}`}>{todo.task}</label>
          )}

          {/* Show creation date in smaller text */}
          <small className="date">
            {new Date(todo.createdAt).toLocaleString()}
          </small>

          <div className="btns">
            <button className="edit-btn" onClick={() => startEdit(todo.id, todo.task)}>
              ✏️
            </button>
            {todo.completed && (
              <button className="delete-btn" onClick={() => handleDeleteTodo(todo.id)}>
                🗑️
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default Todos;
