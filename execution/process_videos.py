import os
import subprocess
import glob
import cv2

FFMPEG = r"C:\Users\1107s\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0-full_build\bin\ffmpeg.exe"

os.makedirs("assets/web_media/videos", exist_ok=True)
os.makedirs("assets/web_media/posters", exist_ok=True)
os.makedirs("assets/curated_gallery", exist_ok=True)

tasks = [
    {
        "src": "assets/videos/VN20251125_125116.mp4",
        "out": "assets/web_media/videos/film_grand_entry.mp4",
        "poster": "assets/web_media/posters/poster_grand_entry.jpg",
        "transpose": True,
        "duration": "18",
        "title": "The Royal Entrance & Celebration",
        "couple": "Aarav & Meera",
        "category": "Cinematic Films",
        "type": "horizontal"
    },
    {
        "src": "assets/videos/VN20251125_130459.mp4",
        "out": "assets/web_media/videos/film_celebration_energy.mp4",
        "poster": "assets/web_media/posters/poster_celebration.jpg",
        "transpose": True,
        "duration": "18",
        "title": "Sangeet Beats & Family Joy",
        "couple": "Kabir & Ananya",
        "category": "Ceremony Highlights",
        "type": "horizontal"
    },
    {
        "src": "assets/videos/VN20251125_130656.mp4",
        "out": "assets/web_media/videos/film_bridal_elegance.mp4",
        "poster": "assets/web_media/posters/poster_bridal.jpg",
        "transpose": True,
        "duration": "18",
        "title": "Festive Radiance & Mehendi Charm",
        "couple": "Rohan & Diya",
        "category": "Bridal Portraits",
        "type": "horizontal"
    },
    {
        "src": "assets/videos/VN20251125_123018.mp4",
        "out": "assets/web_media/videos/reel_udaipur_romance.mp4",
        "poster": "assets/web_media/posters/poster_udaipur.jpg",
        "transpose": False,
        "duration": "18",
        "title": "Udaipur Lakeside Love & Street Food",
        "couple": "Vikram & Simran",
        "category": "Pre-Wedding Reels",
        "type": "vertical"
    },
    {
        "src": "assets/videos/VN20251125_124223.mp4",
        "out": "assets/web_media/videos/reel_monsoon_vibes.mp4",
        "poster": "assets/web_media/posters/poster_monsoon.jpg",
        "transpose": False,
        "duration": "18",
        "title": "Misty Windows & Whispered Promises",
        "couple": "Dev & Ishita",
        "category": "Instagram Reels",
        "type": "vertical"
    },
    {
        "src": "assets/videos/VN20251125_132044.mp4",
        "out": "assets/web_media/videos/reel_golden_hour.mp4",
        "poster": "assets/web_media/posters/poster_golden.jpg",
        "transpose": False,
        "duration": "18",
        "title": "Sunset Heritage & Stolen Glances",
        "couple": "Arjun & Tara",
        "category": "Social Media Teasers",
        "type": "vertical"
    }
]

for t in tasks:
    if os.path.exists(t["src"]):
        print(f"Encoding {t['title']}...")
        vf = "transpose=2,scale=1280:720" if t["transpose"] else "scale=720:1280"
        cmd_v = [
            FFMPEG, "-y", "-ss", "1", "-t", t["duration"], "-i", t["src"],
            "-vf", vf, "-c:v", "libx264", "-crf", "24", "-preset", "fast",
            "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", t["out"]
        ]
        subprocess.run(cmd_v, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)

        vf_poster = "transpose=2" if t["transpose"] else "null"
        cmd_p = [
            FFMPEG, "-y", "-ss", "3", "-i", t["src"],
            "-vf", vf_poster, "-vframes", "1", "-q:v", "2", t["poster"]
        ]
        subprocess.run(cmd_p, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        sz_mb = os.path.getsize(t["out"]) / (1024 * 1024)
        print(f"Created {t['out']} ({sz_mb:.2f} MB)")

print("Processing complete!")
