import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useUser } from "../context/UserContext";
import axios from "axios";
import MainLayout from "../components/layout/MainLayout";
import { useToast } from "../context/ToastContext";
import PasswordInput from "../components/PasswordInput";

const Register = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { fetchUser } = useUser();
  const { showToast } = useToast();

  const sendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:3001/api/auth/request-otp", { email });

      showToast("OTP sent to your email", "info");
      setStep(2);
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to send OTP", "danger");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:3001/api/auth/verify-otp",
        { email, otp, password }
      );

      localStorage.setItem("token", res.data.token);
      await fetchUser();

      showToast("Account created successfully", "success");
      navigate("/dashboard");
    } catch (err) {
      showToast(
        err.response?.data?.message || "OTP verification failed",
        "danger"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <MainLayout center>
        <div className="container mt-5" style={{ maxWidth: 420 }}>
          <h3 className="mb-3">Create Account</h3>

          {step === 1 && (
            <form onSubmit={sendOtp}>
              <input
                className="form-control mb-3"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="btn btn-primary w-100">
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={verifyOtp}>
              <input
                className="form-control mb-3"
                placeholder="OTP"
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                disabled={loading}
              />
              <PasswordInput
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create Password"
                disabled={loading}
              />

              <button className="btn btn-success w-100" disabled={loading}>
                {loading ? "Verifying..." : "Verify & Register"}
              </button>
            </form>
          )}

          <p className="mt-3 text-center">
            Already registered? <Link to="/login">Login</Link>
          </p>
        </div>
      </MainLayout>
    </>
  );
};

export default Register;
