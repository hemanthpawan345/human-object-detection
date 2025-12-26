import MainLayout from "../components/layout/MainLayout";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <>
      <MainLayout>
        <div className="container mt-5">
          <h2 className="mb-4">Welcome</h2>

          <div className="row g-4">
            <div className="col-md-6">
              <Link
                to="/detect/upload"
                className="card p-4 text-decoration-none"
              >
                <h5>Upload Image / Video</h5>
              </Link>
            </div>

            <div className="col-md-6">
              <Link to="/detect/live" className="card p-4 text-decoration-none">
                <h5>Live Detection</h5>
              </Link>
            </div>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default Dashboard;
