import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { login } = useContext(AuthContext);

  return (
    <div>
      <h2>Login Page</h2>

      {/* 🔥 IMPORTANT */}
      <button onClick={login}>Login</button>
    </div>
  );
};

export default Login;