import { useState, useEffect } from "react";
import MainLayout from "../components/layout/MainLayout";
import { useToast } from "../context/ToastContext";
import axios from "axios";

const YOLO_API = process.env.REACT_APP_YOLO_API_URL;

const Upload = () => {
  const { showToast } = useToast();

  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [outputUrl, setOutputUrl] = useState(null);
  const [detecting, setDetecting] = useState(false);

  // Cleanup object URLs
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (outputUrl) URL.revokeObjectURL(outputUrl);
    };
  }, [previewUrl, outputUrl]);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    const isImage = selected.type.startsWith("image");
    const isVideo = selected.type === "video/mp4";

    if (!isImage && !isVideo) {
      showToast("Only image or MP4 video files are supported", "warning");
      return;
    }

    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setOutputUrl(null);
  };

  const handleDetect = async () => {
    if (!file) return;

    setDetecting(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const isImage = file.type.startsWith("image");
      const endpoint = isImage ? "image" : "video";

      const response = await axios.post(
        `${YOLO_API}/detect/${endpoint}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          responseType: "blob",
        }
      );

      const blobType = isImage ? "image/png" : "video/mp4";

      const outputBlob = new Blob([response.data], {
        type: blobType,
      });

      setOutputUrl(URL.createObjectURL(outputBlob));
      showToast("Detection completed", "success");
    } catch (err) {
      console.error(err);
      showToast("Detection failed", "danger");
    } finally {
      setDetecting(false);
    }
  };

  return (
    <MainLayout showFooter={false} showProfile={false}>
      <div className="container mt-4">
        <h3 className="mb-4">Upload Image (Human Detection)</h3>

        {/* FILE INPUT */}
        <div className="mb-4">
          <input
            type="file"
            className="form-control"
            accept="image/*,video/mp4"
            onChange={handleFileChange}
          />
        </div>

        {/* PREVIEW + OUTPUT */}
        {file && (
          <div className="row g-4 mt-3">
            {/* INPUT */}
            <div className="col-md-6">
              <h6 className="text-center mb-2">Input</h6>
              <div className="detect-frame preview-container">
                {file.type.startsWith("image") ? (
                  <img
                    src={previewUrl}
                    alt="input preview"
                    className="preview-media"
                  />
                ) : (
                  <video src={previewUrl} controls className="preview-media" />
                )}
              </div>
            </div>

            {/* OUTPUT */}
            <div className="col-md-6">
              <h6 className="text-center mb-2">Output</h6>
              <div className="detect-frame preview-container">
                {outputUrl ? (
                  file.type.startsWith("image") ? (
                    <img
                      src={outputUrl}
                      alt="annotated output"
                      className="output-media"
                    />
                  ) : (
                    <video src={outputUrl} controls className="output-media" />
                  )
                ) : (
                  <div className="placeholder-text">
                    {detecting
                      ? "Detecting humans..."
                      : "Annotated output will appear here"}
                  </div>
                )}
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
