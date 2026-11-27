// Wedding Collections, Studio Data, and Curated Reviews for Creative Cut Media

export const STUDIO_INFO = {
  name: "Creative Cut Media",
  shortName: "Creative Cut",
  tagline: "Let's Make Your Wedding Timeless.",
  subtagline: "Your memories deserve more than just photographs.",
  experienceYears: 8,
  weddingsCovered: "250+",
  citiesTravelled: "14+",
  rating: "4.98",
  phone: "+91 6375036989",
  phoneDisplay: "+91 63750 36989",
  whatsapp: "916375036989",
  email: "hr.creativecut@gmail.com",
  instagram: "@creativecutmedia",
  logoUrl: "assets/brand/creative_cut_media_logo.png",
  location: "Udaipur & Mumbai • Available Worldwide"
};

export const PACKAGES = [
  {
    id: "essential",
    number: "01",
    name: "Essential Collection",
    price: 125000,
    priceDisplay: "₹1,25,000",
    subtitle: "Perfect for intimate weddings and smaller celebrations.",
    badge: "Intimate Weddings",
    popular: false,
    coverage: [
      "1–2 Main Wedding Functions",
      "Professional Photography & Cinematography",
      "Candid & Traditional Coverage"
    ],
    deliverables: [
      "1 Cinematic Wedding Highlight Film (3–5 Minutes)",
      "1 Full Wedding Documentary Film (20–35 Minutes)",
      "200–250 Professionally Edited Photographs",
      "4–5 Instagram Reels / Vertical Teasers",
      "Digital Delivery of Final Photos & Videos"
    ],
    crewDetails: "2 Key Photographers & Cinematographers",
    revisions: "Up to 2 rounds of film revisions included"
  },
  {
    id: "signature",
    number: "02",
    name: "Signature Collection",
    price: 200000,
    priceDisplay: "₹2,00,000",
    subtitle: "Our most popular collection for beautiful multi-day weddings.",
    badge: "Most Popular",
    popular: true,
    coverage: [
      "Up to 3 Wedding Functions",
      "Multi-Camera Photography & Cinematography",
      "Dedicated Candid & Traditional Coverage"
    ],
    deliverables: [
      "1 Cinematic Wedding Film (5–7 Minutes)",
      "1 Full Event Documentary (40–60 Minutes)",
      "400–500 Professionally Edited Photographs",
      "8–10 Instagram Reels / Social Media Teasers",
      "Raw Footage Backup",
      "Digital Delivery of Final Photos & Videos"
    ],
    crewDetails: "3-4 Multi-Camera Crew (Candid + Traditional)",
    revisions: "Up to 2 rounds of film revisions included"
  },
  {
    id: "royal",
    number: "03",
    name: "Royal Collection",
    price: 300000,
    priceDisplay: "₹3,00,000",
    subtitle: "An exclusive experience for grand weddings and elaborate celebrations.",
    badge: "Grand Celebrations",
    popular: false,
    coverage: [
      "Up to 4 Wedding Functions",
      "Pre-Wedding Shoot Coverage",
      "Extended Multi-Camera Coverage",
      "Additional Photography & Cinematography Crew"
    ],
    deliverables: [
      "1 Flagship Cinematic Wedding Film (7–10 Minutes)",
      "1 Full Ceremony Film (60–90 Minutes)",
      "700+ Professionally Edited Photographs",
      "12–15 Premium Instagram Reels",
      "Same-Day / Next-Day Wedding Teaser",
      "Complete Raw Footage Archive",
      "Digital Delivery of Final Photos & Videos"
    ],
    crewDetails: "Full Master Crew + Dedicated Drone Specialist",
    revisions: "Up to 2 rounds of film revisions included"
  }
];

export const PAYMENT_TERMS = [
  {
    percent: "50%",
    stage: "Advance at Booking",
    desc: "Locks your wedding dates exclusively on our master production calendar."
  },
  {
    percent: "30%",
    stage: "During / Shoot Completion",
    desc: "Settled on the final day of shoot before post-production commences."
  },
  {
    percent: "20%",
    stage: "Before Final Delivery",
    desc: "Due after color grading preview and final approval before master delivery."
  }
];

