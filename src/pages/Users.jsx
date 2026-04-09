import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [tenants, setTenants] = useState([]);
  const [selectedTenant, setSelectedTenant] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // ✅ Load users from localStorage
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  // ✅ Load tenants from localStorage
  useEffect(() => {
    const storedTenants = JSON.parse(localStorage.getItem("tenants")) || [];
    setTenants(storedTenants);
  }, []);

  // ✅ Save users to localStorage
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  // ✅ Add or Update User
  const addUser = () => {
    if (!name || !selectedTenant) {
      alert("Enter name and select tenant");
      return;
    }

    if (editIndex !== null) {
      const updatedUsers = [...users];
      updatedUsers[editIndex] = {
        name,
        tenant: selectedTenant,
      };
      setUsers(updatedUsers);
      setEditIndex(null);
    } else {
      setUsers([...users, { name, tenant: selectedTenant }]);
    }

    setName("");
    setSelectedTenant("");
  };

  // ✅ Edit User
  const editUser = (index) => {
    setName(users[index].name);
    setSelectedTenant(users[index].tenant);
    setEditIndex(index);
  };

  // ✅ Delete User
  const deleteUser = (index) => {
    const updatedUsers = users.filter((_, i) => i !== index);
    setUsers(updatedUsers);
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ padding: "20px", width: "100%" }}>
        <h2>Users Page</h2>

        {/* Input */}
        <input
          type="text"
          placeholder="Enter user name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Tenant Dropdown */}
        <select
          value={selectedTenant}
          onChange={(e) => setSelectedTenant(e.target.value)}
        >
          <option value="">Select Tenant</option>
          {tenants.map((tenant, index) => (
            <option key={index} value={tenant}>
              {tenant}
            </option>
          ))}
        </select>

        {/* Add Button */}
        <button onClick={addUser}>
          {editIndex !== null ? "Update User" : "Add User"}
        </button>

        {/* Table */}
        <table border="1" style={{ marginTop: "20px", width: "100%" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Tenant</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="4">No Users Found</td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.tenant}</td>
                  <td>
                    <button onClick={() => editUser(index)}>Edit</button>
                    <button onClick={() => deleteUser(index)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;