import { FESTIVAL } from "./config/festival.js";

const $ = (id) => document.getElementById(id);

const I18N = {
  mr: {
    announcementPrayer: "॥ श्री गणेशाय नमः ॥", announcementMotto: "गणपती बाप्पा मोरया", instagram: "Instagram", navLocation: "Location", navConnect: "Connect", brandTitle: "मिरा-भाईंदरचा विघ्नेश्वर", brandSub: "अधिकृत गणपती उत्सव", heroEyebrow: "मिरा-भाईंदर • गणपती उत्सव", heroTitle1: "मिरा-भाईंदरचा", heroTitle2: "विघ्नेश्वर", heroMotto: "बाप्पा आला… आनंद घेऊन आला! 🙏", heroText: "भक्ती, उत्सव, आगमन, विसर्जन, आठवणी, ठिकाण आणि अधिकृत अपडेट्स — सर्व माहिती एका सुंदर डिजिटल जागी.", explore: "उत्सव पाहा", findBappa: "बाप्पाचे ठिकाण", yearLabel: "वर्ष", spiritLabel: "भावना", spiritValue: "भक्ती • एकता", photoLabel: "॥ बाप्पा ॥", photoSub: "पवित्र क्षण", nextMilestone: "पुढील कार्यक्रम", utsavSection: "उत्सव", introTitle1: "एक श्रद्धा.", introTitle2: "एक उत्सव.", introLead: "विघ्नहर्त्याच्या चरणी भक्ती, उत्सवात एकता आणि प्रत्येक वर्षी नव्या आठवणी.", introText: "आवश्यक सर्व माहिती एका सोप्या जागी — दरवर्षीचे तपशील एका कॉन्फिगरेशन फाइलमधून सहज बदलता येतात.", aagmanLabel: "आगमन / AAGMAN", visarjanLabel: "विसर्जन / VISARJAN", calendar: "कॅलेंडरमध्ये जोडा", memoriesSection: "आठवणी", memoryTitle1: "क्षण", memoryTitle2: "अविस्मरणीय.", memoryText: "बाप्पाच्या आठवणींची दृश्य सफर. पुढील वर्षांचे फोटो config/festival.js मधून जोडा.", visitSection: "बाप्पाला भेट", visitTitle1: "भेटूया", visitTitle2: "बाप्पाला.", mapText: "Leaflet आणि OpenStreetMap वर आधारित मोफत इंटरॅक्टिव्ह नकाशा. ठिकाण बदलल्यास yearly configuration मध्ये फक्त coordinates बदला.", openMaps: "Google Maps मध्ये उघडा", mapLabel: "विघ्नेश्वर", profileSection: "अधिकृत प्रोफाइल", stay: "जोडलेले", connected: "रहा.", profileText: "नवीन फोटो, आगमन अपडेट्स आणि उत्सवातील क्षणांसाठी अधिकृत Instagram प्रोफाइलला फॉलो करा.", ctaKicker: "गणपती बाप्पा मोरया", ctaTitle1: "बाप्पाच्या आगमनाची", ctaTitle2: "वाट पाहूया.", viewSchedule: "उत्सवाचे वेळापत्रक पाहा ↓", navHome: "होम", navUtsav: "उत्सव", navGallery: "गॅलरी", navDonate: "देणगी", navMap: "ठिकाण", donationSection: "बाप्पासाठी योगदान", donationTitle1: "सेवेतून", donationTitle2: "तुमचा सहभाग.", donationText: "स्वेच्छेने योगदान देऊन गणपती उत्सवाच्या सेवेत सहभागी व्हा. तुमचा UPI तपशील yearly configuration मध्ये सुरक्षितपणे ठेवता येतो.", upiLabel: "UPI ID", copyUpi: "कॉपी", donateGooglePay: "Google Pay ने देणगी द्या", donationNote: "Google Pay मध्ये UPI payment request उघडेल. पैसे पाठवण्यापूर्वी तपशील तपासा.", marquee1: "भक्ती", marquee2: "आगमन", marquee3: "विसर्जन", marquee4: "आठवणी", marquee5: "एकता"
  },
  en: {
    announcementPrayer: "॥ Shri Ganeshaya Namah ॥", announcementMotto: "Ganpati Bappa Morya", instagram: "Instagram", navLocation: "Location", navConnect: "Connect", brandTitle: "Mira-Bhayander Cha Vighneshwar", brandSub: "OFFICIAL GANPATI UTSAV", heroEyebrow: "MIRA-BHAYANDER • GANPATI UTSAV", heroTitle1: "Mira-Bhayander Cha", heroTitle2: "Vighneshwar", heroMotto: "Bappa has arrived… bringing joy! 🙏", heroText: "Devotion, celebration, Aagman, Visarjan, memories, location and official updates — beautifully brought together in one digital home.", explore: "Explore Utsav", findBappa: "Find Bappa", yearLabel: "YEAR", spiritLabel: "SPIRIT", spiritValue: "Devotion • Unity", photoLabel: "॥ BAPPA ॥", photoSub: "DIVINE MOMENTS", nextMilestone: "NEXT MILESTONE", utsavSection: "THE UTSAV", introTitle1: "One Faith.", introTitle2: "One Celebration.", introLead: "Devotion at Bappa's feet, unity in celebration and new memories every year.", introText: "Everything important is presented in one calm, easy-to-use space — with yearly details controlled from one simple configuration file.", aagmanLabel: "AAGMAN / आगमन", visarjanLabel: "VISARJAN / विसर्जन", calendar: "Add to Calendar", memoriesSection: "MEMORIES", memoryTitle1: "Moments", memoryTitle2: "To Remember.", memoryText: "A visual archive of Bappa. Add future-year photos through config/festival.js.", visitSection: "VISIT BAPPA", visitTitle1: "Come Meet", visitTitle2: "Bappa.", mapText: "Free interactive mapping powered by Leaflet and OpenStreetMap. Change the coordinates in the yearly configuration whenever the venue changes.", openMaps: "Open in Google Maps", mapLabel: "VIGHNESHWAR", profileSection: "OFFICIAL PROFILE", stay: "Stay", connected: "Connected.", profileText: "Follow the official Instagram profile for fresh photos, Aagman updates and festival moments.", ctaKicker: "GANPATI BAPPA MORAYA", ctaTitle1: "Let's await", ctaTitle2: "Bappa's arrival.", viewSchedule: "View Festival Schedule ↓", navHome: "Home", navUtsav: "Utsav", navGallery: "Gallery", navDonate: "Donate", navMap: "Map", donationSection: "SUPPORT BAPPA", donationTitle1: "Seva through", donationTitle2: "your support.", donationText: "Support the Ganpati Utsav with a voluntary contribution. Your UPI details stay in the yearly configuration file.", upiLabel: "UPI ID", copyUpi: "Copy", donateGooglePay: "Donate with Google Pay", donationNote: "Google Pay will open with a UPI payment request. You can review the details before paying.", marquee1: "DEVOTION", marquee2: "AAGMAN", marquee3: "VISARJAN", marquee4: "MEMORIES", marquee5: "COMMUNITY"
  }
};

