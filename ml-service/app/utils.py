import cv2
import numpy as np

def draw_boxes(image, results):
    h, w = image.shape[:2]

    # Dynamic scaling (works for image + video)
    thickness = max(2, int(min(h, w) * 0.004))
    font_scale = min(h, w) * 0.001
    font_thickness = max(1, thickness - 1)

    boxes = results[0].boxes

    if boxes is None:
        return image

    xyxy = boxes.xyxy.cpu().numpy()
    confs = boxes.conf.cpu().numpy()
    classes = boxes.cls.cpu().numpy()

    for (x1, y1, x2, y2), conf, cls in zip(xyxy, confs, classes):
        if int(cls) != 0:  # 0 = person in COCO
            continue

        label = f"Person {conf:.2f}"

        x1, y1, x2, y2 = map(int, [x1, y1, x2, y2])

        # Bounding box
        cv2.rectangle(
            image,
            (x1, y1),
            (x2, y2),
            (0, 255, 0),
            thickness
        )

        # Text size
        (tw, th), _ = cv2.getTextSize(
            label,
            cv2.FONT_HERSHEY_SIMPLEX,
            font_scale,
            font_thickness
        )

        # Label background
        cv2.rectangle(
            image,
            (x1, y1 - th - 8),
            (x1 + tw + 6, y1),
            (0, 255, 0),
            -1
        )

        # Text
        cv2.putText(
            image,
            label,
            (x1 + 3, y1 - 4),
            cv2.FONT_HERSHEY_SIMPLEX,
            font_scale,
            (0, 0, 0),
            font_thickness,
            cv2.LINE_AA
        )

    return image
