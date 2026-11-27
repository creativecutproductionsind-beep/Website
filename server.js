const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const IS_VERCEL = !!(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const SEED_DB_PATH = path.join(__dirname, 'data', 'db.json');
const DB_PATH = IS_VERCEL ? path.join('/tmp', 'db.json') : SEED_DB_PATH;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(__dirname));

// Safe Database Helpers
function readDb() {
  try {
    if (IS_VERCEL && !fs.existsSync(DB_PATH) && fs.existsSync(SEED_DB_PATH)) {
      try {
        fs.copyFileSync(SEED_DB_PATH, DB_PATH);
      } catch (e) {
        console.error('Could not copy seed db to /tmp:', e);
      }
    }
    if (!fs.existsSync(DB_PATH)) {
      const initialDb = {
        analytics: {
          totalVisits: 0,
          uniqueVisitors: 0,
          visitorIds: [],
          totalVideoPlays: 0,
          videoViews: {},
          sectionInteractions: {},
          dailyLogs: {}
        },
        appointments: [],
        inquiries: [],
        settings: {
          googleSheetsWebhookUrl: "https://script.google.com/macros/s/AKfycbwE5M6BBJIpKv__Oli0UcSqxLEb0lI9Rsr9A_ITQtSr7sM0eck--e_gGCF-Kz0x1eLv/exec",
          adminPin: "2026",
          lastSyncTimestamp: null,
          lastSyncStatus: "Ready"
        }
      };
      try { fs.writeFileSync(DB_PATH, JSON.stringify(initialDb, null, 2), 'utf-8'); } catch (e) {}
      return initialDb;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading db.json:', err);
    return { analytics: {}, appointments: [], inquiries: [], settings: {} };
  }
}

function writeDb(data) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing to db.json:', err);
  }
}

// Google Sheets Webhook Dispatcher
async function syncRowToGoogleSheets(payload) {
  const db = readDb();
  const webhookUrl = db.settings ? db.settings.googleSheetsWebhookUrl : "";
  
  if (!webhookUrl || !webhookUrl.startsWith('http')) {
    db.settings.lastSyncStatus = "Webhook URL not configured";
    writeDb(db);
    return { success: false, reason: "Google Sheets Webhook URL not configured in Admin settings." };
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    clearTimeout(timeout);

    const text = await response.text();
    db.settings.lastSyncTimestamp = new Date().toISOString();
    db.settings.lastSyncStatus = `Success (${response.status})`;
    writeDb(db);

    return { success: true, status: response.status, responseText: text };
  } catch (error) {
    console.error('Google Sheets sync error:', error);
    db.settings.lastSyncTimestamp = new Date().toISOString();
    db.settings.lastSyncStatus = `Error: ${error.message}`;
    writeDb(db);
    return { success: false, error: error.message };
  }
}

// ====================
// ANALYTICS TRACKING
// ====================

// 1. Record Page Visit
app.post('/api/track/visit', (req, res) => {
  const { visitorId, referrer, device } = req.body;
  const db = readDb();
  const today = new Date().toISOString().split('T')[0];

  db.analytics.totalVisits = (db.analytics.totalVisits || 0) + 1;

  if (!db.analytics.visitorIds) db.analytics.visitorIds = [];
  if (visitorId && !db.analytics.visitorIds.includes(visitorId)) {
    db.analytics.visitorIds.push(visitorId);
    db.analytics.uniqueVisitors = (db.analytics.uniqueVisitors || 0) + 1;
  }

  // Daily tracker
  if (!db.analytics.dailyLogs) db.analytics.dailyLogs = {};
  if (!db.analytics.dailyLogs[today]) {
    db.analytics.dailyLogs[today] = { visits: 0, videoPlays: 0, interactions: 0, leads: 0 };
  }
  db.analytics.dailyLogs[today].visits += 1;

  writeDb(db);
  res.json({ success: true, totalVisits: db.analytics.totalVisits, uniqueVisitors: db.analytics.uniqueVisitors });
});

