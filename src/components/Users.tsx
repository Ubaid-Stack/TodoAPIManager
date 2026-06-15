import useUsers from "../hooks/useUsers";
import userService, { type User } from "../services/user-service";

const Users = () => {
  const { users, setUsers, error, setError } = useUsers();
  const origanalUsers = [...users];

  const deleteUser = (user: User) => {
    setUsers(users.filter((u) => user.id !== u.id));

    userService.deleteItem(user.id).catch((err) => {
      setError(err.message);
      setUsers(origanalUsers);
    });
  };

  const createUser = () => {
    const newUser = { id: 0, name: "New User" };
    setUsers([...users, newUser]);

    userService
      .create(newUser)
      .then(({ data }) => {
        setUsers([...users, data]);
      })
      .catch((err) => {
        setError(err.message);
        setUsers(origanalUsers);
      });
  };

  const updateUser = (user: User) => {
    const updatedUser = { ...user, name: user.name + "!" };
    setUsers(users.map((u) => (u.id === user.id ? updatedUser : u)));

    userService.update(updatedUser).catch((err) => {
      setError(err.message);
      setUsers(origanalUsers);
    });
  };

  return (
    <div className="mb-5">
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button
        className="btn btn-primary d-block mx-auto"
        onClick={() => createUser()}
      >
        Add User
      </button>
      <ul className="list-group mt-2 w-50 mx-auto ">
        {users.map((user) => (
          <li
            key={user.id}
            className="list-group-item d-flex justify-content-between"
          >
            <span>{user.name}</span>
            <div className="d-flex gap-2">
              <button
                className="btn btn-outline-secondary"
                onClick={() => updateUser(user)}
              >
                Update
              </button>
              <button
                className="btn btn-outline-danger"
                onClick={() => deleteUser(user)}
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

export default Users;
