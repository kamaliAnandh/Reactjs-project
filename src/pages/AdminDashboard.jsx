import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [tenants, setTenants] = useState([]);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const storedTenants = JSON.parse(localStorage.getItem("tenants")) || [];

    setUsers(storedUsers);
    setTenants(storedTenants);
  }, []);

  // ✅ Active tenants (tenants having users)
  const activeTenants = new Set(users.map((u) => u.tenant));

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ padding: "20px", width: "100%" }}>
        <h2>Admin Dashboard</h2>

        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>

          {/* Total Tenants */}
          <div style={{
            background: "#4CAF50",
            color: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "200px",
            textAlign: "center"
          }}>
            <h3>{tenants.length}</h3>
            <p>Total Tenants</p>
          </div>

          {/* Total Users */}
          <div style={{
            background: "#2196F3",
            color: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "200px",
            textAlign: "center"
          }}>
            <h3>{users.length}</h3>
            <p>Total Users</p>
          </div>

          {/* Active Tenants */}
          <div style={{
            background: "#9C27B0",
            color: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "200px",
            textAlign: "center"
          }}>
            <h3>{activeTenants.size}</h3>
            <p>Active Tenants</p>
          </div>

        </div>

        {/* Optional: Users per Tenant */}
        <div style={{ marginTop: "30px" }}>
          <h3>Users per Tenant</h3>
          {tenants.map((t, index) => {
            const count = users.filter((u) => u.tenant === t).length;

            return (
              <p key={index}>
                {t} → {count} users
              </p>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;