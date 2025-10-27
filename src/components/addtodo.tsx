import type { FormEvent } from "react";
import { useState } from "react";
import { useTodos } from "../store/todos";

/*
  This component handles adding new todos.
  It uses local state to track the input value, and calls context function to actually add it.
*/

const AddToDo = () => {
  const [todo, setTodo] = useState("");
  const { handleAddToDo } = useTodos();

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (todo.trim() === "") {
      alert("Please write something before adding! 😅");
      return;
    }

    handleAddToDo(todo);
    setTodo("");
  };

  return (
    <form onSubmit={handleFormSubmit} className="todo-form">
      <input
        type="text"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        placeholder="Enter your task..."
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default AddToDo;
