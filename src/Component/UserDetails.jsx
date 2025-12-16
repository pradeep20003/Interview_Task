import React, { useEffect, useState } from "react";

const UserDetails = () => {
  const [users, setUsers] = useState(JSON.parse(localStorage.getItem("users")));
  const [form, setForm] = useState({ name: "", email: "", role: "" });
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.role) {
      setError("all Fields are required");
      return;
    }

    const emailExists = users.some(
      (u, index) => u.email === form.email && index !== editIndex
    );

    if (emailExists) {
      setError("Email must Be unique");
      return;
    }

    if (editIndex !== null) {
      const updatedUsers = [...users];
      updatedUsers[editIndex] = form;
      setUsers(updatedUsers);
      setEditIndex(null);
    } else {
      setUsers([...users, form]);
    }

    setForm({ name: "", email: "", role: "" });
  };

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleEdit = (index) => {
    setForm(users[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updatedUsers = users.filter((_, i) => i !== index);
    setUsers(updatedUsers);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto" }}>
      <h2>User Detail</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          type="text"
          name="role"
          placeholder="Role"
          value={form.role}
          onChange={handleChange}
        />
        <br />
        <br />

        <button type="submit">
          {editIndex !== null ? "Update User" : "Add User"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <hr />

      <h3>User List</h3>
      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <ul>
          {users && users.map((user, index) => (
            <li key={index}>
              <b>{user.name}</b> | {user.email} | {user.role}
              <button onClick={() => handleEdit(index)}> Edit</button>
              <button onClick={() => handleDelete(index)}> Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserDetails;