export const IMPORTANT_NOTES = [
  "Additional wedding functions can be seamlessly added at customized pricing.",
  "Outstation travel, flight fares, and guest accommodation are chargeable separately.",
  "Drone aerial coverage and specialty gimbal equipment are subject to venue permissions and availability.",
  "Each final wedding film includes up to 2 rounds of revisions for music pacing and color nuances.",
  "Additional editing requests beyond included revisions are charged separately.",
  "Delivery timelines for teasers (48–72 hrs), highlight films, and master documentary will be confirmed at the time of booking."
];

export const FEATURED_VIDEOS = [
  {
    id: "vid-1",
    title: "The Royal Entrance & Celebration",
    type: "film",
    aspect: "16:9",
    couple: "Aarav & Meera",
    location: "Heritage Courtyard, Udaipur",
    duration: "Cinematic Film Highlight",
    videoSrc: "assets/web_media/videos/film_grand_entry.mp4",
    posterSrc: "assets/web_media/posters/poster_grand_entry.jpg",
    tags: ["Royal Entry", "Smoke Flares", "Festive Dancing"]
  },
  {
    id: "vid-2",
    title: "Sangeet Beats & Family Euphoria",
    type: "film",
    aspect: "16:9",
    couple: "Kabir & Ananya",
    location: "Royal Ballroom",
    duration: "Ceremony Film",
    videoSrc: "assets/web_media/videos/film_celebration_energy.mp4",
    posterSrc: "assets/web_media/posters/poster_celebration.jpg",
    tags: ["Sangeet Night", "Family Joy", "Dhol Beats"]
  },
  {
    id: "vid-3",
    title: "Udaipur Lakeside Love & Street Laughter",
    type: "reel",
    aspect: "9:16",
    couple: "Vikram & Simran",
    location: "Lake Pichola & Old City",
    duration: "Instagram Reel Teaser",
    videoSrc: "assets/web_media/videos/reel_udaipur_romance.mp4",
    posterSrc: "assets/web_media/posters/poster_udaipur.jpg",
    tags: ["Pre-Wedding", "Lake Pichola", "Candid Moments"]
  },
  {
    id: "vid-4",
    title: "Misty Windows & Whispered Promises",
    type: "film",
    aspect: "16:9",
    couple: "Dev & Ishita",
    location: "Rainy Roadtrip",
    duration: "Cinematic Film Highlight",
    videoSrc: "assets/web_media/videos/reel_monsoon_vibes.mp4",
    posterSrc: "assets/web_media/posters/poster_monsoon.jpg",
    tags: ["Moody Cinema", "Monsoon Romance", "4K Wedding Film"]
  },
  {
    id: "vid-5",
    title: "Golden Hour Heritage Sunset",
    type: "film",
    aspect: "16:9",
    couple: "Arjun & Tara",
    location: "Sunset Point Haveli",
    duration: "Heritage Wedding Film",
    videoSrc: "assets/web_media/videos/reel_golden_hour.mp4",
    posterSrc: "assets/web_media/posters/poster_golden.jpg",
    tags: ["Sunset Glow", "Haveli Architecture", "Cinematic Film"]
  }
];

