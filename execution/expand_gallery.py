import cv2
import os
import glob
import json

os.makedirs("assets/gallery_curated", exist_ok=True)

# Additional extraction from assets/videos
extra_tasks = [
    {
        "src": "assets/videos/VN20251125_125956.mp4",
        "out": "assets/gallery_curated/evening_ballroom_stroll.jpg",
        "transpose": True,
        "sec": 4,
        "title": "Evening Stroll in Royal Attire",
        "category": "portraits",
        "category_label": "Bridal & Groom Portraits",
        "couple": "Aarav & Meera",
        "location": "Lalit Laxmi Vilas Palace, Udaipur",
        "aspect": "landscape",
        "desc": "Intimate walk in grand embroidered sherwani and matching bridal couture."
    },
    {
        "src": "assets/videos/VN20251125_171244.mp4",
        "out": "assets/gallery_curated/twilight_serenade.jpg",
        "transpose": True,
        "sec": 5,
        "title": "Twilight Golden Hour Serenade",
        "category": "candid",
        "category_label": "Candid Moments",
        "couple": "Kabir & Ananya",
        "location": "Fateh Sagar Lake Promenade",
        "aspect": "landscape",
        "desc": "Warm golden hour glows accentuating heartfelt laughter and romance."
    },
    {
        "src": "assets/videos/VN20251125_130830.mp4",
        "out": "assets/gallery_curated/family_sangeet_cheers.jpg",
        "transpose": True,
        "sec": 6,
        "title": "Baraat Beats & Sangeet Euphoria",
        "category": "ceremonies",
        "category_label": "Ceremony & Rituals",
        "couple": "Rohan & Diya",
        "location": "Celebration Arena",
        "aspect": "landscape",
        "desc": "Energetic celebration with cousins and elders dancing to traditional dhol."
    },
    {
        "src": "assets/videos/VN20251125_131534.mp4",
        "out": "assets/gallery_curated/vibrant_haldi_hues.jpg",
        "transpose": True,
        "sec": 5,
        "title": "Sunshine Yellow Haldi Revelry",
        "category": "ceremonies",
        "category_label": "Ceremony & Rituals",
        "couple": "Aarav & Meera",
        "location": "Floral Courtyard Mandap",
        "aspect": "landscape",
        "desc": "Festive turmeric rituals surrounded by marigold petals and lively banter."
    },
    {
        "src": "assets/videos/VN20251125_172331.mp4",
        "out": "assets/gallery_curated/night_monument_prewedding.jpg",
        "transpose": True,
        "sec": 8,
        "title": "Illuminated Heritage Nocturne",
        "category": "prewedding",
        "category_label": "Pre-Wedding Stories",
        "couple": "Dev & Ishita",
        "location": "City Palace Illumination, Udaipur",
        "aspect": "landscape",
        "desc": "Cinematic night photography against historic stone arches and regal lamps."
    },
    {
        "src": "assets/videos/VN20251126_163908.mp4",
        "out": "assets/gallery_curated/reception_varmala_grace.jpg",
        "transpose": True,
        "sec": 7,
        "title": "Sacred Varmala Moments",
        "category": "ceremonies",
        "category_label": "Ceremony & Rituals",
        "couple": "Arjun & Tara",
        "location": "Mandap Stage",
        "aspect": "landscape",
        "desc": "Exchange of fresh rose and mogra garlands amidst a shower of petals."
    }
]

for t in extra_tasks:
    if os.path.exists(t["src"]):
        cap = cv2.VideoCapture(t["src"])
        fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(fps * t["sec"]))
        ret, frame = cap.read()
        if ret:
            if t["transpose"]:
                frame = cv2.rotate(frame, cv2.ROTATE_90_COUNTERCLOCKWISE)
            cv2.imwrite(t["out"], frame)
            print(f"Extracted: {t['out']}")
        cap.release()

print("All extra stills extracted!")
