import { useNavigate } from "react-router-dom";

const UploadSelect = () => {
  const navigate = useNavigate();

  return (
    <main className="center-page">
      <h1>Select Upload Type</h1>

      <div className="card-row">
        <div className="card" onClick={() => navigate("/detect/image")}>
          Image Upload
        </div>

        <div className="card" onClick={() => navigate("/detect/video")}>
          Video Upload
        </div>
      </div>
    </main>
  );
};

export default UploadSelect;
