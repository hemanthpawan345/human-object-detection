import { useEffect, useRef, useState } from "react";
import MainLayout from "../components/layout/MainLayout";
import { useToast } from "../context/ToastContext";

const LiveDetection = () => {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const { showToast } = useToast();

  const [isRunning, setIsRunning] = useState(false);
  const [loading, setLoading] = useState(false);

  const startCamera = async () => {
    setLoading(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });

      // ✅ videoRef.current NOW EXISTS
      videoRef.current.srcObject = stream;
      streamRef.current = stream;

      setIsRunning(true);
    } catch (err) {
      console.error(err);
      showToast("Unable to access camera", "danger");
    } finally {
      setLoading(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setIsRunning(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <MainLayout showFooter={false} showProfile={false}>
      <div className="container mt-4 d-flex flex-column align-items-center">
        <h3 className="mb-4">Live Human Detection</h3>

        {/* LARGE VIDEO STAGE */}
        <div className="live-stage mb-4">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{ display: isRunning ? "block" : "none" }}
          />

          {!isRunning && (
            <span className="text-muted">Camera preview will appear here</span>
          )}

          {/* YOLO CANVAS OVERLAY (NEXT PHASE) */}
          {/* <canvas /> */}
        </div>

        {/* CONTROLS */}
        <div className="d-flex gap-3">
          {!isRunning ? (
            <button
              className="btn btn-primary px-4"
              onClick={startCamera}
              disabled={loading}
            >
              {loading ? "Starting..." : "Start Camera"}
            </button>
          ) : (
            <button className="btn btn-danger px-4" onClick={stopCamera}>
              Stop Camera
            </button>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default LiveDetection;
