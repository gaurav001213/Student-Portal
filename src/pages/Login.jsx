import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    const res = await api.get(
      `/users?email=${email}&password=${password}`
    );

    if (res.data.length > 0) {

      localStorage.setItem(
        "currentUser",
        JSON.stringify(res.data[0])
      );

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      navigate("/dashboard");

    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="login-container">

      <form
        className="login-card"
        onSubmit={handleLogin}
      >

        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button type="submit">
          Login
        </button>
        <p>
  New User?
  <Link to="/register">
    Register Here
  </Link>
</p>

      </form>

    </div>
  );
}


export default Login;