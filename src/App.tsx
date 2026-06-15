import Users from "./components/Users";
import Todos from "./components/Todos";
import useUsers from "./hooks/useUsers";
const App = () => {
  const { loading } = useUsers();
  return (
    <div>
      <div>
        {loading && (
          <div
            className="spinner-border text-primary d-block mx-auto"
            role="status"
          ></div>
        )}
      </div>
      <Users />
      <Todos />
    </div>
  );
};

export default App;
