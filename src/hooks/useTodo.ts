import { useEffect, useState } from "react";
import { CanceledError } from "axios";
import todoService, { type Todo } from "../services/todo-service";

const useTodo = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { cancel, request } = todoService.getAll<Todo>();
    request
      .then((res) => {
        setTodos(res.data);
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setError(err.message);
        setLoading(false);
      });

    return () => cancel();
  }, []);

  return { todos, error, loading, setTodos, setError };
};
export default useTodo;
