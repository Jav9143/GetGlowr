const translations = {
  en: {
    title: "Open in Your Browser",
    subtitle: "To download the app, please open this page in Safari or Chrome",
    step1: "Tap the <strong>three dots</strong> menu (...) in the top right corner",
    step2: "Select <strong>\"Open in browser\"</strong>",
    step3: "You'll be automatically redirected to download the app",
    tip: "Tip: Look for the share or options icon in TikTok's interface",
    indicator: "Tap here",
    indicatorExtra: "(Open in Browser)"
  },
  es: {
    title: "Abrir en tu Navegador",
    subtitle: "Para descargar la app, por favor abre esta página en Safari o Chrome",
    step1: "Pulsa en el menú de los <strong>tres puntitos</strong> (...) arriba a la derecha",
    step2: "Selecciona <strong>\"Abrir en el navegador\"</strong>",
    step3: "Serás redirigido automáticamente a la App Store",
    tip: "Consejo: Busca el icono de compartir u opciones en TikTok",
    indicator: "Pulsa aquí",
    indicatorExtra: "(Abrir en el Navegador)"
  }
};

const IOS_LINK = "https://apps.apple.com/es/app/glowr-maximiza-tu-atractivo/id6755443605";
const ANDROID_LINK = "https://play.google.com/store/apps/details?id=com.glowr.facialanalysis&hl=es";
const ANDROID_INTENT = "intent://details?id=com.glowr.facialanalysis&hl=es#Intent;scheme=market;package=com.android.vending;end;";

function detectLanguage() {
  const lang = navigator.language || navigator.userLanguage;
  return lang.startsWith("es") ? "es" : "en";
}

function isTikTokBrowser() {
  const ua = (navigator.userAgent || navigator.vendor || window.opera).toLowerCase();
  
  // Comprehensive check for TikTok in-app browser on both iOS and Android
  // We use specific strings that are unique to the TikTok environment
  const tiktokStrings = ["tiktok", "ttwebview", "appsceletor", "musical_ly", "musically", "awesomesdk"];
  const isTikTok = tiktokStrings.some(str => ua.includes(str));
  
  // Only detect as TikTok if one of the specific strings is present
  console.log("Is TikTok Browser Detection:", isTikTok, "UA:", ua);
  return isTikTok;
}

function getMobileOperatingSystem() {
  const userAgent = navigator.userAgent || navigator.vendor || window.opera;
  if (/android/i.test(userAgent)) return "android";
  if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) return "ios";
  return "unknown";
}

function applyTranslations(lang) {
  const t = translations[lang];
  document.getElementById("title").innerText = t.title;
  document.getElementById("subtitle").innerText = t.subtitle;
  document.getElementById("step-1").innerHTML = t.step1;
  document.getElementById("step-2").innerHTML = t.step2;
  document.getElementById("step-3").innerHTML = t.step3;
  document.getElementById("tip").innerText = t.tip;
  document.getElementById("indicator-text").innerText = t.indicator;
  document.getElementById("indicator-extra").innerText = t.indicatorExtra;
  document.title = `Glowr - ${t.title}`;
}

function initTilt() {
  const card = document.getElementById("steps-card");
  if (!card) return;

  const handleMove = (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX || e.touches?.[0]?.clientX) - rect.left;
    const y = (e.clientY || e.touches?.[0]?.clientY) - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;
    
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleLeave = () => {
    card.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
  };

  const handleEnter = () => {
    card.style.transform = `scale(1.02)`;
  };

  card.addEventListener("mousemove", handleMove);
  card.addEventListener("mouseleave", handleLeave);
  card.addEventListener("mouseenter", handleEnter);
  card.addEventListener("touchmove", handleMove);
  card.addEventListener("touchend", handleLeave);
}

function handleRedirection() {
  const isTikTok = isTikTokBrowser();
  const os = getMobileOperatingSystem();
  
  // As requested: Revert Android to auto-redirect immediately
  if (os === "android") {
    window.location.href = ANDROID_LINK;
  } else if (os === "ios" && !isTikTok) {
    // Keep TikTok guard only for iOS users
    window.location.href = IOS_LINK;
  }
}

function init() {
  const lang = detectLanguage();
  applyTranslations(lang);
  initTilt();
  handleRedirection();
}

document.addEventListener("DOMContentLoaded", init);
