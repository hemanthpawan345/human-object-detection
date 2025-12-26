from ultralytics import YOLO

# Load model ONCE at startup
model = YOLO("yolov8n.pt")  # nano model (fast, good for demo)

def detect_humans(image):
    """
    Runs YOLO detection and returns results
    """
    results = model(image, classes=[0])  # class 0 = person
    return results