// 2. Record Video Play / Watch
app.post('/api/track/video-view', (req, res) => {
  const { videoId, videoTitle, videoType } = req.body;
  if (!videoId) return res.status(400).json({ error: "videoId required" });

  const db = readDb();
  const today = new Date().toISOString().split('T')[0];

  db.analytics.totalVideoPlays = (db.analytics.totalVideoPlays || 0) + 1;

  if (!db.analytics.videoViews) db.analytics.videoViews = {};
  if (!db.analytics.videoViews[videoId]) {
    db.analytics.videoViews[videoId] = {
      id: videoId,
      title: videoTitle || videoId,
      type: videoType || "video",
      plays: 0
    };
  }
  db.analytics.videoViews[videoId].plays += 1;

  // Daily log
  if (!db.analytics.dailyLogs) db.analytics.dailyLogs = {};
  if (!db.analytics.dailyLogs[today]) {
    db.analytics.dailyLogs[today] = { visits: 0, videoPlays: 0, interactions: 0, leads: 0 };
  }
  db.analytics.dailyLogs[today].videoPlays += 1;

  writeDb(db);
  res.json({ success: true, plays: db.analytics.videoViews[videoId].plays });
});

// 3. Record Section Interactivity
app.post('/api/track/interaction', (req, res) => {
  const { sectionId, action } = req.body;
  if (!sectionId) return res.status(400).json({ error: "sectionId required" });

  const db = readDb();
  const today = new Date().toISOString().split('T')[0];

  if (!db.analytics.sectionInteractions) db.analytics.sectionInteractions = {};
  if (!db.analytics.sectionInteractions[sectionId]) {
    db.analytics.sectionInteractions[sectionId] = {
      name: sectionId.charAt(0).toUpperCase() + sectionId.slice(1),
      count: 0
    };
  }
  db.analytics.sectionInteractions[sectionId].count += 1;

  // Daily log
  if (!db.analytics.dailyLogs) db.analytics.dailyLogs = {};
  if (!db.analytics.dailyLogs[today]) {
    db.analytics.dailyLogs[today] = { visits: 0, videoPlays: 0, interactions: 0, leads: 0 };
  }
  db.analytics.dailyLogs[today].interactions += 1;

  writeDb(db);
  res.json({ success: true, sectionId, count: db.analytics.sectionInteractions[sectionId].count });
});

// ====================
// APPOINTMENTS & LEADS
// ====================

// Book Appointment
app.post('/api/appointments', async (req, res) => {
  const { name, phone, email, date, dates, durationDays, city, mode, timeSlot, package: pkg, notes } = req.body;

  if (!name || !phone || !date) {
    return res.status(400).json({ error: "Name, phone, and wedding date are required." });
  }

  const db = readDb();
  const appointmentId = "APT-" + Date.now().toString().slice(-6);
  const timestamp = new Date().toISOString();

  const duration = parseInt(durationDays) || (Array.isArray(dates) && dates.length > 0 ? dates.length : 1);
  const formattedDates = Array.isArray(dates) ? dates : (date ? [date] : []);
  const displayDate = date;
  const dateWithDuration = duration > 1 && !displayDate.includes('Day') ? `${displayDate} (${duration} Days)` : displayDate;

  const newAppointment = {
    id: appointmentId,
    type: "Creative Consultation Appointment",
    name: name.trim(),
    phone: phone.trim(),
    email: (email || "").trim(),
    date: dateWithDuration,
    dates: formattedDates,
    durationDays: duration,
    city: (city || "Not Specified").trim(),
    mode: mode || "Virtual Video Call",
    timeSlot: timeSlot || "Afternoon (02:00 PM - 05:00 PM)",
    package: pkg || "Signature Collection",
    notes: (notes || "").trim(),
    status: "New",
    createdAt: timestamp
  };

  db.appointments.unshift(newAppointment);

  // Daily leads counter
  const today = timestamp.split('T')[0];
  if (!db.analytics.dailyLogs) db.analytics.dailyLogs = {};
  if (!db.analytics.dailyLogs[today]) {
    db.analytics.dailyLogs[today] = { visits: 0, videoPlays: 0, interactions: 0, leads: 0 };
  }
  db.analytics.dailyLogs[today].leads += 1;

  writeDb(db);

  // Forward to Google Sheets Webhook asynchronously
  const sheetPayload = {
    timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    type: "APPOINTMENT",
    id: appointmentId,
    name: newAppointment.name,
    phone: newAppointment.phone,
    email: newAppointment.email,
    eventDate: newAppointment.date,
    durationDays: duration,
    cityVenue: newAppointment.city,
    consultationMode: newAppointment.mode,
    timeSlot: newAppointment.timeSlot,
    preferredPackage: newAppointment.package,
    notes: newAppointment.notes
  };

  const syncResult = await syncRowToGoogleSheets(sheetPayload);

  // Pre-formatted WhatsApp link for couple to reach out immediately
  const waText = encodeURIComponent(
    `Hello Creative Cut Media! 🕊️\n\n` +
    `I have booked a consultation appointment:\n` +
    `• Booking Ref: ${appointmentId}\n` +
    `• Couple Names: ${newAppointment.name}\n` +
    `• Wedding Date(s): ${newAppointment.date}\n` +
    `• Duration: ${duration} Day${duration > 1 ? 's' : ''} of Coverage\n` +
    `• City / Venue: ${newAppointment.city}\n` +
    `• Consultation Mode: ${newAppointment.mode}\n` +
    `• Preferred Slot: ${newAppointment.timeSlot}\n` +
    `• Package Interest: ${newAppointment.package}\n\n` +
    `Looking forward to connecting with the team!`
  );

  const whatsappUrl = `https://wa.me/916375036989?text=${waText}`;

  res.json({
    success: true,
    appointmentId,
    whatsappUrl,
    googleSheetsSync: syncResult.success ? "Synced" : syncResult.reason || "Queued locally"
  });
});

