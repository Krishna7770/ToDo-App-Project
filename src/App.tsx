import AddToDo from "./components/addtodo"
import Navbar from "./components/navbar"
import Todos from "./components/todos"
import "./App.css"

/*
  This is the main entry point of my app.
  I added a title, small description, and arranged everything neatly in one main layout.
  It connects all parts: Navbar (filters), AddToDo (input form), and Todos (list display).
*/

const App = () => {
  return (
   <main>
      <header>
        <h1>My Smart Task Tracker 🚀</h1>
        <p className="subtitle">A simple way to plan, edit, and complete your goals.</p>
      </header>

      {/* Navbar handles filter navigation (All / Active / Completed) */}
      <Navbar />

      {/* This component lets user add new todo */}
      <AddToDo />

      {/* This shows list of todos, with delete/edit functionality */}
      <Todos />
    </main>
  )
}

export default App