export const GALLERY_ITEMS = [
  {
    id: "photo-1",
    title: "A Royal Vow in Ivory & Gold",
    category: "portraits",
    couple: "Aarav & Meera",
    location: "Grand Palace Corridor, Udaipur",
    src: "assets/gallery/VN20251125_125851_rot_ccw.jpg",
    aspect: "horizontal",
    desc: "Groom in embroidered sherwani gently clasping the bride's hennaed hands amidst warm candlelight bokeh.",
    badge: "Master Portrait"
  },
  {
    id: "photo-2",
    title: "Laughter & Street Food Romance",
    category: "candid",
    couple: "Vikram & Simran",
    location: "Old City Bazaars, Udaipur",
    src: "assets/gallery/VN20251125_123018_50.jpg",
    aspect: "vertical",
    desc: "Unscripted candid moment sharing evening snacks by a vintage auto-rickshaw, filled with genuine heartfelt laughter.",
    badge: "Candid Emotion"
  },
  {
    id: "photo-3",
    title: "Radiant Festive Mehendi Charm",
    category: "portraits",
    couple: "Rohan & Diya",
    location: "Heritage Lawns & Courtyard",
    src: "assets/gallery/bride_orange_lehenga_rot.jpg",
    aspect: "horizontal",
    desc: "The bride twirling in her festive sunset orange attire against vibrant floral dreamcatcher backdrops.",
    badge: "Bridal Glow"
  },
  {
    id: "photo-4",
    title: "The Grand Colored Smoke Entry",
    category: "ceremonies",
    couple: "Aarav & Meera",
    location: "Palace Courtyard Entry",
    src: "assets/gallery/couple_grand_entry_rot.jpg",
    aspect: "horizontal",
    desc: "Arm-in-arm royal arrival framed by vibrant colored smoke flares and cheering family celebration.",
    badge: "Grand Entrance"
  },
  {
    id: "photo-5",
    title: "Wings Over Lake Pichola",
    category: "prewedding",
    couple: "Vikram & Simran",
    location: "Ambrai Ghat, Lake Pichola",
    src: "assets/thumbnails/VN20251125_123018.jpg",
    aspect: "vertical",
    desc: "Pigeons taking flight in front of the couple along the serene Udaipur lakeside boulevard.",
    badge: "Lakeside Story"
  },
  {
    id: "photo-6",
    title: "Pure Sangeet Dance Euphoria",
    category: "candid",
    couple: "Kabir & Ananya",
    location: "Royal Banquet Hall",
    src: "assets/gallery/celebration_dance_rot.jpg",
    aspect: "horizontal",
    desc: "High-octane energetic celebrations on the dance floor surrounded by family cheers.",
    badge: "Dance Floor Energy"
  },
  {
    id: "photo-7",
    title: "Rajasthan Heritage Scooter Stroll",
    category: "prewedding",
    couple: "Vikram & Simran",
    location: "Haveli Streets, Rajasthan",
    src: "assets/gallery/VN20251125_123018_frame1.jpg",
    aspect: "vertical",
    desc: "Intimate candid conversation resting on a classic two-wheeler in the timeless alleys of Udaipur.",
    badge: "Haveli Nostalgia"
  },
  {
    id: "photo-8",
    title: "Cinematic Neon Groom Silhouette",
    category: "portraits",
    couple: "Aarav & Meera",
    location: "Modern Sangeet Stage",
    src: "assets/gallery_curated/evening_ballroom_stroll.jpg",
    aspect: "horizontal",
    desc: "Moody editorial groom portrait in magenta and teal neon rim lighting.",
    badge: "Cinematic Mood"
  },
  {
    id: "photo-9",
    title: "Vintage Super 8 Varmala Grace",
    category: "ceremonies",
    couple: "Rohan & Diya",
    location: "Palace Mandap",
    src: "assets/gallery_curated/family_sangeet_cheers.jpg",
    aspect: "horizontal",
    desc: "Timeless nostalgic film aesthetic capturing the couple adorned in royal varmala garlands.",
    badge: "Vintage Film"
  },
  {
    id: "photo-10",
    title: "Handcrafted Zari Bridal Heirloom",
    category: "portraits",
    couple: "Pooja & Sameer",
    location: "Royal Heritage Suite",
    src: "assets/images/curated/bridal_jewelry_detail.jpg",
    aspect: "vertical",
    desc: "Traditional Indian bridal portrait in rich royal purple and gold zari weave.",
    badge: "Heirloom Weave"
  },
  {
    id: "photo-11",
    title: "Golden Hour Sangeet Glow",
    category: "candid",
    couple: "Nikhil & Shreya",
    location: "Indore Heritage Lawns",
    src: "assets/gallery/VN20251125_124223_frame1.jpg",
    aspect: "horizontal",
    desc: "Warm evening lights illuminating heartfelt family embraces and joyful Sangeet laughter.",
    badge: "Evening Magic"
  },
  {
    id: "photo-12",
    title: "Sacred Pheras & Firelight",
    category: "ceremonies",
    couple: "Siddharth & Kriti",
    location: "Royal Palace Mandap",
    src: "assets/gallery/VN20251125_125116_frame1.jpg",
    aspect: "horizontal",
    desc: "Sacred wedding vows framed by glowing ceremonial firelight and floral mandap drapes.",
    badge: "Sacred Vows"
  },
  {
    id: "photo-13",
    title: "Royal Bridal Veil & Grace",
    category: "portraits",
    couple: "Devika & Harsh",
    location: "Heritage Courtyard",
    src: "assets/gallery/VN20251125_130331_frame4.jpg",
    aspect: "horizontal",
    desc: "Poised bridal portrait capturing intricate embroidery and serene pre-ceremony anticipation.",
    badge: "Bridal Editorial"
  },
  {
    id: "photo-14",
    title: "Baraat Dhol & Celebrations",
    category: "ceremonies",
    couple: "Manav & Riya",
    location: "Grand Courtyard Entry",
    src: "assets/gallery/VN20251125_132852_frame2.jpg",
    aspect: "horizontal",
    desc: "High-energy Baraat procession bursting with confetti, dhol rhythms, and ecstatic dancing.",
    badge: "Baraat Energy"
  },
  {
    id: "photo-15",
    title: "Intimate Sunset Embrace",
    category: "prewedding",
    couple: "Arjun & Tara",
    location: "Sunset Point Haveli",
    src: "assets/gallery/VN20251125_172331_frame4.jpg",
    aspect: "horizontal",
    desc: "Quiet golden-hour pre-wedding moment framed against timeless Rajasthani sandstone arches.",
    badge: "Golden Hour"
  },
  {
    id: "photo-16",
    title: "Haldi Marigold Shower",
    category: "candid",
    couple: "Karan & Tanya",
    location: "Poolside Pavilion",
    src: "assets/gallery/VN20251125_132044_frame2.jpg",
    aspect: "horizontal",
    desc: "Vibrant marigold petals raining down amid spontaneous laughter during the morning Haldi.",
    badge: "Haldi Joy"
  }
];

