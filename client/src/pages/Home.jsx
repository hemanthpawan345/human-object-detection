import { Link } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";

const Home = () => {
  return (
    <>
      <MainLayout center>
        <div className="container text-center mt-5">
          <h1>Detect Humans Using AI</h1>
          <p className="text-muted">
            Upload images, videos, or use live camera feed.
          </p>

          <div className="d-flex justify-content-center gap-3 mt-4">
            <Link to="/register" className="btn btn-primary btn-lg">
              Sign Up
            </Link>
            <Link to="/login" className="btn btn-outline-secondary btn-lg">
              Sign In
            </Link>
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default Home;
