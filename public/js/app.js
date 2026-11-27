import { STUDIO_INFO, PACKAGES, FEATURED_VIDEOS, GALLERY_ITEMS, TESTIMONIALS, FAQS, PAYMENT_TERMS, IMPORTANT_NOTES } from '../data/content.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  renderCollections();
  renderPaymentRoadmap();
  renderImportantNotes();
  renderVideos('all');
  renderGallery('all');
  renderTestimonials('all', false);
  renderFAQs();
  initVideoTheater();
  initLightbox();
  initEstimator();
  initAppointmentForm();
  initBookingForm();
  initAudioAmbient();
  initAnalyticsTracking();
  lucide.createIcons();
});

/* ========================================================
   ANALYTICS & INTERACTIVITY TELEMETRY (Backend Connected)
   ======================================================== */
function initAnalyticsTracking() {
  // 1. Unique Visitor Tracking
  let visitorId = localStorage.getItem('ccm_visitor_id');
  if (!visitorId) {
    visitorId = 'vis_' + Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
    localStorage.setItem('ccm_visitor_id', visitorId);
  }

  fetch('/api/track/visit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      visitorId,
      referrer: document.referrer || 'Direct',
      device: window.innerWidth < 768 ? 'Mobile' : (window.innerWidth < 1024 ? 'Tablet' : 'Desktop')
    })
  }).catch(() => {});

  // 2. Automated Scroll Interactivity Observer
  const observedSections = ['hero', 'films', 'gallery', 'collections', 'estimator', 'experience', 'appointment', 'testimonials', 'faqs', 'contact'];
  const trackedInteractions = new Set();

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          const secId = entry.target.id;
          if (secId && !trackedInteractions.has(secId)) {
            trackedInteractions.add(secId);
            window.trackInteraction(secId, 'section_view');
          }
        }
      });
    }, { threshold: [0.35] });

    observedSections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }
}

// Global Interaction Tracker
window.trackInteraction = function(sectionId, action = 'click') {
  fetch('/api/track/interaction', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sectionId, action })
  }).catch(() => {});
};

// Global Video View Tracker
function trackVideoPlay(videoId, title, type) {
  fetch('/api/track/video-view', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ videoId, videoTitle: title, videoType: type })
  }).catch(() => {});
}

/* ========================================================
   NAVBAR & MOBILE MENU
   ======================================================== */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      navLinks.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = '#060B13';
        navLinks.style.padding = '1.5rem';
        navLinks.style.borderBottom = '1px solid var(--border-brand)';
      }
    });
  }
}

/* ========================================================
   COLLECTIONS & PRICING
   ======================================================== */
function renderCollections() {
  const container = document.getElementById('collections-grid');
  if (!container) return;

  container.innerHTML = PACKAGES.map(pkg => `
    <div class="collection-card ${pkg.popular ? 'popular' : ''}" id="pkg-${pkg.id}">
      ${pkg.badge ? `<div class="card-top-badge">${pkg.badge}</div>` : ''}
      <div class="card-number">COLLECTION ${pkg.number}</div>
      <h3 class="card-title">${pkg.name}</h3>
      <div class="card-price">${pkg.priceDisplay}</div>
      <p class="card-subtitle">${pkg.subtitle}</p>
      
      <div class="card-divider"></div>
      
      <div class="card-section-heading">Coverage Included</div>
      <ul class="feature-list">
        ${pkg.coverage.map(item => `
          <li>
            <i data-lucide="check" style="width: 16px; height: 16px;"></i>
            <span>${item}</span>
          </li>
        `).join('')}
      </ul>

      <div class="card-section-heading">Client Deliverables</div>
      <ul class="feature-list">
        ${pkg.deliverables.map(item => `
          <li>
            <i data-lucide="sparkles" style="width: 16px; height: 16px;"></i>
            <span>${item}</span>
          </li>
        `).join('')}
      </ul>

      <div class="card-footer-info">
        <span class="card-crew-pill">
          <i data-lucide="camera" style="width: 14px; height: 14px; display: inline-block; vertical-align: middle; margin-right: 4px;"></i>
          ${pkg.crewDetails}
        </span>
        <button type="button" class="card-btn ${pkg.popular ? 'primary' : 'outline'}" onclick="selectPackageForBooking('${pkg.id}')">
          Reserve This Collection
        </button>
      </div>
    </div>
  `).join('');
}

window.selectPackageForBooking = function(packageId) {
  window.trackInteraction('collections', 'reserve_pkg_' + packageId);
  const pkgSelect = document.getElementById('form-package');
  if (pkgSelect) {
    if (packageId === 'essential') pkgSelect.value = 'Essential Collection (₹1,25,000)';
    else if (packageId === 'signature') pkgSelect.value = 'Signature Collection (₹2,00,000)';
    else if (packageId === 'royal') pkgSelect.value = 'Royal Collection (₹3,00,000)';
  }
  const formSection = document.getElementById('contact');
  if (formSection) {
    formSection.scrollIntoView({ behavior: 'smooth' });
    const targetField = document.getElementById('form-name');
    if (targetField) targetField.focus();
  }
};

