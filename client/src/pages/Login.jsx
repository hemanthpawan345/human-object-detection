import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useToast } from "../context/ToastContext";
import axios from "axios";
import MainLayout from "../components/layout/MainLayout";
import PasswordInput from "../components/PasswordInput";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { fetchUser } = useUser();
  const { showToast } = useToast();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3001/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      await fetchUser();

      showToast("Login successful", "success");
      navigate("/dashboard");
    } catch (err) {
      showToast(err.response?.data?.message || "Login failed", "danger");
    }
  };

  return (
    <>
      <MainLayout center>
        <div className="container mt-5" style={{ maxWidth: 420 }}>
          <h3 className="mb-3">Sign In</h3>

          <form onSubmit={submit}>
            <input
              className="form-control mb-3"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="btn btn-primary w-100">Login</button>
          </form>

          <p className="mt-3 text-center">
            New here? <Link to="/register">Create account</Link>
          </p>
        </div>
      </MainLayout>
    </>
  );
};

export default Login;
