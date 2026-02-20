import React from "react";

function UsersTable({ users, deleteData, editUser }) {
  return (
    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Age</th>
          <th>Gender</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {users.map((u) => (
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.name}</td>
            <td>{u.age}</td>
            <td>{u.gender}</td>
            <td>
              <button
                className="btn btn-primary me-2"
                onClick={() => editUser(u)}
              >
                <i className="bi bi-pencil-square"></i>
              </button>

              <button
                className="btn btn-danger"
                onClick={() => deleteData(u.id)}
              >
                <i className="bi bi-trash"></i>
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UsersTable;
