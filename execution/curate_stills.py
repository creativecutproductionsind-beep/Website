import os
import cv2
import json
import glob

os.makedirs("assets/curated_gallery", exist_ok=True)

# Define list of curated photos with titles, categories, couples, locations, and orientation
gallery_items = [
    {
        "id": "item-1",
        "title": "A Royal Vow in Ivory & Gold",
        "category": "portraits",
        "category_label": "Bridal & Groom Portraits",
        "couple": "Aarav & Meera",
        "location": "The Grand Heritage Palace, Udaipur",
        "src": "assets/gallery/VN20251125_125851_rot_ccw.jpg",
        "aspect": "landscape",
        "description": "Groom gently holding the bride's henna-adorned hand in the palace corridor bathed in warm candlelight bokeh.",
        "featured": True
    },
    {
        "id": "item-2",
        "title": "Laughter & Street Food Romance",
        "category": "candid",
        "category_label": "Candid Moments",
        "couple": "Vikram & Simran",
        "location": "Old City Bazaars, Udaipur",
        "src": "assets/gallery/VN20251125_123018_50.jpg",
        "aspect": "portrait",
        "description": "Unscripted candid moment sharing evening snacks by a vintage auto-rickshaw, filled with genuine heartfelt laughter.",
        "featured": True
    },
    {
        "id": "item-3",
        "title": "Radiant Festive Mehendi Charm",
        "category": "portraits",
        "category_label": "Bridal & Groom Portraits",
        "couple": "Rohan & Diya",
        "location": "Heritage Lawns & Courtyard",
        "src": "assets/gallery/bride_orange_lehenga_rot.jpg",
        "aspect": "landscape",
        "description": "The bride twirling in her festive sunset orange attire against vibrant floral dreamcatcher backdrops.",
        "featured": True
    },
    {
        "id": "item-4",
        "title": "The Grand Smoked Entrance",
        "category": "ceremonies",
        "category_label": "Ceremony & Rituals",
        "couple": "Aarav & Meera",
        "location": "Palace Courtyard Entry",
        "src": "assets/gallery/couple_grand_entry_rot.jpg",
        "aspect": "landscape",
        "description": "Arm-in-arm royal arrival framed by vibrant colored smoke flares and cheering family celebration.",
        "featured": True
    },
    {
        "id": "item-5",
        "title": "Wings Over Lake Pichola",
        "category": "prewedding",
        "category_label": "Pre-Wedding Stories",
        "couple": "Vikram & Simran",
        "location": "Ambrai Ghat, Lake Pichola",
        "src": "extracted_media/thumbnails/VN20251125_123018.jpg",
        "aspect": "portrait",
        "description": "Pigeons taking flight in front of the couple along the serene Udaipur lakeside boulevard.",
        "featured": True
    },
    {
        "id": "item-6",
        "title": "Pure Celebration & Sangeet Beats",
        "category": "candid",
        "category_label": "Candid Moments",
        "couple": "Kabir & Ananya",
        "location": "Royal Banquet Hall",
        "src": "assets/gallery/celebration_dance_rot.jpg",
        "aspect": "landscape",
        "description": "High-octane energetic celebrations on the dance floor surrounded by family cheers.",
        "featured": True
    },
    {
        "id": "item-7",
        "title": "Rajasthan Scooter Soirée",
        "category": "prewedding",
        "category_label": "Pre-Wedding Stories",
        "couple": "Vikram & Simran",
        "location": "Haveli Streets, Rajasthan",
        "src": "assets/gallery/VN20251125_123018_frame1.jpg",
        "aspect": "portrait",
        "description": "Intimate candid conversation resting on a classic two-wheeler in the timeless alleys of Udaipur.",
        "featured": True
    },
    {
        "id": "item-8",
        "title": "Heritage Purple Saree Portrait",
        "category": "portraits",
        "category_label": "Bridal & Groom Portraits",
        "couple": "Pooja & Sameer",
        "location": "Studio Royal Atrium",
        "src": "assets/images/curated/bridal_jewelry_detail.jpg",
        "aspect": "portrait",
        "description": "Traditional Indian bridal portrait in handwoven zari saree with timeless antique silver embellishments.",
        "featured": False
    }
]

with open("assets/curated_gallery/gallery_manifest.json", "w") as f:
    json.dump(gallery_items, f, indent=2)

print(f"Manifest written with {len(gallery_items)} items!")