// 32+ Handcrafted Reviews in English, Hindi (हिंदी), and Hinglish
export const TESTIMONIALS = [
  // --- ENGLISH REVIEWS ---
  {
    id: "rev-1",
    lang: "en",
    couple: "Aarav & Meera Singhania",
    weddingType: "3-Day Royal Udaipur Destination Wedding",
    location: "The Leela Palace, Udaipur",
    text: "Choosing Creative Cut Media was the single best decision we made for our Udaipur wedding. When we first watched our 4K highlight film, my mother and grandmother were in happy tears. The attention to unposed candid glances and the sunset colors at Lake Pichola were breathtaking.",
    rating: 5,
    package: "Royal Collection",
    date: "November 2025"
  },
  {
    id: "rev-2",
    lang: "en",
    couple: "Vikram & Simran Sethi",
    weddingType: "Lakeside Pre-Wedding & Heritage Nuptials",
    location: "Jaipur, Rajasthan",
    text: "Their eye for candid frames is unmatched! They never forced us into awkward stiff poses. The street food laughter shots and our teaser reel went viral among our friends. Every single frame looks like a high-fashion editorial magazine spread.",
    rating: 5,
    package: "Signature Collection",
    date: "October 2025"
  },
  {
    id: "rev-3",
    lang: "en",
    couple: "Kabir & Dr. Ananya Mathur",
    weddingType: "Grand Heritage Palace Celebration",
    location: "Umaid Bhawan Palace, Jodhpur",
    text: "From our initial consultation to receiving the master hard drive archive, the team displayed flawless punctuality and discretion. During the emotional Bidai, they captured raw tears without blinding anyone with harsh lights. Truly world-class cinematography.",
    rating: 5,
    package: "Royal Collection",
    date: "December 2025"
  },
  {
    id: "rev-4",
    lang: "en",
    couple: "Rohan & Diya Kapoor",
    weddingType: "Intimate Hillside Heritage Nuptials",
    location: "JW Marriott, Mussoorie",
    text: "We had an intimate 80-guest wedding in the hills, and Creative Cut Media captured the warmth and soul of every guest. The documentary film was edited so sensitively, capturing every laughter and acoustic guitar tune. 10/10 recommend!",
    rating: 5,
    package: "Essential Collection",
    date: "September 2025"
  },
  {
    id: "rev-5",
    lang: "en",
    couple: "Arjun & Tara Mehta",
    weddingType: "Sunset Beach Wedding",
    location: "South Goa",
    text: "The drone aerial footage over the Goan coastline during our sunset pheras was pure magic! They delivered our Instagram teaser within 48 hours while we were still on our flight. Outstanding turnaround and color grading!",
    rating: 5,
    package: "Signature Collection",
    date: "January 2026"
  },
  {
    id: "rev-6",
    lang: "en",
    couple: "Dev & Ishita Saxena",
    weddingType: "Royal Courtyard Wedding",
    location: "Neemrana Fort Palace",
    text: "Exceptional artistry. The sound design in our wedding film—blending live shehnai with modern ambient strings—gives goosebumps every time we watch it. If you want your wedding to look like a Sanjay Leela Bhansali film, book Creative Cut Media.",
    rating: 5,
    package: "Signature Collection",
    date: "August 2025"
  },
  {
    id: "rev-7",
    lang: "en",
    couple: "Sameer & Pooja Patel",
    weddingType: "Grand Ballroom Gala",
    location: "Ahmedabad, Gujarat",
    text: "Their multi-camera crew handled our 1200-guest crowd effortlessly. Not a single VIP guest or ritual was missed. Their candid photographers were everywhere yet completely unobtrusive.",
    rating: 5,
    package: "Royal Collection",
    date: "November 2025"
  },
  {
    id: "rev-8",
    lang: "en",
    couple: "Nikhil & Sanjana Verma",
    weddingType: "Backwater Luxury Destination Wedding",
    location: "Kumarakom, Kerala",
    text: "We flew the Creative Cut Media crew down to Kerala for our destination wedding. Their professionalism with outstation logistics was so smooth. The traditional Kasavu saree portraits and boat arrival shots are heirloom treasures.",
    rating: 5,
    package: "Royal Collection",
    date: "February 2026"
  },
  {
    id: "rev-9",
    lang: "en",
    couple: "Kunal & Riya Deshmukh",
    weddingType: "Vineyard Sunset Wedding",
    location: "Sula Vineyards, Nashik",
    text: "The lighting, the angles, and the color tones are so rich and warm! They captured our golden hour vows with perfection. We received countless compliments on our digital album gallery.",
    rating: 5,
    package: "Signature Collection",
    date: "December 2025"
  },
  {
    id: "rev-10",
    lang: "en",
    couple: "Aditya & Tanvi Roy",
    weddingType: "Heritage Haveli Wedding",
    location: "Mandawa, Rajasthan",
    text: "Every time my father watches our Sangeet reel, he gets emotional. The crew became like family over those 3 days. Extremely respectful, courteous, and gifted artists.",
    rating: 5,
    package: "Signature Collection",
    date: "November 2025"
  },
  {
    id: "rev-11",
    lang: "en",
    couple: "Siddharth & Natasha Chopra",
    weddingType: "Forest Wilderness Wedding",
    location: "Jim Corbett, Uttarakhand",
    text: "Managing natural forest light, night bonfire celebrations, and morning pheras requires supreme technical expertise. Creative Cut Media delivered beyond our wildest expectations. Exceptional craftsmanship.",
    rating: 5,
    package: "Royal Collection",
    date: "January 2026"
  },

  // --- HINDI REVIEWS (हिंदी समीक्षाएं) ---
  {
    id: "rev-12",
    lang: "hi",
    couple: "राहुल एवं अंजलि शर्मा",
    weddingType: "रॉयल डेस्टिनेशन वेडिंग",
    location: "द लीला पैलेस, उदयपुर",
    text: "हमारी शादी के पलों को हमेशा के लिए अमर करने के लिए Creative Cut Media की पूरी टीम का दिल से आभार। विदाई के भावुक पलों और जयमाला के समय ड्रोन शॉट्स देखकर हमारी आंखें भर आईं। रंग और संगीत का तालमेल सचमुच लाजवाब है!",
    rating: 5,
    package: "Royal Collection",
    date: "दिसंबर 2025"
  },
  {
    id: "rev-13",
    lang: "hi",
    couple: "अमित एवं स्नेहा गुप्ता",
    weddingType: "हेरिटेज पैलेस वेडिंग",
    location: "जयमहल पैलेस, जयपुर",
    text: "Creative Cut Media की फोटोग्राफी में जो नैचुरल और कैंडिड अंदाज है, वो आज के समय में बहुत कम देखने को मिलता है। बिल्कुल भी जबरदस्ती की पोजिंग नहीं करवाई। हर एक तस्वीर में हमारे चेहरे की सच्ची खुशी झलकती है।",
    rating: 5,
    package: "Signature Collection",
    date: "नवंबर 2025"
  },
  {
    id: "rev-14",
    lang: "hi",
    couple: "मयंक एवं खुशबू अग्रवाल",
    weddingType: "भव्य 3-दिवसीय विवाह समारोह",
    location: "ताज उमैद भवन, जोधपुर",
    text: "बहुत ही अनुभवी, समय के पाबंद और विनम्र टीम। हल्दी की मस्ती से लेकर संगीत के धमाकेदार डांस तक, हर एक रस्म को बहुत ही कलात्मक तरीके से रिकॉर्ड किया गया। हमारे परिवार के सभी बड़े-बुजुर्ग इनकी तारीफ करते नहीं थक रहे।",
    rating: 5,
    package: "Royal Collection",
    date: "जनवरी 2026"
  },
  {
    id: "rev-15",
    lang: "hi",
    couple: "अभिषेक एवं पूजा जोशी",
    weddingType: "पारिवारिक आत्मीय विवाह",
    location: "अल्का हवेली, उदयपुर",
    text: "हमारी शादी एक छोटा और पारिवारिक आयोजन था। Creative Cut Media ने इतने कम समय में इतना बेहतरीन टीज़र और एल्बम तैयार किया कि देखकर दिल खुश हो गया। पेमेंट का तरीका (50-30-20) भी बहुत पारदर्शी और सुविधाजनक था।",
    rating: 5,
    package: "Essential Collection",
    date: "अक्टूबर 2025"
  },
  {
    id: "rev-16",
    lang: "hi",
    couple: "गौरव एवं प्रियंका चौहान",
    weddingType: "हेरिटेज कोर्टयार्ड वेडिंग",
    location: "मानेसर, गुरुग्राम",
    text: "शादी के वीडियो में जो बैकग्राउंड म्यूज़िक और कलर ग्रेडिंग की गई है, वो किसी बॉलीवुड फिल्म से कम नहीं है। 2 दिन के अंदर ही हमें इंस्टाग्राम रील्स मिल गई थीं। बहुत-बहुत धन्यवाद पूरी टीम को!",
    rating: 5,
    package: "Signature Collection",
    date: "नवंबर 2025"
  },
  {
    id: "rev-17",
    lang: "hi",
    couple: "वरुण एवं निधि तिवारी",
    weddingType: "पारंपरिक अवधी विवाह",
    location: "गोल्डन पाम्स, लखनऊ",
    text: "सिनेमैटोग्राफी का स्तर वाकई प्रीमियम है। फेरों के समय हवन कुंड की अग्नि और वरमाला के समय फूलों की बारिश के शॉट्स एकदम क्लासिक आए हैं। हर जोड़े को बिना सोचे इन्हें ही बुक करना चाहिए।",
    rating: 5,
    package: "Signature Collection",
    date: "दिसंबर 2025"
  },
  {
    id: "rev-18",
    lang: "hi",
    couple: "हर्ष एवं दिव्यांशी राठौड़",
    weddingType: "शाही किला विवाह उत्सव",
    location: "किशनगढ़ फोर्ट, राजस्थान",
    text: "रॉयल कलेक्शन बुक करना हमारी ज़िंदगी का सबसे बेहतरीन फैसला था। प्री-वेडिंग से लेकर रिसेप्शन तक, कैमरे का हर एंगल और क्लोजअप बेमिसाल था। रॉ फुटेज भी हमें पूरी सुरक्षा के साथ मिल गई।",
    rating: 5,
    package: "Royal Collection",
    date: "जनवरी 2026"
  },
  {
    id: "rev-19",
    lang: "hi",
    couple: "विवेक एवं श्वेता माथुर",
    weddingType: "गार्डन लॉन संगीत एवं विवाह",
    location: "राजबाग, जयपुर",
    text: "सच्ची मुस्कान और बिना बनावट के लिए गए कैंडिड फोटोज ने दिल जीत लिया। टीम का व्यवहार इतना अच्छा था कि वे परिवार के सदस्य जैसे लगे। बहुत-बहुत साधुवाद!",
    rating: 5,
    package: "Signature Collection",
    date: "अक्टूबर 2025"
  },
  {
    id: "rev-20",
    lang: "hi",
    couple: "प्रतीक एवं साक्षी जैन",
    weddingType: "इंटीमेट वेडिंग",
    location: "रॉयल आर्किड, इंदौर",
    text: "बजट के अंदर इतनी लग्जरी सर्विस मिलना आज के समय में मुश्किल है। एसेंशियल कलेक्शन में भी इन्होंने पूरा 100% दिया। सभी फोटो एल्बम प्रिंट होकर आए तो उनकी क्वालिटी देखकर दंग रह गए।",
    rating: 5,
    package: "Essential Collection",
    date: "फरवरी 2026"
  },
  {
    id: "rev-21",
    lang: "hi",
    couple: "विशाल एवं मोनिका दुबे",
    weddingType: "रॉयल पैलेस विवाह",
    location: "द ओबेरॉय सुखविलास, चंडीगढ़",
    text: "कमाल का काम! जो वादा बुकिंग के समय किया गया था, डिलीवरी उससे भी 10 गुना बेहतर निकली। Creative Cut Media टीम सच में शादी की यादों को अनमोल बना देती है।",
    rating: 5,
    package: "Royal Collection",
    date: "नवंबर 2025"
  },

  // --- HINGLISH REVIEWS (रोमन हिंदी / हिंग्लिश समीक्षाएं) ---
  {
    id: "rev-22",
    lang: "hinglish",
    couple: "Kabir & Shreya Malhotra",
    weddingType: "Grand Fairmont Destination Wedding",
    location: "Fairmont, Jaipur",
    text: "Bhai seriously keh raha hu, Creative Cut Media ki team ne jo hamara wedding teaser banaya na, poore Instagram par viral ho gaya! Relatives aur friends sab puch rahe the ki cinematographer kaun hai. Unbelievable cinematography and music sync!",
    rating: 5,
    package: "Royal Collection",
    date: "November 2025"
  },
  {
    id: "rev-23",
    lang: "hinglish",
    couple: "Aakash & Simmi Bhatia",
    weddingType: "Lakeside Royal Wedding",
    location: "Udaipur Heritage Resort",
    text: "Sabse best decision tha inko book karna. Pre-wedding se leke reception tak sab kuch flawless tha. Candid photography itni natural aayi hai ki ek bhi pose fake nahi lagta. Totally worth every single rupee!",
    rating: 5,
    package: "Signature Collection",
    date: "December 2025"
  },
  {
    id: "rev-24",
    lang: "hinglish",
    couple: "Yuvraj & Divya Singhal",
    weddingType: "Beachside Sunset Wedding",
    location: "Grand Hyatt Goa",
    text: "Sunset pheras ke drone shots was NEXT LEVEL! Ekdum dreamy Bollywood vibes de di inhone. 2 din ke andar inhone reels deliver kar di jisse hum honeymoon pe hi stories upload kar paaye. Super professional team!",
    rating: 5,
    package: "Signature Collection",
    date: "January 2026"
  },
  {
    id: "rev-25",
    lang: "hinglish",
    couple: "Manish & Neha Khandelwal",
    weddingType: "Palace Destination Wedding",
    location: "Chomu Palace, Rajasthan",
    text: "Pura Royal feel diya Creative Cut Media ne. Baraat ke time dhol aur fireworks ke shots itne energetic the ki video dekh ke wapas wahi energy feel hoti hai. 100% recommended for destination weddings!",
    rating: 5,
    package: "Royal Collection",
    date: "October 2025"
  },
  {
    id: "rev-26",
    lang: "hinglish",
    couple: "Karan & Tanya Grover",
    weddingType: "Lawn Evening Nuptials",
    location: "The Claridges, New Delhi",
    text: "Hum bohot camera-shy the, but team ne itna comfortable feel karaya ki unposed laughs itne natural aaye. Editing aur sound mixing me 2 rounds revision bhi smoothly handle kiya. Great team work!",
    rating: 5,
    package: "Signature Collection",
    date: "December 2025"
  },
  {
    id: "rev-27",
    lang: "hinglish",
    couple: "Jatin & Kriti Rawat",
    weddingType: "Resort Wedding in the Hills",
    location: "Corbett Riverside Resort",
    text: "Intimate wedding ke liye Essential package liya tha and trust me, inhone 2 lakh wale kaam ki quality di hai. Documentary film me sabhi grandparents ke blessings record the, which is so emotional for us.",
    rating: 5,
    package: "Essential Collection",
    date: "November 2025"
  },
  {
    id: "rev-28",
    lang: "hinglish",
    couple: "Naveen & Swati Saxena",
    weddingType: "Udaipur Heritage Wedding",
    location: "Radisson Blu, Udaipur",
    text: "Lake Pichola pe jo pre-wedding shoot kiya tha with pigeons, it looked straight out of a Yash Chopra movie! Colors itne rich and vibrant hain. Outstanding work by Creative Cut Media.",
    rating: 5,
    package: "Signature Collection",
    date: "January 2026"
  },
  {
    id: "rev-29",
    lang: "hinglish",
    couple: "Deepak & Sunaina Sharma",
    weddingType: "Fort Heritage Celebration",
    location: "Alila Fort Bishangarh",
    text: "Team ki discipline aur behavior bohot polite tha. Pure 3 din subah se late night tak bina kisi complaint ke active rahe. Raw footage archive bhi high-speed SSD me deliver kiya. Truly premium studio.",
    rating: 5,
    package: "Royal Collection",
    date: "February 2026"
  },
  {
    id: "rev-30",
    lang: "hinglish",
    couple: "Aniket & Ritu Mehra",
    weddingType: "Mountain Resort Wedding",
    location: "JW Marriott Mussoorie",
    text: "Hills me weather unpredictable tha, but team ne lighting arrangements itne smartly manage kiye ki evening reception ke visuals bohot classy bane. Inki creativity really cut above the rest hai!",
    rating: 5,
    package: "Signature Collection",
    date: "September 2025"
  },
  {
    id: "rev-31",
    lang: "hinglish",
    couple: "Tarun & Mehak Kapoor",
    weddingType: "Royal Rajasthani Sangeet & Pheras",
    location: "ITC Rajputana, Jaipur",
    text: "Haldi ceremony ka slow-mo video dekh ke har koi laugh kar raha tha. Full on Bollywood masala with royal aesthetic. Best wedding filmmakers in India hands down!",
    rating: 5,
    package: "Royal Collection",
    date: "December 2025"
  },
  {
    id: "rev-32",
    lang: "hinglish",
    couple: "Paras & Shivani Mittal",
    weddingType: "Beachfront Pheras Celebration",
    location: "The Leela Kovalam, Kerala",
    text: "Beachfront Mandap ka varmala moment inke film me jiss tarah slow music ke sath enter hota hai, goosebumps aa jaate hain. Thank you Creative Cut Media for making our wedding timeless!",
    rating: 5,
    package: "Signature Collection",
    date: "January 2026"
  }
];

