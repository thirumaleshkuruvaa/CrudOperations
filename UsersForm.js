import React, { useEffect, useState } from "react";

function UsersForm({ closeForm, saveUser, data }) {
  const [user, setUser] = useState({
    name: "",
    age: "",
    gender: "",
  });

  const [errors, setErrors] = useState({});

  // Load data for Edit
  useEffect(() => {
    if (data) {
      setUser(data);
    }
  }, [data]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });

    // clear error when user types
    setErrors({ ...errors, [name]: "" });
  };

  // Validation function
  const validate = () => {
    let newErrors = {};

    if (!user.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!user.age) {
      newErrors.age = "Age is required";
    } else if (user.age <= 0) {
      newErrors.age = "Age must be greater than 0";
    }

    if (!user.gender) {
      newErrors.gender = "Gender is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return; // stop if invalid

    saveUser(user);
  };

  return (
    <div className="container mt-3" style={{ maxWidth: "400px" }}>
      <h4 className="mb-3 text-center">{user.id ? "Edit User" : "Add User"}</h4>

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <div className="mb-2">
          <label className="form-label">Name</label>
          <input
            type="text"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            name="name"
            value={user.name}
            onChange={handleChange}
          />
          <div className="invalid-feedback">{errors.name}</div>
        </div>

        {/* Age */}
        <div className="mb-2">
          <label className="form-label">Age</label>
          <input
            type="number"
            className={`form-control ${errors.age ? "is-invalid" : ""}`}
            name="age"
            value={user.age}
            onChange={handleChange}
          />
          <div className="invalid-feedback">{errors.age}</div>
        </div>

        {/* Gender */}
        <div className="mb-3">
          <label className="form-label">Gender</label>
          <select
            className={`form-control ${errors.gender ? "is-invalid" : ""}`}
            name="gender"
            value={user.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <div className="invalid-feedback">{errors.gender}</div>
        </div>

        {/* Buttons */}
        <div className="d-flex gap-2">
          <button type="button" className="btn btn-danger" onClick={closeForm}>
            Cancel
          </button>

          <button type="submit" className="btn btn-primary">
            {user.id ? "Update" : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default UsersForm;
