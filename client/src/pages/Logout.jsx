import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useToast } from "../context/ToastContext";

const Logout = () => {
  const { setUser } = useUser();
  const { showToast } = useToast();

  useEffect(() => {
    localStorage.removeItem("token");
    setUser(null);
    showToast("Logged Out", "success");
  }, [setUser, showToast]);

  return <Navigate to="/" replace />;
};

export default Logout;