function makeDate(date, time) { return new Date(`${date}T${time}:00`); }
function dateText(date, time, lang = document.documentElement.lang) {
  return makeDate(date, time).toLocaleDateString(lang === "mr" ? "mr-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric" });
}
function timeText(date, time, lang = document.documentElement.lang) {
  return makeDate(date, time).toLocaleTimeString(lang === "mr" ? "mr-IN" : "en-IN", { hour: "numeric", minute: "2-digit" });
}

function applyLanguage(lang) {
  const dict = I18N[lang] || I18N.mr;
  document.documentElement.lang = lang;
  document.documentElement.dataset.language = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll(".switch-option").forEach((btn) => btn.classList.toggle("active", btn.dataset.lang === lang));
  updateDynamicText(lang);
  localStorage.setItem("vighneshwar-language", lang);
}

function updateDynamicText(lang = document.documentElement.lang || "mr") {
  const year = FESTIVAL.year;
  $("announcementYear").textContent = year;
  $("heroYear").textContent = year;
  $("footerYear").textContent = year;
  $("aagmanDate").textContent = dateText(FESTIVAL.aagman.date, FESTIVAL.aagman.time, lang);
  $("aagmanTitle").textContent = lang === "mr" ? FESTIVAL.aagman.title : "Bappa's Aagman";
  $("aagmanTime").textContent = `${timeText(FESTIVAL.aagman.date, FESTIVAL.aagman.time, lang)} • ${lang === "mr" ? "मिरा-भाईंदरचा विघ्नेश्वर आगमन" : FESTIVAL.aagman.description}`;
  $("visarjanDate").textContent = dateText(FESTIVAL.visarjan.date, FESTIVAL.visarjan.time, lang);
  $("visarjanTitle").textContent = lang === "mr" ? FESTIVAL.visarjan.title : "Bappa's Visarjan";
  $("visarjanTime").textContent = `${timeText(FESTIVAL.visarjan.date, FESTIVAL.visarjan.time, lang)} • ${lang === "mr" ? "मिरा-भाईंदरचा विघ्नेश्वर विसर्जन" : FESTIVAL.visarjan.description}`;
  $("heroEventTitle").textContent = lang === "mr" ? FESTIVAL.aagman.title : "Bappa's Aagman";
  $("heroEventDate").textContent = dateText(FESTIVAL.aagman.date, FESTIVAL.aagman.time, lang);
}

