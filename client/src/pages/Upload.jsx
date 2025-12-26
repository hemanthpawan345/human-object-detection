import { useState, useEffect } from "react";
import MainLayout from "../components/layout/MainLayout";
import { useToast } from "../context/ToastContext";

const Upload = () => {
  const { showToast } = useToast();

  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileType, setFileType] = useState(null);
  const [detecting, setDetecting] = useState(false);

  // Cleanup object URL
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    if (
      !selected.type.startsWith("image") &&
      !selected.type.startsWith("video")
    ) {
      showToast("Please upload an image or video", "danger");
      return;
    }

    setFile(selected);
    setFileType(selected.type.startsWith("image") ? "image" : "video");
    setPreviewUrl(URL.createObjectURL(selected));
  };

  const handleDetect = () => {
    if (!file) {
      showToast("No file selected", "warning");
      return;
    }

    setDetecting(true);

    // 🔌 Backend hook will go here
    setTimeout(() => {
      setDetecting(false);
      showToast("Detection completed (mock)", "success");
    }, 1500);
  };

  return (
    <MainLayout showFooter={false} showProfile={false}>
      <div className="container mt-4">
        <h3 className="mb-4">Upload Image or Video</h3>

        {/* FILE INPUT */}
        <div className="mb-4">
          <input
            type="file"
            className="form-control"
            accept="image/*,video/*"
            onChange={handleFileChange}
          />
        </div>

        {/* PREVIEW + OUTPUT */}
        {file && (
          <div className="row g-4">
            {/* INPUT PREVIEW */}
            <div className="col-md-6 d-flex flex-column align-items-center">
              <h6 className="mb-2">Input</h6>

              <div className="detect-frame">
                {fileType === "image" && (
                  <img src={previewUrl} alt="input preview" />
                )}

                {fileType === "video" && <video src={previewUrl} controls />}
              </div>
            </div>

            {/* OUTPUT PREVIEW */}
            <div className="col-md-6 d-flex flex-column align-items-center">
              <h6 className="mb-2">Output</h6>

              <div className="detect-frame text-muted">
                {detecting
                  ? "Detecting humans..."
                  : "Annotated output will appear here"}
              </div>
            </div>
          </div>
        )}

        {/* ACTION BUTTON */}
        {file && (
          <div className="mt-4">
            <button
              className="btn btn-primary"
              onClick={handleDetect}
              disabled={detecting}
            >
              {detecting ? "Detecting..." : "Detect Humans"}
            </button>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Upload;