function renderPaymentRoadmap() {
  const container = document.getElementById('roadmap-steps');
  if (!container) return;

  container.innerHTML = PAYMENT_TERMS.map((term) => `
    <div class="roadmap-step">
      <div class="roadmap-percent">${term.percent}</div>
      <h4 class="roadmap-step-title">${term.stage}</h4>
      <p class="roadmap-step-desc">${term.desc}</p>
    </div>
  `).join('');
}

function renderImportantNotes() {
  const container = document.getElementById('notes-grid');
  if (!container) return;

  container.innerHTML = IMPORTANT_NOTES.map(note => `
    <div class="note-item">
      <i data-lucide="info" style="width: 18px; height: 18px;"></i>
      <span>${note}</span>
    </div>
  `).join('');
}

/* ========================================================
   CINEMA SHOWCASE & REELS
   ======================================================== */
function renderVideoCard(vid) {
  const isWidescreen = vid.aspect === '16:9';
  return `
    <div class="video-card ${isWidescreen ? 'card-16-9' : 'card-9-16'}" onclick="openVideoTheater('${vid.id}')">
      <div class="video-thumb-wrap ${isWidescreen ? 'aspect-16-9' : 'aspect-9-16'}">
        <img src="${vid.posterSrc}" alt="${vid.title}" class="video-thumb" loading="lazy">
        <div class="video-play-overlay">
          <div class="play-icon-circle">
            <i data-lucide="play" style="width: 24px; height: 24px; margin-left: 3px;"></i>
          </div>
        </div>
      </div>
      <div class="video-info">
        <span class="video-couple-tag">${vid.couple} • ${vid.location}</span>
        <h4 class="video-title">${vid.title}</h4>
        <div class="video-meta">
          <span>${vid.duration}</span>
          <span style="color: var(--brand-amber);">${isWidescreen ? '4K Cinema Film' : '9:16 Reel'}</span>
        </div>
      </div>
    </div>
  `;
}

function renderVideos(filter = 'all') {
  const container = document.getElementById('video-grid');
  if (!container) return;

  const films = FEATURED_VIDEOS.filter(v => v.type === 'film' || v.aspect === '16:9');
  const reels = FEATURED_VIDEOS.filter(v => v.type === 'reel' || v.aspect === '9:16');

  if (filter === 'film') {
    container.className = 'video-grid films-grid';
    container.innerHTML = films.map(renderVideoCard).join('');
  } else if (filter === 'reel') {
    container.className = 'video-grid reels-grid';
    container.innerHTML = reels.map(renderVideoCard).join('');
  } else {
    // 'all': Show both sections cleanly separated so 16:9 widescreen films never stretch to 9:16 reel height
    container.className = 'video-showcase-flow';
    container.innerHTML = `
      <div class="films-category-block">
        <div class="films-category-header">
          <div class="films-category-title-wrap">
            <span class="category-pill"><i data-lucide="clapperboard" style="width: 14px; height: 14px;"></i> 4K Master Cinema</span>
            <h3 class="category-heading">Cinematic Wedding Films</h3>
          </div>
          <span class="category-meta">Widescreen 16:9 Ultra HD</span>
        </div>
        <div class="video-grid films-grid">
          ${films.map(renderVideoCard).join('')}
        </div>
      </div>

      <div class="films-category-block" style="margin-top: 3.5rem;">
        <div class="films-category-header">
          <div class="films-category-title-wrap">
            <span class="category-pill"><i data-lucide="smartphone" style="width: 14px; height: 14px;"></i> Mobile Cinema</span>
            <h3 class="category-heading">Instagram Reels & Teasers</h3>
          </div>
          <span class="category-meta">Vertical 9:16 Format</span>
        </div>
        <div class="video-grid reels-grid">
          ${reels.map(renderVideoCard).join('')}
        </div>
      </div>
    `;
  }

  lucide.createIcons();
}