// General Inquiry Form
app.post('/api/inquiries', async (req, res) => {
  const { name, phone, email, date, dates, durationDays, city, package: pkg, message } = req.body;

  if (!name || !phone || !date) {
    return res.status(400).json({ error: "Name, phone, and date are required." });
  }

  const db = readDb();
  const inquiryId = "INQ-" + Date.now().toString().slice(-6);
  const timestamp = new Date().toISOString();

  const duration = parseInt(durationDays) || (Array.isArray(dates) && dates.length > 0 ? dates.length : 1);
  const formattedDates = Array.isArray(dates) ? dates : (date ? [date] : []);
  const displayDate = date;
  const dateWithDuration = duration > 1 && !displayDate.includes('Day') ? `${displayDate} (${duration} Days)` : displayDate;

  const newInquiry = {
    id: inquiryId,
    type: "Date Availability Inquiry",
    name: name.trim(),
    phone: phone.trim(),
    email: (email || "").trim(),
    date: dateWithDuration,
    dates: formattedDates,
    durationDays: duration,
    city: (city || "Not Specified").trim(),
    package: pkg || "Signature Collection",
    message: (message || "").trim(),
    status: "New",
    createdAt: timestamp
  };

  db.inquiries.unshift(newInquiry);

  // Daily leads counter
  const today = timestamp.split('T')[0];
  if (!db.analytics.dailyLogs) db.analytics.dailyLogs = {};
  if (!db.analytics.dailyLogs[today]) {
    db.analytics.dailyLogs[today] = { visits: 0, videoPlays: 0, interactions: 0, leads: 0 };
  }
  db.analytics.dailyLogs[today].leads += 1;

  writeDb(db);

  // Forward to Google Sheets Webhook
  const sheetPayload = {
    timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    type: "INQUIRY",
    id: inquiryId,
    name: newInquiry.name,
    phone: newInquiry.phone,
    email: newInquiry.email,
    eventDate: newInquiry.date,
    durationDays: duration,
    cityVenue: newInquiry.city,
    preferredPackage: newInquiry.package,
    notes: newInquiry.message
  };

  const syncResult = await syncRowToGoogleSheets(sheetPayload);

  const waText = encodeURIComponent(
    `Hello Creative Cut Media! 🕊️\n\n` +
    `We would love to check availability for our wedding photography & cinematography:\n` +
    `• Inquiry Ref: ${inquiryId}\n` +
    `• Couple Names: ${newInquiry.name}\n` +
    `• Wedding Date(s): ${newInquiry.date}\n` +
    `• Duration: ${duration} Day${duration > 1 ? 's' : ''} of Coverage\n` +
    `• City / Venue: ${newInquiry.city}\n` +
    `• Preferred Collection: ${newInquiry.package}\n` +
    `• Phone: ${newInquiry.phone}\n` +
    `• Notes: ${newInquiry.message || 'Looking forward to timeless memories!'}`
  );

  const whatsappUrl = `https://wa.me/916375036989?text=${waText}`;

  res.json({
    success: true,
    inquiryId,
    whatsappUrl,
    googleSheetsSync: syncResult.success ? "Synced" : syncResult.reason || "Queued locally"
  });
});