export const FAQS = [
  {
    q: "How does the payment schedule work?",
    a: "We adhere strictly to our transparent 3-stage milestone: 50% advance to secure your wedding dates, 30% upon completion of the shoot on location, and the final 20% prior to final master delivery."
  },
  {
    q: "How many rounds of revisions are included in our wedding films?",
    a: "Each final cinematic film and documentary includes up to 2 rounds of complimentary revisions for music timing, pacing, and color grading preferences. Additional revision cycles can be requested at nominal editing rates."
  },
  {
    q: "Do you travel for outstation and destination weddings?",
    a: "Yes! Over 60% of our weddings are destination shoots across Udaipur, Jaipur, Goa, Kerala, and international venues. Outstation travel flights, logistics, and local accommodation are billed separately at actuals."
  },
  {
    q: "Is drone aerial coverage included?",
    a: "Drone 4K aerial cinematography is included in our Royal Collection and available as an add-on for Essential and Signature collections, subject to local airspace regulations and venue permissions."
  },
  {
    q: "What is the delivery turnaround time?",
    a: "Same-Day / Next-Day Instagram Teasers arrive within 48–72 hours. Your curated preview photo gallery is delivered within 3–4 weeks, and the full cinematic film & documentary are delivered within 6–8 weeks of music selection."
  },
  {
    q: "Do we get access to raw unedited footage?",
    a: "Yes! Full raw footage backup is included in our Signature Collection and complete raw archive drive in the Royal Collection, ensuring your family legacy is preserved forever."
  }
];
