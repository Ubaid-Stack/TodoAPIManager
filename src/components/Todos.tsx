import useTodo from "../hooks/useTodo";

import todoService, { type Todo } from "../services/todo-service";

const Todos = () => {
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
      .create(newTodo)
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
      {todos.length === 0 && <p>No Todos Found</p>}
      <button
        className="btn btn-primary d-block mx-auto"
        onClick={() => addTodo()}
      >
        Add Todo
      </button>
      <table className="table w-50 mx-auto">
        <thead className="table-light">
          <th>Title</th>
          <th>Status</th>
          <th>Actions</th>
        </thead>
        <tbody className="table-group-divider">
          {todos.map((todo) => (
            <tr key={todo.id} className={todo.completed ? "table-success" : ""}>
              <td>{todo.title}</td>
              <td>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => updateCompleted(todo)}
                />
              </td>
              <td>
                <button
                  className="btn btn-outline-danger"
                  onClick={() => deleteTodo(todo)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Todos;