// ====================
// ADMIN DASHBOARD APIS
// ====================

// Admin PIN Authentication
app.post('/api/admin/login', (req, res) => {
  const { pin } = req.body;
  const db = readDb();
  const configuredPin = (db.settings && db.settings.adminPin) || "2026";

  if (pin && pin.trim() === configuredPin.trim()) {
    return res.json({ success: true, token: "ccm_admin_session_" + Date.now() });
  }
  return res.status(401).json({ success: false, error: "Invalid Admin PIN. Please try again." });
});

// Dashboard Metrics & Overview
app.get('/api/admin/dashboard', (req, res) => {
  const db = readDb();
  
  // Calculate Section Interactivity rankings
  const sections = Object.entries(db.analytics.sectionInteractions || {}).map(([key, val]) => ({
    id: key,
    name: val.name,
    count: val.count
  }));

  sections.sort((a, b) => b.count - a.count);
  const totalInteractions = sections.reduce((sum, s) => sum + s.count, 0);

  const rankedSections = sections.map(s => ({
    ...s,
    percentage: totalInteractions > 0 ? Math.round((s.count / totalInteractions) * 100) : 0
  }));

  const mostInteractive = rankedSections.length > 0 ? rankedSections[0] : { name: "Awaiting visitor actions", count: 0, percentage: 0 };

  // Video popularity ranking
  const videos = Object.values(db.analytics.videoViews || {}).sort((a, b) => b.plays - a.plays);

  res.json({
    stats: {
      totalVisits: db.analytics.totalVisits || 0,
      uniqueVisitors: db.analytics.uniqueVisitors || 0,
      totalVideoPlays: db.analytics.totalVideoPlays || 0,
      totalAppointments: (db.appointments || []).length,
      totalInquiries: (db.inquiries || []).length,
      totalInteractions,
      mostInteractiveSection: mostInteractive
    },
    sectionRankings: rankedSections,
    videoPopularity: videos,
    appointments: db.appointments || [],
    inquiries: db.inquiries || [],
    settings: {
      googleSheetsWebhookUrl: db.settings?.googleSheetsWebhookUrl || "",
      lastSyncTimestamp: db.settings?.lastSyncTimestamp,
      lastSyncStatus: db.settings?.lastSyncStatus || "Not Configured"
    }
  });
});

// Update Appointment Status
app.post('/api/admin/appointment-status', (req, res) => {
  const { id, status } = req.body;
  const db = readDb();

  const apt = db.appointments.find(a => a.id === id);
  if (apt) {
    apt.status = status;
    writeDb(db);
    return res.json({ success: true, appointment: apt });
  }

  const inq = db.inquiries.find(i => i.id === id);
  if (inq) {
    inq.status = status;
    writeDb(db);
    return res.json({ success: true, inquiry: inq });
  }

  return res.status(404).json({ error: "Record not found" });
});

// Delete Record
app.delete('/api/admin/appointment/:id', (req, res) => {
  const { id } = req.params;
  const db = readDb();

  const initAptLen = db.appointments.length;
  db.appointments = db.appointments.filter(a => a.id !== id);

  const initInqLen = db.inquiries.length;
  db.inquiries = db.inquiries.filter(i => i.id !== id);

  if (db.appointments.length !== initAptLen || db.inquiries.length !== initInqLen) {
    writeDb(db);
    return res.json({ success: true, deletedId: id });
  }

  return res.status(404).json({ error: "Record not found" });
});

// Update Admin Settings (Google Sheets Webhook URL & PIN)
app.post('/api/admin/settings', (req, res) => {
  const { googleSheetsWebhookUrl, adminPin } = req.body;
  const db = readDb();

  if (!db.settings) db.settings = {};

  if (googleSheetsWebhookUrl !== undefined) {
    db.settings.googleSheetsWebhookUrl = googleSheetsWebhookUrl.trim();
  }
  if (adminPin !== undefined && adminPin.trim().length >= 4) {
    db.settings.adminPin = adminPin.trim();
  }

  writeDb(db);
  res.json({ success: true, settings: db.settings });
});

