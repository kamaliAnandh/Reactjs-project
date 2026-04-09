import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Sidebar = () => {
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  return (
    <div className="sidebar">
      <h3>Admin Panel</h3>

      <button onClick={() => navigate("/dashboard")}>Dashboard</button>
      <br /><br />

      <button onClick={() => navigate("/tenants")}>Tenants</button>
      <br /><br />

      <button onClick={() => navigate("/users")}>Users</button>
      <br /><br />

      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Sidebar;