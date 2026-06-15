import useTodo from "../hooks/useTodo";
import todoService, { type Todo } from "../services/todo-service";

const Todo = () => {
  const { todos, error, setTodos, setError } = useTodo();

  const originalTodos = [...todos];

  const deleteTodo = (todo: Todo) => {
    setTodos(todos.filter((t) => t.id !== todo.id));

    todoService.deleteItem(todo.id).catch((err) => {
      setError(err.message);
      setTodos(originalTodos);
    });
  };

  const addTodo = () => {
    const newTodo = { id: 0, title: "New Todo", completed: false };
    setTodos([newTodo, ...todos]);
    todoService
      .add(newTodo)
      .then(({ data }) => setTodos([data, ...todos]))
      .catch((err) => {
        setError(err.message);
      });
  };

  const updateCompleted = (todo: Todo) => {
    const updatedTodo = { ...todo, completed: !todo.completed };
    setTodos(todos.map((t) => (t.id === todo.id ? updatedTodo : t)));
    todoService.update(updatedTodo).catch((err) => {
      setError(err.message);
      setTodos(originalTodos);
    });
  };

  return (
    <div>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button className="btn btn-primary" onClick={() => addTodo()}>
        Add Todo
      </button>
      <ul className="list-group">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="list-group-item d-flex justify-content-between"
          >
            <span>{todo.title}</span>
            <div className="d-flex gap-2">
              <button
                className="btn btn-outline-secondary"
                onClick={() => updateCompleted(todo)}
              >
                {todo.completed ? "Mark Incomplete" : "Mark Complete"}
              </button>
              <button
                className="btn btn-outline-danger"
                onClick={() => deleteTodo(todo)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
