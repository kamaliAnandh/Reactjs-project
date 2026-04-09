import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";

const Tenants = () => {
  const [tenants, setTenants] = useState([]);
  const [name, setName] = useState("");

  // Load tenants
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("tenants"));
    if (data) setTenants(data);
  }, []);

  // Save tenants
  useEffect(() => {
    localStorage.setItem("tenants", JSON.stringify(tenants));
  }, [tenants]);

  const addTenant = () => {
    if (!name) return;
    setTenants([...tenants, name]);
    setName("");
  };

  const deleteTenant = (index) => {
    const updated = tenants.filter((_, i) => i !== index);
    setTenants(updated);
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ padding: "20px", width: "100%" }}>
        <h2>Tenants Page</h2>

        <input
          type="text"
          placeholder="Enter tenant name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={addTenant}>Add Tenant</button>

        <ul>
          {tenants.map((t, i) => (
            <li key={i}>
              {t}
              <button onClick={() => deleteTenant(i)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Tenants;