function calendarUrl(event) {
  const start = makeDate(event.date, event.time);
  const end = new Date(start.getTime() + 60 * 60 * 1000);
  const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const params = new URLSearchParams({ action: "TEMPLATE", text: event.title, dates: `${fmt(start)}/${fmt(end)}`, details: `${event.description}\n\nhttps://mirabhayanderchavighneshwar.cc.cd/`, location: FESTIVAL.location.address });
  return `https://calendar.google.com/calendar/render?${params}`;
}

document.querySelectorAll("[data-cal]").forEach((button) => button.addEventListener("click", () => {
  const event = button.dataset.cal === "aagman" ? FESTIVAL.aagman : FESTIVAL.visarjan;
  window.open(calendarUrl(event), "_blank", "noopener");
}));

document.querySelectorAll("[data-lang]").forEach((button) => button.addEventListener("click", () => applyLanguage(button.dataset.lang)));

function setupTheme() {
  const saved = localStorage.getItem("vighneshwar-theme");
  const initial = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.dataset.theme = initial;
  updateThemeButton(initial);
  $("themeToggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("vighneshwar-theme", next);
    updateThemeButton(next);
    setMapTheme(next);
  });
}
function updateThemeButton(theme) {
  $("themeIcon").textContent = theme === "dark" ? "☾" : "☼";
  $("themeLabel").textContent = theme === "dark" ? "Dark" : "Light";
}

const gallery = $("galleryGrid");
function renderGallery() {
  if (!gallery) return;
  gallery.innerHTML = "";
  if (FESTIVAL.gallery?.length) {
    FESTIVAL.gallery.forEach((source, index) => {
      const item = document.createElement("div"); item.className = "gallery-item";
      const img = document.createElement("img"); img.src = source; img.alt = `Mira-Bhayander Cha Vighneshwar ${FESTIVAL.year} photo ${index + 1}`; img.loading = "lazy";
      const caption = document.createElement("div"); caption.className = "gallery-caption"; caption.textContent = "Mira-Bhayander Cha Vighneshwar";
      item.append(img, caption); gallery.appendChild(item);
    });
  } else gallery.innerHTML = `<div class="gallery-empty">Add yearly photos in <strong>config/festival.js</strong>.</div>`;
}

let mapInstance = null;
let lightMapLayer = null;
let darkMapLayer = null;

function initializeMap() {
  if (typeof L === "undefined" || !$("freeMap")) return;
  const position = [Number(FESTIVAL.location.lat), Number(FESTIVAL.location.lng)];
  mapInstance = L.map("freeMap", { zoomControl: true, scrollWheelZoom: false, attributionControl: true }).setView(position, 16);

  const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions" target="_blank" rel="noopener">CARTO</a>';
  lightMapLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution });
  darkMapLayer = L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", { maxZoom: 20, attribution });

  const theme = document.documentElement.dataset.theme || "light";
  (theme === "dark" ? darkMapLayer : lightMapLayer).addTo(mapInstance);

  const icon = L.divIcon({
    className: "bappa-marker",
    html: `<div class="map-marker-pin"><span>ॐ</span></div>`,
    iconSize: [48, 48], iconAnchor: [24, 24], popupAnchor: [0, -26]
  });

  const marker = L.marker(position, { icon }).addTo(mapInstance);
  marker.bindPopup(`<div class="map-popup"><strong>${FESTIVAL.location.name}</strong><p>${FESTIVAL.location.address}</p><a href="${FESTIVAL.location.mapsUrl}" target="_blank" rel="noopener">Open location ↗</a></div>`);
  marker.openPopup();
  setTimeout(() => mapInstance.invalidateSize(), 250);
}