// Test Google Sheets Connection
app.post('/api/admin/test-sheets', async (req, res) => {
  const { webhookUrl } = req.body;
  const targetUrl = webhookUrl || (readDb().settings?.googleSheetsWebhookUrl);

  if (!targetUrl || !targetUrl.startsWith('http')) {
    return res.status(400).json({ success: false, error: "Please enter a valid HTTP/HTTPS Webhook URL." });
  }

  const testPayload = {
    timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    type: "TEST_PING",
    id: "TEST-001",
    name: "Creative Cut Media System Test",
    phone: "+91 6375036989",
    email: "test@creativecutmedia.com",
    eventDate: "2026-12-31",
    cityVenue: "Udaipur, Rajasthan",
    consultationMode: "System Health Ping",
    preferredPackage: "Royal Collection",
    notes: "Verifying Google Sheets connection from Creative Cut Media Admin Dashboard."
  };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testPayload),
      signal: controller.signal
    });
    clearTimeout(timeout);

    const responseText = await response.text();

    const db = readDb();
    db.settings.lastSyncTimestamp = new Date().toISOString();
    db.settings.lastSyncStatus = `Test Success (${response.status})`;
    writeDb(db);

    res.json({
      success: true,
      statusCode: response.status,
      responseText: responseText.slice(0, 300)
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Export CSV for Excel / Google Sheets
app.get('/api/admin/export-csv', (req, res) => {
  const db = readDb();
  const allLeads = [
    ...(db.appointments || []).map(a => ({
      ID: a.id,
      Type: "Appointment",
      Created: a.createdAt || "",
      Names: a.name,
      Phone: a.phone,
      Email: a.email,
      EventDate: a.date,
      CityVenue: a.city,
      ConsultationMode: a.mode,
      TimeSlot: a.timeSlot,
      Package: a.package,
      Status: a.status,
      Notes: (a.notes || "").replace(/"/g, '""')
    })),
    ...(db.inquiries || []).map(i => ({
      ID: i.id,
      Type: "Inquiry",
      Created: i.createdAt || "",
      Names: i.name,
      Phone: i.phone,
      Email: i.email,
      EventDate: i.date,
      CityVenue: i.city,
      ConsultationMode: "General Inquiry",
      TimeSlot: "N/A",
      Package: i.package,
      Status: i.status,
      Notes: (i.message || "").replace(/"/g, '""')
    }))
  ];

  const headers = ["ID", "Type", "Created At", "Couple Names", "Phone", "Email", "Event Date", "City / Venue", "Consultation Mode", "Time Slot", "Preferred Package", "Status", "Notes"];
  
  let csv = "\uFEFF"; // UTF-8 BOM for Microsoft Excel & Google Sheets
  csv += headers.join(",") + "\r\n";

  allLeads.forEach(row => {
    const values = [
      row.ID,
      row.Type,
      `"${row.Created}"`,
      `"${row.Names}"`,
      `"${row.Phone}"`,
      `"${row.Email}"`,
      `"${row.EventDate}"`,
      `"${row.CityVenue}"`,
      `"${row.ConsultationMode}"`,
      `"${row.TimeSlot}"`,
      `"${row.Package}"`,
      `"${row.Status}"`,
      `"${row.Notes}"`
    ];
    csv += values.join(",") + "\r\n";
  });

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename=creative_cut_media_leads.csv');
  res.send(csv);
});

// Fallback to index.html or admin.html
app.use((req, res) => {
  if (req.path === '/admin') {
    const adminPath = fs.existsSync(path.join(__dirname, 'public', 'admin.html'))
      ? path.join(__dirname, 'public', 'admin.html')
      : path.join(__dirname, 'admin.html');
    return res.sendFile(adminPath);
  }
  // If requesting a static file, attempt to send it from public/ or root
  if (req.path.includes('.')) {
    const cleanPath = req.path.replace(/^\//, '');
    const candidatePath = path.join(__dirname, 'public', cleanPath);
    if (fs.existsSync(candidatePath)) {
      return res.sendFile(candidatePath);
    }
    const rootCandidate = path.join(__dirname, cleanPath);
    if (fs.existsSync(rootCandidate)) {
      return res.sendFile(rootCandidate);
    }
    return res.status(404).send('Not Found');
  }
  const indexPath = fs.existsSync(path.join(__dirname, 'public', 'index.html'))
    ? path.join(__dirname, 'public', 'index.html')
    : path.join(__dirname, 'index.html');
  res.sendFile(indexPath);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Creative Cut Media Server running on http://localhost:${PORT}`);
    console.log(`Admin Dashboard available at http://localhost:${PORT}/admin`);
  });
}

module.exports = app;
