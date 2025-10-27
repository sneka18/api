import React, { useState } from "react";

function SimpleCRUD() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  const handleAdd = () => {
    if (name.trim() === "") return alert("Please enter a name!");

    if (editingIndex !== null) {
      // Update existing user
      const updatedUsers = [...users];
      updatedUsers[editingIndex] = name;
      setUsers(updatedUsers);
      setEditingIndex(null);
    } else {
      // Add new user
      setUsers([...users, name]);
    }
    setName("");
  };

  const handleEdit = (index) => {
    setName(users[index]);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    const updatedUsers = users.filter((_, i) => i !== index);
    setUsers(updatedUsers);
  };

  return (
    <div style={{ margin: "40px", textAlign: "center" }}>
      <h2>Simple CRUD Application</h2>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleAdd}>
        {editingIndex !== null ? "Update" : "Add"}
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {users.map((user, index) => (
          <li key={index} style={{ margin: "10px 0" }}>
            {user}{" "}
            <button onClick={() => handleEdit(index)}>Edit</button>{" "}
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SimpleCRUD;