window.filterVideos = function(type, btn) {
  window.trackInteraction('films', 'filter_' + type);
  document.querySelectorAll('.media-tabs .tab-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderVideos(type);
};

/* Video Theater Modal */
let videoDialog;
let videoPlayer;
let videoTheaterTitle;
let videoTheaterCouple;

function initVideoTheater() {
  videoDialog = document.getElementById('video-theater-dialog');
  videoPlayer = document.getElementById('video-theater-player');
  videoTheaterTitle = document.getElementById('video-theater-title');
  videoTheaterCouple = document.getElementById('video-theater-couple');

  if (videoDialog) {
    videoDialog.addEventListener('click', (e) => {
      if (e.target === videoDialog) {
        closeVideoTheater();
      }
    });

    videoDialog.addEventListener('close', () => {
      if (videoPlayer) {
        videoPlayer.pause();
        videoPlayer.src = '';
      }
    });
  }
}

window.openVideoTheater = function(videoId) {
  const vid = FEATURED_VIDEOS.find(v => v.id === videoId);
  if (!vid || !videoDialog || !videoPlayer) return;

  // Track Video View in Backend
  trackVideoPlay(vid.id, vid.title, vid.type);
  window.trackInteraction('films', 'watch_' + vid.id);

  const box = videoDialog.querySelector('.video-theater-box');
  if (vid.aspect === '9:16') {
    box.classList.add('vertical-mode');
  } else {
    box.classList.remove('vertical-mode');
  }

  videoTheaterTitle.textContent = vid.title;
  videoTheaterCouple.textContent = `${vid.couple} • ${vid.location}`;
  
  videoPlayer.src = vid.videoSrc;
  videoPlayer.poster = vid.posterSrc;
  videoDialog.showModal();
  videoPlayer.play().catch(() => {});
};

window.closeVideoTheater = function() {
  if (videoDialog && videoDialog.open) {
    videoDialog.close();
  }
};

/* ========================================================
   CURATED GALLERY & LIGHTBOX
   ======================================================== */
let activeGalleryIndex = 0;
let currentFilteredList = [];

function renderGallery(category = 'all') {
  const container = document.getElementById('gallery-grid');
  if (!container) return;

  currentFilteredList = category === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === category);

  container.innerHTML = currentFilteredList.map((item, idx) => `
    <div class="gallery-card" onclick="openLightbox(${idx})">
      <div class="gallery-img-wrap ${item.aspect === 'horizontal' ? 'aspect-horizontal' : 'aspect-vertical'}">
        <img src="${item.src}" alt="${item.title}" class="gallery-img" loading="lazy">
        <span class="gallery-card-badge">${item.badge || 'Fine Art'}</span>
        <div class="gallery-overlay">
          <h4 class="gallery-overlay-title">${item.title}</h4>
          <span class="gallery-overlay-couple">${item.couple} • ${item.location}</span>
        </div>
      </div>
    </div>
  `).join('');

  lucide.createIcons();
}

