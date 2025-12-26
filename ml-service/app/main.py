from fastapi import FastAPI, UploadFile, File
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from io import BytesIO
from PIL import Image, ImageOps
import numpy as np
import cv2
from fastapi.responses import FileResponse
import tempfile
import subprocess
import os

from app.yolo import detect_humans
from app.utils import draw_boxes

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/detect/image")
async def detect_image(file: UploadFile = File(...)):
    print("🔥 RGB FIX VERSION RUNNING")

    image_bytes = await file.read()

    # Load & normalize orientation
    image = Image.open(BytesIO(image_bytes))
    image = ImageOps.exif_transpose(image).convert("RGB")

    # Convert RGB → BGR for OpenCV / YOLO
    image_bgr = cv2.cvtColor(np.array(image), cv2.COLOR_RGB2BGR)

    # Detect
    results = detect_humans(image_bgr)

    # Draw boxes (still BGR)
    annotated_bgr = draw_boxes(image_bgr, results)

    # Convert BGR → RGB
    annotated_rgb = cv2.cvtColor(annotated_bgr, cv2.COLOR_BGR2RGB)

    # 🔥 USE PIL FOR OUTPUT (NO COLOR ISSUES)
    output_image = Image.fromarray(annotated_rgb)
    buffer = BytesIO()
    output_image.save(buffer, format="PNG")
    buffer.seek(0)

    return StreamingResponse(buffer, media_type="image/png")




@app.post("/detect/video")
async def detect_video(file: UploadFile = File(...)):
    print("🎥 VIDEO DETECTION RUNNING")

    # Save uploaded video
    with tempfile.NamedTemporaryFile(delete=False, suffix=".mp4") as temp_in:
        temp_in.write(await file.read())
        input_path = temp_in.name

    # Output paths
    raw_output = input_path.replace(".mp4", "_raw.mp4")
    final_output = input_path.replace(".mp4", "_final.mp4")

    cap = cv2.VideoCapture(input_path)
    if not cap.isOpened():
        raise RuntimeError("Cannot open video")

    fps = cap.get(cv2.CAP_PROP_FPS)
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    fourcc = cv2.VideoWriter_fourcc(*"mp4v")
    out = cv2.VideoWriter(raw_output, fourcc, fps, (width, height))

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        results = detect_humans(frame)
        annotated = draw_boxes(frame, results)
        out.write(annotated)

    cap.release()
    out.release()

    # Re-encode with FFmpeg (browser-compatible)
    subprocess.run([
        "ffmpeg",
        "-y",
        "-i", raw_output,
        "-vcodec", "libx264",
        "-pix_fmt", "yuv420p",
        final_output
    ], check=True)

    return FileResponse(
        final_output,
        media_type="video/mp4",
        filename="annotated_video.mp4"
    )
