import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { requestOtp, verifyOtp } from "../services/authService";

const Register = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // STEP 1 — Request OTP
  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      await requestOtp(email);
      setMessage("OTP sent to your email");
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP");
    }
  };

  // STEP 2 — Verify OTP + Create Password
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await verifyOtp({
        email,
        otp,
        password,
      });

      // Store JWT
      localStorage.setItem("token", res.data.token);

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "OTP verification failed");
    }
  };

  return (
    <main className="auth-page">
      <h1>Sign Up</h1>

      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}

      {step === 1 && (
        <form onSubmit={handleRequestOtp}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
          />

          <button className="primary-btn" type="submit">
            Send OTP
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleVerifyOtp}>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            required
            onChange={(e) => setOtp(e.target.value)}
          />

          <input
            type="password"
            placeholder="Create Password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="primary-btn" type="submit">
            Verify & Register
          </button>
        </form>
      )}

      <p>
        Already have an account? <Link to="/login">Sign In</Link>
      </p>
    </main>
  );
};

export default Register;