function setMapTheme(theme) {
  if (!mapInstance || !lightMapLayer || !darkMapLayer) return;
  if (theme === "dark") {
    if (mapInstance.hasLayer(lightMapLayer)) mapInstance.removeLayer(lightMapLayer);
    if (!mapInstance.hasLayer(darkMapLayer)) darkMapLayer.addTo(mapInstance);
  } else {
    if (mapInstance.hasLayer(darkMapLayer)) mapInstance.removeLayer(darkMapLayer);
    if (!mapInstance.hasLayer(lightMapLayer)) lightMapLayer.addTo(mapInstance);
  }
  setTimeout(() => mapInstance.invalidateSize(), 100);
}

function setupAnimations() {
  document.querySelectorAll(".hero-content > *, .hero-visual, .section-kicker, .intro-head > *, .event-card, .value-card, .gallery-item, .map-shell, .connect-card, .donation-card, .final-cta > *").forEach((el, index) => {
    el.classList.add("reveal");
    if (el.matches(".event-card, .value-card, .gallery-item")) el.style.setProperty("--reveal-delay", `${Math.min(index * 45, 260)}ms`);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -45px" });

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  const heroVisual = document.querySelector(".hero-visual");
  if (heroVisual && window.matchMedia("(pointer:fine)").matches) {
    heroVisual.addEventListener("pointermove", (event) => {
      const rect = heroVisual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroVisual.style.setProperty("--mx", `${x * 12}px`);
      heroVisual.style.setProperty("--my", `${y * 12}px`);
    });
    heroVisual.addEventListener("pointerleave", () => {
      heroVisual.style.setProperty("--mx", "0px");
      heroVisual.style.setProperty("--my", "0px");
    });
  }

  const navLinks = [...document.querySelectorAll('.desktop-nav a')];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { threshold: 0.3, rootMargin: '-20% 0px -55% 0px' });
  sections.forEach((section) => navObserver.observe(section));
}


setupTheme();
applyLanguage(localStorage.getItem("vighneshwar-language") || "mr");
renderGallery();
$("mapName").textContent = FESTIVAL.location.name;
$("mapAddress").textContent = FESTIVAL.location.address;
$("mapsLink").href = FESTIVAL.location.mapsUrl;
$("mapsLinkTop").href = FESTIVAL.location.mapsUrl;
initializeMap();
setupAnimations();


/* Donation / UPI */
const upiDisplay = $("upiDisplay");
const copyUpi = $("copyUpi");
const donateButton = $("donateButton");
const customAmount = $("customAmount");
let selectedAmount = 101;

function refreshDonationUI() {
  if (upiDisplay) upiDisplay.textContent = FESTIVAL.donation?.upiId || "YOUR-UPI-ID@upi";
}

document.querySelectorAll(".amount-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".amount-chip").forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    selectedAmount = Number(chip.dataset.amount);
    if (customAmount) customAmount.value = "";
  });
});

if (customAmount) {
  customAmount.addEventListener("input", () => {
    document.querySelectorAll(".amount-chip").forEach((item) => item.classList.remove("active"));
    const value = Number(customAmount.value);
    if (value > 0) selectedAmount = value;
  });
}

function buildGooglePayUrl() {
  const donation = FESTIVAL.donation || {};
  const upiId = String(donation.upiId || "").trim();
  const payee = String(donation.payeeName || "Mira-Bhayander Cha Vighneshwar").trim();
  const note = String(donation.note || "Ganpati Utsav Donation").trim();
  const amount = Number(selectedAmount);
  if (!upiId || upiId === "YOUR-UPI-ID@upi") {
    alert(document.documentElement.lang === "mr" ? "कृपया config/festival.js मध्ये तुमचा UPI ID जोडा." : "Please add the real UPI ID in config/festival.js first.");
    return null;
  }
  const params = new URLSearchParams({ pa: upiId, pn: payee, tn: note, cu: donation.currency || "INR" });
  if (amount > 0) params.set("am", amount.toFixed(2));
  return `gpay://upi/pay?${params.toString()}`;
}

if (copyUpi) {
  copyUpi.addEventListener("click", async () => {
    const value = FESTIVAL.donation?.upiId || "";
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      const lang = document.documentElement.lang || "en";
      copyUpi.textContent = lang === "mr" ? "कॉपी झाले" : "Copied";
      setTimeout(() => { copyUpi.textContent = lang === "mr" ? "कॉपी" : "Copy"; }, 1600);
    } catch {
      window.prompt("Copy UPI ID", value);
    }
  });
}

if (donateButton) {
  donateButton.addEventListener("click", () => {
    const url = buildGooglePayUrl();
    if (!url) return;
    window.location.href = url;
  });
}

refreshDonationUI();
