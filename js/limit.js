// =====================
// limit.js (FINAL FIXED + STABLE FLOW)
// =====================

// CONFIG
const MAX_USAGE = 5;
const RESET_TIME = 12 * 60 * 60 * 1000; // 12 hours
const COOLDOWN_TIME = 30 * 1000;        // 30 sec

// STATE
let smartUsage = 0;
let lastReset = 0;
let cooldown = false;
let cooldownTimer = null;
let cooldownReady = false; // 🔥 FIX: allow next solve after timer

// =====================
// INIT
// =====================
function initLimit() {

  smartUsage = parseInt(localStorage.getItem("smartUsage"));
  if (isNaN(smartUsage)) smartUsage = 0;

  lastReset = parseInt(localStorage.getItem("lastReset"));
  if (isNaN(lastReset)) lastReset = Date.now();

  checkReset();
  updateCounter();
}

// =====================
// RESET AFTER 12 HOURS
// =====================
function checkReset() {

  const now = Date.now();

  if (now - lastReset >= RESET_TIME) {

    smartUsage = 0;
    lastReset = now;

    localStorage.setItem("smartUsage", smartUsage);
    localStorage.setItem("lastReset", lastReset);
  }
}

// =====================
// MAIN CHECK
// =====================
function checkLimit(type = "solver") {

  checkReset();

  if (type === "percentage") return true;

  // 🔥 AFTER TIMER FINISH → ALLOW ONE SOLVE
  if (cooldownReady) {

    cooldownReady = false; // consume permission

    updateCounter();

    return true; // ✅ SOLVE ALLOWED
  }

  // NORMAL USAGE FLOW
  if (smartUsage < MAX_USAGE) {

    smartUsage++;

    localStorage.setItem("smartUsage", smartUsage);
    updateCounter();

    return true;
  }

  // 🔴 LIMIT REACHED → START TIMER
  startCooldown();
  return false;
}

// =====================
// COOLDOWN SYSTEM (30s AFTER 5/5)
// =====================
function startCooldown() {

  if (cooldown) return;

  cooldown = true;

  let timeLeft = COOLDOWN_TIME / 1000;

  updateCooldownUI(timeLeft);

  cooldownTimer = setInterval(() => {

    timeLeft--;

    updateCooldownUI(timeLeft);

    if (timeLeft <= 0) {

      clearInterval(cooldownTimer);

      cooldown = false;

      // 🔥 IMPORTANT FIX:
      // unlock NEXT solve only once
      cooldownReady = true;

      smartUsage = MAX_USAGE; // keep 5/5 stable

      localStorage.setItem("smartUsage", smartUsage);

      updateCounter();
    }

  }, 1000);
}

// =====================
// UI COUNTER
// =====================
function updateCounter() {

  const el = document.getElementById("usageCounter");
  if (!el) return;

  el.innerHTML = `Free Uses: ${smartUsage}/${MAX_USAGE}`;
}

// =====================
// COOLDOWN UI
// =====================
function updateCooldownUI(sec) {

  const el = document.getElementById("usageCounter");
  if (!el) return;

  el.innerHTML = `⏳ Next solve in ${sec}s... (5/5 locked)`;
}

// =====================
// SAFE ERROR
// =====================
function showErrorSafe(msg) {

  if (typeof showError === "function") {
    showError(msg);
  } else {
    alert(msg);
  }
}

// =====================
// MANUAL RESET
// =====================
function resetUsage() {

  localStorage.removeItem("smartUsage");
  localStorage.removeItem("lastReset");

  smartUsage = 0;
  cooldown = false;
  cooldownReady = false;

  if (cooldownTimer) clearInterval(cooldownTimer);

  updateCounter();
}