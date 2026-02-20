import React, { useEffect, useState } from "react";
import {
  getUserData,
  deleteUserData,
  updateUserData,
  createUserData,
} from "./UsersApi";
import UsersTable from "./UsersTable";
import UsersForm from "./UsersForm";

function UsersApp() {
  const [successMsg, setSuccessMsg] = useState("");

  const [users, setUsers] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
  });
  useEffect(() => {
    fetchUsersData();
  }, []);

  const fetchUsersData = async () => {
    const data = await getUserData();
    setUsers(data);
  };

  const editUser = (user) => {
    setFormData(user);
    setOpenForm(true);
  };
  const deleteData = async (id) => {
    await deleteUserData(id);
    fetchUsersData();
    setSuccessMsg("🗑️ User deleted successfully!");
  };

  const closeForm = () => {
    setOpenForm(false);
  };

  const saveUser = async (user) => {
    if (user.id) {
      await updateUserData(user.id, user);
      setSuccessMsg(" User updated successfully!");
    } else {
      await createUserData(user); //
      setSuccessMsg(" User added successfully!");
    }

    fetchUsersData();
    setOpenForm(false);
  };

  return (
    <div>
      <h2 className="text-primary text-center">CRUD Operations</h2>
      <button
        className="btn btn-primary mb-3"
        onClick={(e) => {
          e.preventDefault();
          setFormData({ name: "", age: "", gender: "" });
          setOpenForm(true);
        }}
      >
        Add User
      </button>
      {successMsg && (
        <div
          className="alert alert-success  mt-2 mx-auto text-center"
          style={{ maxWidth: "250px" }}
        >
          {successMsg}
        </div>
      )}

      {openForm && (
        <UsersForm data={formData} closeForm={closeForm} saveUser={saveUser} />
      )}

      <UsersTable users={users} deleteData={deleteData} editUser={editUser} />
    </div>
  );
}

export default UsersApp;
