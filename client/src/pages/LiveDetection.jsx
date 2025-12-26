import { useEffect, useRef, useState, useCallback } from "react";
import { useToast } from "../context/ToastContext";
import MainLayout from "../components/layout/MainLayout";

const YOLO_API = process.env.REACT_APP_YOLO_API_URL;

const LiveDetection = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const intervalRef = useRef(null);

  const [isDetecting, setIsDetecting] = useState(false);
  const [cameraStarted, setCameraStarted] = useState(false);
  const { showToast } = useToast();

  const stopCamera = () => {
    if (!videoRef.current) return;

    const stream = videoRef.current.srcObject;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }

    videoRef.current.srcObject = null;
  };

  const detectFrame = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;

    // 🚨 IMPORTANT GUARD
    if (video.videoWidth === 0 || video.videoHeight === 0) {
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(async (blob) => {
      if (!blob) return; // 🚨 SAFETY CHECK

      const formData = new FormData();
      formData.append("file", blob, "frame.jpg");

      try {
        const res = await fetch(`${YOLO_API}/detect/image`, {
          method: "POST",
          body: formData,
        });

        const imgBlob = await res.blob();
        const img = new Image();
        img.src = URL.createObjectURL(imgBlob);

        img.onload = () => {
          const overlay = canvasRef.current;
          if (!overlay) return;

          overlay.width = img.width;
          overlay.height = img.height;

          const octx = overlay.getContext("2d");
          octx.clearRect(0, 0, overlay.width, overlay.height);
          octx.drawImage(img, 0, 0);
        };
      } catch (err) {
        console.error("Live detection error", err);
      }
    }, "image/jpeg");
  };

  // Start detection loop
  const startDetection = () => {
    setCameraStarted(true);
    setIsDetecting(true);
  };

  const stopDetection = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    stopCamera();
    setIsDetecting(false);
    setCameraStarted(false);
  }, []);

  // Cleanup
  useEffect(() => {
    if (!cameraStarted || !videoRef.current) return;

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "user",
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });

        videoRef.current.srcObject = stream;
        await videoRef.current.play();

        intervalRef.current = setInterval(detectFrame, 700);
      } catch (err) {
        showToast("Camera access denied", "danger");
        setCameraStarted(false);
        setIsDetecting(false);
      }
    };

    startCamera();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [cameraStarted, showToast]);

  return (
    <>
      <MainLayout showFooter={false} showProfile={false}>
        <div className="live-container">
          <h2 className="mb-3">Live Human Detection</h2>

          <div className="video-wrapper">
            {cameraStarted ? (
              <>
                <video
                  ref={videoRef}
                  className="live-video"
                  muted
                  playsInline
                />
                <canvas ref={canvasRef} className="live-canvas" />
              </>
            ) : (
              <div className="live-placeholder">
                <span>Live preview will appear here</span>
              </div>
            )}
          </div>

          <div className="mt-3">
            {!isDetecting ? (
              <button className="btn btn-success me-2" onClick={startDetection}>
                Start Detection
              </button>
            ) : (
              <button className="btn btn-danger" onClick={stopDetection}>
                Stop Detection
              </button>
            )}
          </div>
        </div>
      </MainLayout>
    </>
  );
};

export default LiveDetection;
