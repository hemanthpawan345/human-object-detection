import Header from "../components/layout/Header";
import { useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <>
      <Header title="Dashboard" showProfile={true} />

      <main className="center-page">
        <h1>Welcome</h1>

        <div className="card-row">
          <div className="card" onClick={() => navigate("/detect/upload")}>
            Upload Image / Video
          </div>

          <div className="card" onClick={() => navigate("/detect/live")}>
            Live Detection
          </div>
        </div>

        <button className="secondary-btn"
          onClick={() => {
            logout();
            navigate("/login");
          }}>
          Logout
        </button>
      </main>
    </>
  );
};

export default Dashboard;