window.filterGallery = function(cat, btn) {
  window.trackInteraction('gallery', 'filter_' + cat);
  document.querySelectorAll('.gallery-tabs .tab-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderGallery(cat);
};

let lightboxDialog;
let lightboxImg;
let lightboxCaption;

function initLightbox() {
  lightboxDialog = document.getElementById('lightbox-dialog');
  lightboxImg = document.getElementById('lightbox-img');
  lightboxCaption = document.getElementById('lightbox-caption');

  if (lightboxDialog) {
    lightboxDialog.addEventListener('click', (e) => {
      if (e.target === lightboxDialog) {
        closeLightbox();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (!lightboxDialog.open) return;
      if (e.key === 'ArrowRight') nextLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
    });
  }
}

window.openLightbox = function(index) {
  if (!lightboxDialog || !lightboxImg) return;
  activeGalleryIndex = index;
  window.trackInteraction('gallery', 'lightbox_open_idx_' + index);
  updateLightboxContent();
  lightboxDialog.showModal();
};

function updateLightboxContent() {
  const item = currentFilteredList[activeGalleryIndex];
  if (!item) return;

  lightboxImg.src = item.src;
  lightboxImg.alt = item.title;
  lightboxCaption.innerHTML = `<strong>${item.title}</strong> — ${item.couple} (${item.location})<br><span style="font-size:0.85rem; color:var(--text-secondary); font-family:var(--font-sans);">${item.desc}</span>`;
}

window.nextLightbox = function() {
  activeGalleryIndex = (activeGalleryIndex + 1) % currentFilteredList.length;
  updateLightboxContent();
};

window.prevLightbox = function() {
  activeGalleryIndex = (activeGalleryIndex - 1 + currentFilteredList.length) % currentFilteredList.length;
  updateLightboxContent();
};

window.closeLightbox = function() {
  if (lightboxDialog && lightboxDialog.open) {
    lightboxDialog.close();
  }
};

/* ========================================================
   30+ CLIENT REVIEWS (English, Hindi, Hinglish)
   ======================================================== */
let activeReviewLang = 'all';
let showAllReviewsMode = false;

function renderTestimonials(lang = 'all', showAll = false) {
  const container = document.getElementById('testimonials-grid');
  const toggleBtn = document.getElementById('load-more-btn');
  if (!container) return;

  activeReviewLang = lang;
  showAllReviewsMode = showAll;

  let filtered = lang === 'all'
    ? TESTIMONIALS
    : TESTIMONIALS.filter(r => r.lang === lang);

  const totalCount = filtered.length;
  const displayItems = showAll ? filtered : filtered.slice(0, 6);

  container.innerHTML = displayItems.map(t => `
    <div class="testimonial-card">
      <div class="quote-icon">“</div>
      <p class="testimonial-text">${t.text}</p>
      <div class="testimonial-footer">
        <div>
          <div class="couple-name">${t.couple}</div>
          <div class="wedding-place">${t.weddingType} • <span style="color:var(--brand-amber);">${t.package}</span></div>
          <div style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">📍 ${t.location}</div>
        </div>
        <div class="star-rating">★★★★★</div>
      </div>
    </div>
  `).join('');

  if (toggleBtn) {
    if (totalCount <= 6) {
      document.getElementById('load-more-reviews-box').style.display = 'none';
    } else {
      document.getElementById('load-more-reviews-box').style.display = 'block';
      toggleBtn.innerHTML = showAll 
        ? `<span>Show Less</span> <i data-lucide="chevron-up" style="width: 16px; height: 16px;"></i>` 
        : `<span>Show All ${totalCount} Reviews</span> <i data-lucide="chevron-down" style="width: 16px; height: 16px;"></i>`;
    }
  }

  lucide.createIcons();
}

window.filterReviews = function(lang, btn) {
  window.trackInteraction('testimonials', 'filter_reviews_' + lang);
  document.querySelectorAll('.review-tabs .tab-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderTestimonials(lang, false);
};

window.toggleAllReviews = function() {
  window.trackInteraction('testimonials', 'toggle_all_reviews');
  renderTestimonials(activeReviewLang, !showAllReviewsMode);
};

/* ========================================================
   FAQS ACCORDION
   ======================================================== */
function renderFAQs() {
  const container = document.getElementById('faq-accordion');
  if (!container) return;

  container.innerHTML = FAQS.map((faq, i) => `
    <div class="faq-item" id="faq-${i}">
      <button class="faq-question" onclick="toggleFAQ(${i})">
        <span>${faq.q}</span>
        <i data-lucide="chevron-down" class="faq-icon" style="width: 20px; height: 20px;"></i>
      </button>
      <div class="faq-answer">
        <div class="faq-answer-inner">${faq.a}</div>
      </div>
    </div>
  `).join('');

  lucide.createIcons();
}

window.toggleFAQ = function(idx) {
  window.trackInteraction('faqs', 'open_faq_' + idx);
  const item = document.getElementById(`faq-${idx}`);
  if (!item) return;

  const isActive = item.classList.contains('active');
  document.querySelectorAll('.faq-item').forEach(el => {
    el.classList.remove('active');
    const ans = el.querySelector('.faq-answer');
    if (ans) ans.style.maxHeight = null;
  });

  if (!isActive) {
    item.classList.add('active');
    const answer = item.querySelector('.faq-answer');
    if (answer) {
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  }
};

/* ========================================================
   BESPOKE COST ESTIMATOR
   ======================================================== */
function initEstimator() {
  const baseRadios = document.querySelectorAll('input[name="estimator-base"]');
  const addons = document.querySelectorAll('.estimator-addon');
  const functionsCount = document.getElementById('estimator-functions');

  function calculate() {
    let total = 0;
    let basePrice = 200000;

    baseRadios.forEach(radio => {
      if (radio.checked) {
        basePrice = parseInt(radio.value, 10);
      }
    });

    total += basePrice;

    const numFuncs = parseInt(functionsCount ? functionsCount.value : 3, 10);
    let extraFunctionsCost = 0;
    if (basePrice === 125000 && numFuncs > 2) {
      extraFunctionsCost = (numFuncs - 2) * 35000;
    } else if (basePrice === 200000 && numFuncs > 3) {
      extraFunctionsCost = (numFuncs - 3) * 35000;
    } else if (basePrice === 300000 && numFuncs > 4) {
      extraFunctionsCost = (numFuncs - 4) * 40000;
    }
    total += extraFunctionsCost;

    let addonsTotal = 0;
    addons.forEach(chk => {
      if (chk.checked) {
        addonsTotal += parseInt(chk.value, 10);
      }
    });
    total += addonsTotal;

    const baseDisplay = document.getElementById('est-base-val');
    const addDisplay = document.getElementById('est-addons-val');
    const totalDisplay = document.getElementById('est-total-val');

    if (baseDisplay) baseDisplay.textContent = formatINR(basePrice);
    if (addDisplay) addDisplay.textContent = formatINR(addonsTotal + extraFunctionsCost);
    if (totalDisplay) totalDisplay.textContent = formatINR(total);
  }

  baseRadios.forEach(r => r.addEventListener('change', () => {
    window.trackInteraction('estimator', 'change_base_collection');
    calculate();
  }));
  addons.forEach(a => a.addEventListener('change', () => {
    window.trackInteraction('estimator', 'toggle_addon');
    calculate();
  }));
  if (functionsCount) functionsCount.addEventListener('change', () => {
    window.trackInteraction('estimator', 'change_functions');
    calculate();
  });

  calculate();
}

function formatINR(number) {
  return "₹" + number.toLocaleString('en-IN');
}

window.applyEstimateToBooking = function() {
  window.trackInteraction('estimator', 'apply_estimate_to_booking');
  const selectedRadio = document.querySelector('input[name="estimator-base"]:checked');
  if (selectedRadio) {
    const pkgId = selectedRadio.dataset.pkgId;
    selectPackageForBooking(pkgId);
  }
};

/* ========================================================
   INDIAN WEDDING MULTI-DAY CALENDAR ENGINE
   ======================================================== */
let calCurrentTarget = 'appointment'; // 'appointment' or 'inquiry'
let calViewDate = new Date(); // Month view
let calSelectedDates = []; // Array of 'YYYY-MM-DD'
let calRangeStart = null;
let calRangeEnd = null;

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function formatDateDisplay(dateStr) {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatShortDate(dateStr) {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

function toIsoDate(d) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

window.openWeddingCalendar = function(target) {
  calCurrentTarget = target;
  const dialog = document.getElementById('wedding-calendar-dialog');
  if (!dialog) return;

  // Retrieve any existing dates
  const hiddenDates = document.getElementById(`${target === 'appointment' ? 'apt' : 'form'}-dates-json`);
  if (hiddenDates && hiddenDates.value && hiddenDates.value !== '[]') {
    try {
      calSelectedDates = JSON.parse(hiddenDates.value);
      if (calSelectedDates.length > 0) {
        calRangeStart = calSelectedDates[0];
        calRangeEnd = calSelectedDates[calSelectedDates.length - 1];
        const firstParts = calRangeStart.split('-');
        calViewDate = new Date(parseInt(firstParts[0]), parseInt(firstParts[1]) - 1, 1);
      }
    } catch(e) {
      calSelectedDates = [];
    }
  } else {
    // Default to today/current month
    calViewDate = new Date();
  }

  renderCalendarView();
  dialog.showModal();

  // Close on backdrop click
  dialog.onclick = function(e) {
    if (e.target === dialog) {
      closeWeddingCalendar();
    }
  };
};

window.closeWeddingCalendar = function() {
  const dialog = document.getElementById('wedding-calendar-dialog');
  if (dialog) dialog.close();
};

window.navigateCalendarMonth = function(dir) {
  calViewDate.setMonth(calViewDate.getMonth() + dir);
  renderCalendarView();
};

window.applyCalendarPreset = function(daysCount) {
  // If no start date, pick tomorrow or today
  let baseDate = new Date();
  if (calRangeStart) {
    const parts = calRangeStart.split('-');
    baseDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
  } else if (calSelectedDates.length > 0) {
    const parts = calSelectedDates[0].split('-');
    baseDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
  } else {
    baseDate.setDate(baseDate.getDate() + 1); // Tomorrow
  }

  calSelectedDates = [];
  calRangeStart = toIsoDate(baseDate);

  for (let i = 0; i < daysCount; i++) {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() + i);
    calSelectedDates.push(toIsoDate(d));
  }

  calRangeEnd = calSelectedDates[calSelectedDates.length - 1];
  
  // Update view to include start date
  const startParts = calRangeStart.split('-');
  calViewDate = new Date(parseInt(startParts[0]), parseInt(startParts[1]) - 1, 1);

  renderCalendarView();
};

window.clearSelectedCalendarDates = function() {
  calSelectedDates = [];
  calRangeStart = null;
  calRangeEnd = null;
  renderCalendarView();
};

function handleDateClick(dateStr) {
  const todayStr = toIsoDate(new Date());
  if (dateStr < todayStr) return; // Ignore past dates

  if (calSelectedDates.length === 0) {
    // Start of selection
    calSelectedDates = [dateStr];
    calRangeStart = dateStr;
    calRangeEnd = null;
  } else if (calSelectedDates.length === 1 && calRangeStart && !calRangeEnd) {
    if (dateStr === calRangeStart) {
      // Clicked same date: keep as 1-day selection
      calRangeEnd = dateStr;
    } else if (dateStr > calRangeStart) {
      // Range selection: fill all dates between start and clicked end date
      calRangeEnd = dateStr;
      const startParts = calRangeStart.split('-');
      const endParts = calRangeEnd.split('-');
      const startObj = new Date(parseInt(startParts[0]), parseInt(startParts[1]) - 1, parseInt(startParts[2]));
      const endObj = new Date(parseInt(endParts[0]), parseInt(endParts[1]) - 1, parseInt(endParts[2]));
      
      calSelectedDates = [];
      const curr = new Date(startObj);
      while (curr <= endObj) {
        calSelectedDates.push(toIsoDate(curr));
        curr.setDate(curr.getDate() + 1);
      }
    } else {
      // Clicked a date before start date: reset start date to this date
      calRangeStart = dateStr;
      calSelectedDates = [dateStr];
      calRangeEnd = null;
    }
  } else {
    // Already has a range: clicking starts fresh at clicked date
    calSelectedDates = [dateStr];
    calRangeStart = dateStr;
    calRangeEnd = null;
  }

  renderCalendarView();
}

function renderCalendarView() {
  const year = calViewDate.getFullYear();
  const month = calViewDate.getMonth();
  
  // Month Label
  const monthLabel = document.getElementById('cal-month-year-label');
  if (monthLabel) {
    monthLabel.textContent = `${MONTH_NAMES[month]} ${year}`;
  }

  const container = document.getElementById('cal-days-container');
  if (!container) return;

  container.innerHTML = '';

  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();
  const todayStr = toIsoDate(new Date());

  // Previous month trailing padding days
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    const prevDay = daysInPrevMonth - i;
    const cell = document.createElement('div');
    cell.className = 'cal-day-cell disabled other-month';
    cell.textContent = prevDay;
    container.appendChild(cell);
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const curDate = new Date(year, month, day);
    const isoStr = toIsoDate(curDate);
    const cell = document.createElement('div');
    cell.className = 'cal-day-cell';
    cell.textContent = day;

    if (isoStr === todayStr) {
      cell.classList.add('today');
    }

    if (isoStr < todayStr) {
      cell.classList.add('disabled');
    } else {
      cell.addEventListener('click', () => handleDateClick(isoStr));

      // Check selection state
      if (calSelectedDates.length === 1 && calSelectedDates[0] === isoStr) {
        cell.classList.add('selected');
      } else if (calSelectedDates.length > 1) {
        if (isoStr === calRangeStart || isoStr === calSelectedDates[0]) {
          cell.classList.add('range-start');
        } else if (isoStr === calRangeEnd || isoStr === calSelectedDates[calSelectedDates.length - 1]) {
          cell.classList.add('range-end');
        } else if (calSelectedDates.includes(isoStr)) {
          cell.classList.add('in-range');
        }
      }
    }

    container.appendChild(cell);
  }

  // Trailing next month padding days to fill 7-col grid
  const totalRendered = firstDayIndex + daysInMonth;
  const nextMonthPadding = (7 - (totalRendered % 7)) % 7;
  for (let n = 1; n <= nextMonthPadding; n++) {
    const cell = document.createElement('div');
    cell.className = 'cal-day-cell disabled other-month';
    cell.textContent = n;
    container.appendChild(cell);
  }

  // Update Footer Summary
  const countBadge = document.getElementById('cal-count-badge');
  const rangeText = document.getElementById('cal-date-range-text');
  const chipsContainer = document.getElementById('cal-selected-chips');
  const confirmBtn = document.getElementById('cal-confirm-selection-btn');

  const count = calSelectedDates.length;

  if (count === 0) {
    if (countBadge) countBadge.textContent = '0 Days Selected';
    if (rangeText) rangeText.textContent = 'Click on any date to begin selection';
    if (chipsContainer) chipsContainer.innerHTML = '';
    if (confirmBtn) confirmBtn.disabled = true;
  } else if (count === 1) {
    const dStr = calSelectedDates[0];
    if (countBadge) countBadge.textContent = '1 Day Selected';
    if (rangeText) rangeText.textContent = `${formatDateDisplay(dStr)} (Single Day Event)`;
    if (chipsContainer) {
      chipsContainer.innerHTML = `
        <div class="cal-chip-item">
          <span class="chip-day-idx">Ceremony:</span>
          <span>${formatShortDate(dStr)}</span>
        </div>
      `;
    }
    if (confirmBtn) confirmBtn.disabled = false;
  } else {
    const firstStr = calSelectedDates[0];
    const lastStr = calSelectedDates[calSelectedDates.length - 1];
    if (countBadge) countBadge.textContent = `${count} Days Selected`;
    if (rangeText) rangeText.textContent = `${formatDateDisplay(firstStr)} – ${formatDateDisplay(lastStr)} (${count} Days Coverage)`;
    if (chipsContainer) {
      chipsContainer.innerHTML = calSelectedDates.map((d, idx) => `
        <div class="cal-chip-item">
          <span class="chip-day-idx">Day ${idx + 1}:</span>
          <span>${formatShortDate(d)}</span>
        </div>
      `).join('');
    }
    if (confirmBtn) confirmBtn.disabled = false;
  }

  // Update Preset Buttons Active State
  [1, 2, 3, 4].forEach(p => {
    const btn = document.getElementById(`cal-preset-${p}`);
    if (btn) {
      if (p === count || (p === 4 && count >= 4)) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    }
  });

  lucide.createIcons();
}

window.confirmWeddingCalendarSelection = function() {
  if (calSelectedDates.length === 0) return;

  const prefix = calCurrentTarget === 'appointment' ? 'apt' : 'form';
  const count = calSelectedDates.length;
  const firstStr = calSelectedDates[0];
  const lastStr = calSelectedDates[calSelectedDates.length - 1];

  let displayLabel = '';
  let subLabel = '';
  let fullDateValue = '';

  if (count === 1) {
    displayLabel = formatDateDisplay(firstStr);
    subLabel = '1 Day Celebration';
    fullDateValue = `${formatDateDisplay(firstStr)} (1 Day)`;
  } else {
    displayLabel = `${formatShortDate(firstStr)} – ${formatDateDisplay(lastStr)}`;
    subLabel = `${count} Days of Wedding Coverage`;
    fullDateValue = `${formatDateDisplay(firstStr)} to ${formatDateDisplay(lastStr)} (${count} Days)`;
  }

  // Update Trigger Button
  const btn = document.getElementById(`${prefix}-date-btn`);
  const valDisplay = document.getElementById(`${prefix}-date-val-display`);
  const hintDisplay = document.getElementById(`${prefix}-date-hint`);
  const daysPill = document.getElementById(`${prefix}-days-pill`);

  if (valDisplay) valDisplay.textContent = displayLabel;
  if (hintDisplay) hintDisplay.textContent = subLabel;
  if (daysPill) {
    daysPill.textContent = `${count} Day${count > 1 ? 's' : ''}`;
    daysPill.style.display = 'inline-block';
  }
  if (btn) btn.classList.add('has-dates');

  // Update Hidden Inputs
  const hiddenDate = document.getElementById(`${prefix}-date`);
  const hiddenDuration = document.getElementById(`${prefix}-duration`);
  const hiddenDatesJson = document.getElementById(`${prefix}-dates-json`);

  if (hiddenDate) hiddenDate.value = fullDateValue;
  if (hiddenDuration) hiddenDuration.value = count;
  if (hiddenDatesJson) hiddenDatesJson.value = JSON.stringify(calSelectedDates);

  window.trackInteraction(calCurrentTarget, `calendar_dates_selected_${count}days`);
  closeWeddingCalendar();
};

/* ========================================================
   APPOINTMENT BOOKING FORM (Connected to Backend & Sheets)
   ======================================================== */
function initAppointmentForm() {
  const form = document.getElementById('appointment-booking-form');
  const submitBtn = document.getElementById('apt-submit-btn');
  const successBox = document.getElementById('apt-success-box');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('apt-name').value.trim();
    const phone = document.getElementById('apt-phone').value.trim();
    const email = document.getElementById('apt-email').value.trim();
    const date = document.getElementById('apt-date').value;
    const durationDays = document.getElementById('apt-duration') ? parseInt(document.getElementById('apt-duration').value) || 1 : 1;
    const datesJson = document.getElementById('apt-dates-json') ? document.getElementById('apt-dates-json').value : '[]';
    let dates = [];
    try { dates = JSON.parse(datesJson); } catch (e) {}
    const city = document.getElementById('apt-city').value.trim();
    const mode = document.getElementById('apt-mode').value;
    const slot = document.getElementById('apt-slot').value;
    const pkg = document.getElementById('apt-package').value;
    const notes = document.getElementById('apt-notes').value.trim();

    if (!name || !phone || !email || !date) {
      alert("Please fill in your name, phone number, email, and select your wedding date(s) on the calendar.");
      if (!date) {
        window.openWeddingCalendar('appointment');
      }
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin" style="width: 18px; height: 18px; animation: spin 1s linear infinite;" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
      </svg>
      Logging Appointment & Syncing...
    `;

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, phone, email, date, dates, durationDays, city, mode, timeSlot: slot, package: pkg, notes
        })
      });

      const resData = await response.json();
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>Confirm & Book Appointment</span> <i data-lucide="calendar-check" style="width: 18px; height: 18px;"></i>`;
      lucide.createIcons();

      if (resData.success) {
        window.trackInteraction('appointment', 'booking_success');
        if (successBox) {
          successBox.style.display = 'block';
          document.getElementById('apt-ref-id').textContent = resData.appointmentId;
          const waBtn = document.getElementById('apt-wa-btn');
          if (waBtn) waBtn.href = resData.whatsappUrl;
          successBox.scrollIntoView({ behavior: 'smooth' });
        }
        form.reset();
        const btn = document.getElementById('apt-date-btn');
        if (btn) btn.classList.remove('has-dates');
        const valDisp = document.getElementById('apt-date-val-display');
        if (valDisp) valDisp.textContent = 'Select Wedding Dates (Single or Multi-Day)';
        const daysPill = document.getElementById('apt-days-pill');
        if (daysPill) daysPill.style.display = 'none';
      } else {
        alert(resData.error || "Failed to submit appointment. Please try again.");
      }
    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>Confirm & Book Appointment</span> <i data-lucide="calendar-check" style="width: 18px; height: 18px;"></i>`;
      lucide.createIcons();
      alert("Network error: Could not reach server. Please ensure the backend server is running.");
    }
  });
}

/* ========================================================
   DATE AVAILABILITY INQUIRY FORM
   ======================================================== */
function initBookingForm() {
  const form = document.getElementById('booking-inquiry-form');
  const submitBtn = document.getElementById('submit-btn');
  const successBox = document.getElementById('form-success-box');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const phone = document.getElementById('form-phone').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const date = document.getElementById('form-date').value;
    const durationDays = document.getElementById('form-duration') ? parseInt(document.getElementById('form-duration').value) || 1 : 1;
    const datesJson = document.getElementById('form-dates-json') ? document.getElementById('form-dates-json').value : '[]';
    let dates = [];
    try { dates = JSON.parse(datesJson); } catch (e) {}
    const city = document.getElementById('form-city').value.trim();
    const pkg = document.getElementById('form-package').value;
    const message = document.getElementById('form-message').value.trim();

    if (!name || !phone || !date || !city) {
      alert("Please fill in the required fields (Couple Name, Phone, Wedding Date, and City).");
      if (!date) {
        window.openWeddingCalendar('inquiry');
      }
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin" style="width: 20px; height: 20px; animation: spin 1s linear infinite;" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
      </svg>
      Checking Availability...
    `;

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, date, dates, durationDays, city, package: pkg, message })
      });

      const resData = await response.json();
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>Submit Date Inquiry</span> <i data-lucide="send" style="width: 18px; height: 18px;"></i>`;
      lucide.createIcons();

      if (resData.success) {
        window.trackInteraction('contact', 'inquiry_success');
        if (successBox) {
          successBox.style.display = 'block';
          const waBtn = document.getElementById('whatsapp-direct-link');
          if (waBtn) waBtn.href = resData.whatsappUrl;
          successBox.scrollIntoView({ behavior: 'smooth' });
        }
        form.reset();
        const btn = document.getElementById('form-date-btn');
        if (btn) btn.classList.remove('has-dates');
        const valDisp = document.getElementById('form-date-val-display');
        if (valDisp) valDisp.textContent = 'Select Wedding Dates (Single or Multi-Day)';
        const daysPill = document.getElementById('form-days-pill');
        if (daysPill) daysPill.style.display = 'none';
      } else {
        alert(resData.error || "Failed to submit inquiry.");
      }
    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>Submit Date Inquiry</span> <i data-lucide="send" style="width: 18px; height: 18px;"></i>`;
      lucide.createIcons();
      alert("Network error: Could not reach server.");
    }
  });
}

