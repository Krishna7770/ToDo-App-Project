import type { ReactNode } from "react";
import { createContext, useContext, useState } from "react";

/*
  This is my "store" for managing todos.
  I used React Context to share data between components.
  Everything (add, edit, toggle, delete) is handled here.
*/

export type TodosProviderProps = {
  children: ReactNode;
};

export type Todo = {
  id: string;
  task: string;
  completed: boolean;
  createdAt: Date;
};

export type TodosContext = {
  todos: Todo[];
  handleAddToDo: (task: string) => void;
  toggleTodoAsCompleted: (id: string) => void;
  handleDeleteTodo: (id: string) => void;
  editTodo: (id: string, newTask: string) => void;
  clearCompleted: () => void;
};

export const todosContext = createContext<TodosContext | null>(null);

export const TodosProvider = ({ children }: TodosProviderProps) => {
  // Load from localStorage so todos stay after refresh
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const saved = localStorage.getItem("todos") || "[]";
      return JSON.parse(saved) as Todo[];
    } catch {
      return [];
    }
  });

  // Add new todo
  const handleAddToDo = (task: string) => {
    setTodos((prev) => {
      const newTodos: Todo[] = [
        {
          id: Math.random().toString(),
          task,
          completed: false,
          createdAt: new Date(),
        },
        ...prev,
      ];
      localStorage.setItem("todos", JSON.stringify(newTodos));
      return newTodos;
    });
  };

  // Toggle completed state
  const toggleTodoAsCompleted = (id: string) => {
    setTodos((prev) => {
      const newTodos = prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      );
      localStorage.setItem("todos", JSON.stringify(newTodos));
      return newTodos;
    });
  };

  // Edit existing todo
  const editTodo = (id: string, newTask: string) => {
    setTodos((prev) => {
      const newTodos = prev.map((todo) =>
        todo.id === id ? { ...todo, task: newTask } : todo
      );
      localStorage.setItem("todos", JSON.stringify(newTodos));
      return newTodos;
    });
  };

  // Delete one todo
  const handleDeleteTodo = (id: string) => {
    setTodos((prev) => {
      const newTodos = prev.filter((t) => t.id !== id);
      localStorage.setItem("todos", JSON.stringify(newTodos));
      return newTodos;
    });
  };

  // Clear all completed todos
  const clearCompleted = () => {
    setTodos((prev) => {
      const newTodos = prev.filter((t) => !t.completed);
      localStorage.setItem("todos", JSON.stringify(newTodos));
      return newTodos;
    });
  };

  return (
    <todosContext.Provider
      value={{ todos, handleAddToDo, toggleTodoAsCompleted, handleDeleteTodo, editTodo, clearCompleted }}
    >
      {children}
    </todosContext.Provider>
  );
};

// Custom hook for easy usage
export const useTodos = () => {
  const ctx = useContext(todosContext);
  if (!ctx) throw new Error("useTodos used outside of Provider");
  return ctx;
};
