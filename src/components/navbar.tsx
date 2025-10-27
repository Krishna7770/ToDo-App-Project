import { Link, useSearchParams } from "react-router-dom";
import { useTodos } from "../store/todos";

/*
  Navbar helps the user filter between All, Active, and Completed todos.
  I also added a "Clear Completed" button to clean up finished tasks quickly.
*/

const Navbar = () => {
  const [searchParams] = useSearchParams();
  const { clearCompleted } = useTodos();
  let todosData = searchParams.get("todos");

  return (
    <nav>
      <div className="nav-links">
        <Link to="/" className={todosData === null ? "active" : ""}>
          All
        </Link>
        <Link to="/?todos=active" className={todosData === "active" ? "active" : ""}>
          Active
        </Link>
        <Link to="/?todos=completed" className={todosData === "completed" ? "active" : ""}>
          Completed
        </Link>
      </div>
      <button onClick={clearCompleted} className="clear-btn">
        Clear Completed
      </button>
    </nav>
  );
};

export default Navbar;
