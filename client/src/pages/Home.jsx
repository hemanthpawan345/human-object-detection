import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

const Home = () => {
  return (
    <>
      <Header title="Human Object Detection" showProfile={false} />

      <main className="center-page">
        <h1>Detect Humans Using AI</h1>
        <p>
          Upload images, videos, or use live camera feed to detect humans
          with bounding boxes.
        </p>

        <div className="action-row">
          <Link to="/register" className="primary-btn">Sign Up</Link>
          <Link to="/login" className="secondary-btn">Sign In</Link>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Home;