/* ========================================================
   AMBIENT AUDIO CHIMES
   ======================================================== */
let audioCtx = null;
let isAudioPlaying = false;
let ambientInterval = null;

function initAudioAmbient() {
  const btn = document.getElementById('ambient-audio-toggle');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (!isAudioPlaying) {
      startAmbientSound();
      btn.innerHTML = `<i data-lucide="volume-2" style="width:16px; height:16px;"></i><span>Sound On</span>`;
      btn.style.borderColor = 'var(--brand-amber)';
      isAudioPlaying = true;
      window.trackInteraction('hero', 'audio_on');
    } else {
      stopAmbientSound();
      btn.innerHTML = `<i data-lucide="volume-x" style="width:16px; height:16px;"></i><span>Sound Off</span>`;
      btn.style.borderColor = 'var(--border-subtle)';
      isAudioPlaying = false;
      window.trackInteraction('hero', 'audio_off');
    }
    lucide.createIcons();
  });
}

function startAmbientSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();

    const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
    function playWarmChime() {
      if (!audioCtx || audioCtx.state === 'closed') return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      const freq = notes[Math.floor(Math.random() * notes.length)];
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.04, audioCtx.currentTime + 1.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 4.5);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 4.8);
    }

    playWarmChime();
    ambientInterval = setInterval(playWarmChime, 3200);
  } catch (e) {
    console.log("Web Audio interaction required");
  }
}

function stopAmbientSound() {
  if (ambientInterval) clearInterval(ambientInterval);
  if (audioCtx) {
    audioCtx.close();
    audioCtx = null;
  }
}
