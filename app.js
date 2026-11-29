// ==========================================
// SUPABASE CONFIG (Change key/URL here later)
// ==========================================
const SUPABASE_URL = "https://khkdxkivxogfdyhhdrya.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_-Qb_0CM-GzGNw8cSvYj9aw_rDs1-K5e";

const BASE_PRODUCTS_KEY = "scanbazaar_catalog_v1";
const BASE_INVOICE_NO_KEY = "scanbazaar_invoice_seq_v1";
const BASE_BILLS_CACHE_KEY = "scanbazaar_bills_cache_v1";
const BASE_SHOP_PROFILE_KEY = "scanbazaar_shop_profile_v1";

const DEFAULT_SHOP_PROFILE = {
  name: "SCANBAZAAR",
  address: "",
  phone: ""
};

const STARTER_PRODUCTS = [
  { code: "8901058851201", name: "Maggi 2-Min Noodles 70g", price: 14 },
  { code: "8901725121015", name: "Sunfeast Dark Fantasy 75g", price: 30 },
  { code: "8901030865242", name: "Tata Salt 1kg", price: 28 },
  { code: "8901207021011", name: "Parle-G Gold Biscuits", price: 10 },
  { code: "8901063092716", name: "Britannia Good Day 100g", price: 20 },
  { code: "8906007280014", name: "Fortune Sunlite Oil 1L", price: 145 },
  { code: "8901030000000", name: "Aashirvaad Atta 5kg", price: 245 },
  { code: "8901786101012", name: "Everest Turmeric Powder 100g", price: 38 },
  { code: "8901786102019", name: "Everest Red Chilli Powder 100g", price: 52 },
  { code: "8901786103016", name: "Everest Coriander Powder 100g", price: 42 },
  { code: "8902167000115", name: "MDH Garam Masala 100g", price: 98 },
  { code: "8904043905010", name: "Tata Sampann Moong Dal 1kg", price: 175 },
  { code: "8901192101014", name: "Catch Black Pepper 50g", price: 75 },

  // Tea & Beverages
  { code: "8901030384119", name: "Brooke Bond Red Label Tea 250g", price: 135 },
  { code: "8901052003014", name: "Tata Tea Premium 250g", price: 140 },

  // Snacks & Biscuits
  { code: "8904004400424", name: "Haldiram Bhujia Sev 200g", price: 60 },
  { code: "8901063012012", name: "Britannia Good Day Butter 120g", price: 25 },
  { code: "8901233024019", name: "Cadbury Dairy Milk 50g", price: 45 },

  // Dairy
  { code: "8901262010054", name: "Amul Butter 100g", price: 58 },

  // Personal Care
  { code: "8901314010524", name: "Colgate Strong Teeth 100g", price: 65 },
  { code: "8901207010118", name: "Dabur Red Toothpaste 150g", price: 95 },
  { code: "8901571004112", name: "Sensodyne Fresh Mint 75g", price: 140 },
  { code: "8901088012116", name: "Parachute Coconut Oil 200ml", price: 85 },
  { code: "8901207022111", name: "Dabur Amla Hair Oil 180ml", price: 90 },
  { code: "8901030421111", name: "Clinic Plus Shampoo 175ml", price: 120 },
  { code: "4902430752115", name: "Head & Shoulders Shampoo 180ml", price: 180 },
  { code: "8901396321013", name: "Dettol Soap 75g", price: 40 },
  { code: "8901030551115", name: "Lifebuoy Handwash Refill 200ml", price: 55 },
  { code: "8901030901118", name: "Savlon Antiseptic Liquid 200ml", price: 88 },

  // Household Cleaning
  { code: "8901030695444", name: "Surf Excel Easy Wash 1kg", price: 155 },
  { code: "8901030704412", name: "Vim Dishwash Bar 135g", price: 20 },
  { code: "8901396342117", name: "Harpic Power Plus 500ml", price: 99 },
  { code: "8901396332118", name: "Lizol Floor Cleaner 500ml", price: 110 },
  { code: "8901030801111", name: "Rin Detergent Bar 250g", price: 30 },

  // Pulses & Grains
  { code: "890001000101", name: "Loose Basmati Rice 1kg", price: 95 },
  { code: "890001000102", name: "Loose Toor Dal 1kg", price: 160 },
  { code: "890001000103", name: "Loose Chana Dal 1kg", price: 88 },
  { code: "890001000104", name: "Loose Sugar 1kg", price: 44 },
  { code: "890001000105", name: "Mustard Oil 1L", price: 150 },
  { code: "890001000106", name: "Besan 1kg", price: 90 },
  { code: "890001000107", name: "Maida 1kg", price: 45 },
  { code: "890001000108", name: "Suji 1kg", price: 48 },
  { code: "890001000109", name: "Poha 1kg", price: 55 },
  { code: "890001000110", name: "Moong Dal 1kg", price: 120 },
  { code: "890001000111", name: "Urad Dal 1kg", price: 135 },
  { code: "890001000112", name: "Kabuli Chana 1kg", price: 140 },
  { code: "890001000113", name: "Rajma 1kg", price: 150 },
  { code: "LOOSE-RICE-1KG", name: "Miniket Rice (1 kg)", price: 58 },
  { code: "LOOSE-DAL-1KG", name: "Masoor Dal (1 kg)", price: 110 }
];

const sbClient =
  window.supabase &&
  SUPABASE_URL.startsWith("https://") &&
  SUPABASE_ANON_KEY &&
  !SUPABASE_ANON_KEY.startsWith("PASTE_")
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true
        }
      })
    : null;

let currentUser = null;
let activeScopeKey = "guest";
let clockTimerStarted = false;
let authMode = "login"; // "login" | "signup"

let catalog = [];
let invoiceNo = 1001;
let billsHistory = [];
let shopProfile = { ...DEFAULT_SHOP_PROFILE };
let cart = [];
let undoHistory = [];
let lastScannedBarcode = "";
let lastCameraCode = "";
let lastCameraTime = 0;

let mediaStream = null;
let scanLoopTimer = null;
let zxingReader = null;

// DOM Elements
const bootScreen = document.getElementById("bootScreen");
const authScreen = document.getElementById("authScreen");
const appWorkspace = document.getElementById("appWorkspace");
const topbarActions = document.getElementById("topbarActions");

const tabLogin = document.getElementById("tabLogin");
const tabSignup = document.getElementById("tabSignup");
const authForm = document.getElementById("authForm");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");
const authSubmitBtn = document.getElementById("authSubmitBtn");
const authMsg = document.getElementById("authMsg");

const openHistoryBtn = document.getElementById("openHistoryBtn");
const openSettingsBtn = document.getElementById("openSettingsBtn");
const logoutBtn = document.getElementById("logoutBtn");
const topShopName = document.getElementById("topShopName");
const printShopName = document.getElementById("printShopName");
const printShopMeta = document.getElementById("printShopMeta");

const statusBadge = document.getElementById("statusBadge");
const catalogCount = document.getElementById("catalogCount");
const viewportBox = document.getElementById("viewportBox");
const videoEl = document.getElementById("videoPreview");
const scanGuide = document.getElementById("scanGuide");
const scannerIdleUi = document.getElementById("scannerIdleUi");
const stopCamBtn = document.getElementById("stopCamBtn");
const viewportMsg = document.getElementById("viewportMsg");
const feedbackText = document.getElementById("feedbackText");
const searchInput = document.getElementById("searchInput");
const catalogList = document.getElementById("catalogList");
const billTableBody = document.getElementById("billTableBody");
const grandTotalText = document.getElementById("grandTotalText");
const billSummaryMeta = document.getElementById("billSummaryMeta");
const invoiceLabel = document.getElementById("invoiceLabel");
const billDateText = document.getElementById("billDateText");
const receiptMeta = document.getElementById("receiptMeta");
const paymentMethod = document.getElementById("paymentMethod");
const customerPhone = document.getElementById("customerPhone");

const looseNameInput = document.getElementById("looseName");
const looseQtyInput = document.getElementById("looseQty");
const looseAmountInput = document.getElementById("looseAmount");

const historyModal = document.getElementById("historyModal");
const historyList = document.getElementById("historyList");
const historySearchInput = document.getElementById("historySearchInput");
const todayTotalVal = document.getElementById("todayTotalVal");
const todayCashVal = document.getElementById("todayCashVal");
const todayUpiVal = document.getElementById("todayUpiVal");
const todayUdhaarVal = document.getElementById("todayUdhaarVal");

const settingsModal = document.getElementById("settingsModal");
const shopNameInput = document.getElementById("shopNameInput");
const shopAddressInput = document.getElementById("shopAddressInput");
const shopPhoneInput = document.getElementById("shopPhoneInput");

// ==========================================
// USER-SCOPED STORAGE & SHOP PROFILE
// ==========================================
function scopedKey(baseKey) {
  return `${baseKey}__${activeScopeKey}`;
}

function loadUserState(user) {
  activeScopeKey = user && user.id ? user.id : "guest";
  catalog = loadCatalog();
  invoiceNo = loadInvoiceNumber();
  billsHistory = loadCachedBills();
  shopProfile = loadShopProfile();
  cart = [];
  undoHistory = [];
  lastScannedBarcode = "";
  lastCameraCode = "";
  lastCameraTime = 0;
  customerPhone.value = "";
  applyShopBranding();
  renderCatalog(searchInput.value);
  renderBill();
  renderHistoryModal();
}

function loadCatalog() {
  try {
    const key = scopedKey(BASE_PRODUCTS_KEY);
    const saved = localStorage.getItem(key);
    if (!saved) {
      localStorage.setItem(key, JSON.stringify(STARTER_PRODUCTS));
      return [...STARTER_PRODUCTS];
    }
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(key, JSON.stringify(STARTER_PRODUCTS));
      return [...STARTER_PRODUCTS];
    }
    const byCode = new Map(parsed.map((p) => [String(p.code).toLowerCase(), p]));
    STARTER_PRODUCTS.forEach((sp) => {
      if (!byCode.has(sp.code.toLowerCase())) {
        byCode.set(sp.code.toLowerCase(), sp);
      }
    });
    const merged = Array.from(byCode.values());
    localStorage.setItem(key, JSON.stringify(merged));
    return merged;
  } catch {
    return [...STARTER_PRODUCTS];
  }
}

function saveCatalog() {
  localStorage.setItem(scopedKey(BASE_PRODUCTS_KEY), JSON.stringify(catalog));
}

function loadInvoiceNumber() {
  const saved = parseInt(localStorage.getItem(scopedKey(BASE_INVOICE_NO_KEY)) || "1001", 10);
  return Number.isNaN(saved) ? 1001 : saved;
}

function setInvoiceNumber(num) {
  const cleanNum = Math.max(1001, parseInt(num, 10) || 1001);
  invoiceNo = cleanNum;
  localStorage.setItem(scopedKey(BASE_INVOICE_NO_KEY), String(invoiceNo));
  invoiceLabel.textContent = `Bill #${invoiceNo}`;
}

function incrementInvoiceNumber() {
  setInvoiceNumber(invoiceNo + 1);
}

function loadCachedBills() {
  try {
    const saved = localStorage.getItem(scopedKey(BASE_BILLS_CACHE_KEY));
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCachedBills() {
  try {
    localStorage.setItem(scopedKey(BASE_BILLS_CACHE_KEY), JSON.stringify(billsHistory.slice(0, 200)));
  } catch {}
}

function loadShopProfile() {
  try {
    const saved = localStorage.getItem(scopedKey(BASE_SHOP_PROFILE_KEY));
    if (!saved) return { ...DEFAULT_SHOP_PROFILE };
    const parsed = JSON.parse(saved);
    return {
      name: String(parsed.name || "").trim() || DEFAULT_SHOP_PROFILE.name,
      address: String(parsed.address || "").trim(),
      phone: String(parsed.phone || "").trim()
    };
  } catch {
    return { ...DEFAULT_SHOP_PROFILE };
  }
}

function saveShopProfileLocal() {
  localStorage.setItem(scopedKey(BASE_SHOP_PROFILE_KEY), JSON.stringify(shopProfile));
}

function applyShopBranding() {
  const displayName = shopProfile.name || "SCANBAZAAR";
  topShopName.textContent = displayName;
  printShopName.textContent = displayName.toUpperCase();
  const metaParts = [];
  if (shopProfile.address) metaParts.push(shopProfile.address);
  if (shopProfile.phone) metaParts.push(`Ph: ${shopProfile.phone}`);
  printShopMeta.textContent = metaParts.join(" | ");
}

function openSettingsModal() {
  shopNameInput.value =
    shopProfile.name === "SCANBAZAAR" && !shopProfile.address && !shopProfile.phone
      ? ""
      : shopProfile.name;
  shopAddressInput.value = shopProfile.address;
  shopPhoneInput.value = shopProfile.phone;
  settingsModal.classList.add("open");
  settingsModal.setAttribute("aria-hidden", "false");
}

function closeSettingsModal() {
  settingsModal.classList.remove("open");
  settingsModal.setAttribute("aria-hidden", "true");
}

function getFormattedDateTime(isoString = null) {
  const dt = isoString ? new Date(isoString) : new Date();
  if (Number.isNaN(dt.getTime())) return "--";
  return dt.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}

function isSameLocalDay(isoString, refDate = new Date()) {
  const dt = new Date(isoString);
  if (Number.isNaN(dt.getTime())) return false;
  return (
    dt.getFullYear() === refDate.getFullYear() &&
    dt.getMonth() === refDate.getMonth() &&
    dt.getDate() === refDate.getDate()
  );
}

function updateLiveClock() {
  billDateText.textContent = getFormattedDateTime();
}

// ==========================================
// AUTHENTICATION (EMAIL + PASSWORD AUTO-LOGIN)
// ==========================================
function setAuthMessage(msg, type = "error") {
  if (!msg) {
    authMsg.textContent = "";
    authMsg.className = "auth-msg";
    return;
  }
  authMsg.textContent = msg;
  authMsg.className = `auth-msg ${type}`;
}

function switchAuthTab(mode) {
  authMode = mode;
  setAuthMessage("");
  if (mode === "login") {
    tabLogin.classList.add("active");
    tabSignup.classList.remove("active");
    authPassword.setAttribute("autocomplete", "current-password");
    authSubmitBtn.textContent = "Sign In to Counter";
  } else {
    tabSignup.classList.add("active");
    tabLogin.classList.remove("active");
    authPassword.setAttribute("autocomplete", "new-password");
    authSubmitBtn.textContent = "Create Account & Login";
  }
}

function showAuthenticatedUI(user) {
  const isNewUser = !currentUser || (user && currentUser.id !== user.id);
  currentUser = user;
  setAuthMessage("");
  if (bootScreen) bootScreen.style.display = "none";
  authScreen.style.display = "none";
  appWorkspace.style.display = "grid";
  topbarActions.style.display = "";
  statusBadge.textContent = "Scanner Ready";

  if (!clockTimerStarted) {
    clockTimerStarted = true;
    updateLiveClock();
    setInterval(updateLiveClock, 30000);
  }

  if (isNewUser) {
    loadUserState(user);
  }

  pullProductsFromSupabase();
  syncInvoiceNumberFromSupabase();
  pullBillsFromSupabase();
  pullShopProfileFromSupabase();
}

function showLoggedOutUI() {
  currentUser = null;
  activeScopeKey = "guest";
  cart = [];
  undoHistory = [];
  stopCameraScanner();
  closeHistoryModal();
  closeSettingsModal();
  if (bootScreen) bootScreen.style.display = "none";
  appWorkspace.style.display = "none";
  topbarActions.style.display = "none";
  authScreen.style.display = "flex";
  topShopName.textContent = "ScanBazaar";
  statusBadge.textContent = "Signed Out";
  statusBadge.classList.remove("active");
}

async function handleAuthSubmit(e) {
  e.preventDefault();
  setAuthMessage("");

  if (!sbClient) {
    setAuthMessage("Supabase client not configured properly.", "error");
    return;
  }

  const email = authEmail.value.trim();
  const password = authPassword.value;

  if (!email || password.length < 6) {
    setAuthMessage("Enter a valid email and password (min 6 chars).", "error");
    return;
  }

  authSubmitBtn.disabled = true;
  authSubmitBtn.textContent = authMode === "login" ? "Signing in..." : "Creating account...";

  try {
    if (authMode === "login") {
      const { data, error } = await sbClient.auth.signInWithPassword({ email, password });
      if (error) {
        setAuthMessage(error.message || "Sign in failed.", "error");
        return;
      }
      if (data && data.session && data.session.user) {
        showAuthenticatedUI(data.session.user);
      }
    } else {
      const { data, error } = await sbClient.auth.signUp({ email, password });
      if (error) {
        setAuthMessage(error.message || "Could not create account.", "error");
        return;
      }
      if (data && data.session && data.session.user) {
        showAuthenticatedUI(data.session.user);
      } else {
        const signInRes = await sbClient.auth.signInWithPassword({ email, password });
        if (signInRes.data && signInRes.data.session && signInRes.data.session.user) {
          showAuthenticatedUI(signInRes.data.session.user);
        } else {
          setAuthMessage(
            "Account created. Disable 'Confirm email' in Supabase Auth if you want instant auto-login.",
            "info"
          );
        }
      }
    }
  } finally {
    authSubmitBtn.disabled = false;
    switchAuthTab(authMode);
  }
}

async function handleLogout() {
  if (sbClient) {
    await sbClient.auth.signOut();
  }
  showLoggedOutUI();
}

// ==========================================
// SUPABASE SYNC FUNCTIONS (PER-USER ISOLATED)
// ==========================================
async function syncProductToSupabase(product) {
  if (!sbClient || !navigator.onLine || !currentUser) return;
  const { error } = await sbClient
    .from("products")
    .upsert(
      {
        user_id: currentUser.id,
        barcode: product.code,
        name: product.name,
        price: Number(product.price),
        updated_at: new Date().toISOString()
      },
      { onConflict: "barcode" }
    );
  if (error) {
    console.error("Supabase product sync error:", error.message);
  }
}

async function pullProductsFromSupabase() {
  if (!sbClient || !navigator.onLine || !currentUser) return;
  const { data, error } = await sbClient
    .from("products")
    .select("barcode, name, price")
    .eq("user_id", currentUser.id)
    .order("updated_at", { ascending: false });

  if (error) {
    console.error("Supabase product fetch error:", error.message);
    return;
  }

  if (Array.isArray(data) && data.length > 0) {
    const cloudMap = new Map(catalog.map((p) => [p.code.toLowerCase(), p]));
    data.forEach((row) => {
      cloudMap.set(String(row.barcode).toLowerCase(), {
        code: String(row.barcode),
        name: String(row.name),
        price: Number(row.price)
      });
    });
    catalog = Array.from(cloudMap.values());
    saveCatalog();
    renderCatalog(searchInput.value);
  }
}

async function syncInvoiceNumberFromSupabase() {
  if (!sbClient || !navigator.onLine || !currentUser) return;
  const { data, error } = await sbClient
    .from("bills")
    .select("invoice_no")
    .eq("user_id", currentUser.id)
    .order("invoice_no", { ascending: false })
    .limit(1);

  if (error) {
    console.error("Supabase invoice sync error:", error.message);
    return;
  }

  if (Array.isArray(data) && data.length > 0) {
    const maxInv = parseInt(data[0].invoice_no, 10);
    if (!Number.isNaN(maxInv) && maxInv >= invoiceNo) {
      setInvoiceNumber(maxInv + 1);
    }
  }
}

async function pullBillsFromSupabase() {
  if (!sbClient || !navigator.onLine || !currentUser) {
    renderHistoryModal();
    return;
  }

  const { data, error } = await sbClient
    .from("bills")
    .select("id, invoice_no, customer_phone, payment_mode, items, total_amount, created_at")
    .eq("user_id", currentUser.id)
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    console.error("Supabase bills fetch error:", error.message);
    renderHistoryModal();
    return;
  }

  if (Array.isArray(data)) {
    billsHistory = data.map((row) => ({
      id: row.id || null,
      invoice_no: Number(row.invoice_no) || 0,
      customer_phone: row.customer_phone || "",
      payment_mode: row.payment_mode || "Cash",
      items: Array.isArray(row.items) ? row.items : [],
      total_amount: Number(row.total_amount) || 0,
      created_at: row.created_at || new Date().toISOString()
    }));
    saveCachedBills();

    const maxInv = billsHistory.reduce((max, b) => Math.max(max, b.invoice_no || 0), 0);
    if (maxInv >= invoiceNo) {
      setInvoiceNumber(maxInv + 1);
    }
  }

  renderHistoryModal();
}

async function saveBillToSupabase(billPayload) {
  billsHistory.unshift(billPayload);
  saveCachedBills();

  if (!sbClient || !navigator.onLine || !currentUser) return;
  const rowToInsert = {
    ...billPayload,
    user_id: currentUser.id
  };
  const { error } = await sbClient.from("bills").insert([rowToInsert]);
  if (error) {
    console.error("Supabase bill save error:", error.message);
  } else {
    pullBillsFromSupabase();
  }
}

async function pullShopProfileFromSupabase() {
  if (!sbClient || !navigator.onLine || !currentUser) return;
  const { data, error } = await sbClient
    .from("shop_settings")
    .select("shop_name, address, phone")
    .eq("user_id", currentUser.id)
    .limit(1);

  if (error) {
    console.warn("Shop settings sync skipped:", error.message);
    return;
  }

  if (Array.isArray(data) && data.length > 0) {
    const row = data[0];
    shopProfile = {
      name: String(row.shop_name || "").trim() || shopProfile.name || "SCANBAZAAR",
      address: String(row.address || "").trim(),
      phone: String(row.phone || "").trim()
    };
    saveShopProfileLocal();
    applyShopBranding();
  }
}

async function saveShopProfileToSupabase(profile) {
  if (!sbClient || !navigator.onLine || !currentUser) return;
  const { error } = await sbClient
    .from("shop_settings")
    .upsert(
      {
        user_id: currentUser.id,
        shop_name: profile.name,
        address: profile.address,
        phone: profile.phone,
        updated_at: new Date().toISOString()
      },
      { onConflict: "user_id" }
    );
  if (error) {
    console.warn("Shop settings cloud save error:", error.message);
  }
}

function buildBillPayload(itemsList, modeValue, phoneValue, billNumber) {
  const total = itemsList.reduce((sum, item) => sum + item.price * item.qty, 0);
  return {
    invoice_no: billNumber,
    customer_phone: phoneValue || "",
    payment_mode: modeValue,
    items: itemsList.map((it) => ({
      code: it.code,
      name: it.name,
      price: Number(it.price),
      qty: Number(it.qty)
    })),
    total_amount: Number(total.toFixed(2)),
    created_at: new Date().toISOString()
  };
}

// ==========================================
// DAILY SALES SUMMARY & BILL HISTORY UI
// ==========================================
function renderHistoryModal() {
  const today = new Date();
  let todayTotal = 0;
  let todayCash = 0;
  let todayUpi = 0;
  let todayUdhaar = 0;

  billsHistory.forEach((b) => {
    if (!isSameLocalDay(b.created_at, today)) return;
    const amt = Number(b.total_amount) || 0;
    todayTotal += amt;
    if (b.payment_mode === "Cash") todayCash += amt;
    else if (b.payment_mode === "UPI") todayUpi += amt;
    else if (b.payment_mode === "Udhaar") todayUdhaar += amt;
  });

  todayTotalVal.textContent = `₹${todayTotal.toFixed(2)}`;
  todayCashVal.textContent = `₹${todayCash.toFixed(2)}`;
  todayUpiVal.textContent = `₹${todayUpi.toFixed(2)}`;
  todayUdhaarVal.textContent = `₹${todayUdhaar.toFixed(2)}`;

  const q = (historySearchInput ? historySearchInput.value : "").trim().toLowerCase();
  const filtered = billsHistory.filter((b) => {
    if (!q) return true;
    const invMatch = String(b.invoice_no || "").toLowerCase().includes(q);
    const phoneMatch = String(b.customer_phone || "").toLowerCase().includes(q);
    const modeMatch = String(b.payment_mode || "").toLowerCase().includes(q);
    return invMatch || phoneMatch || modeMatch;
  });

  if (filtered.length === 0) {
    historyList.innerHTML = `<div style="padding:14px;font-size:0.8rem;color:#94a3b8;text-align:center;">No bills found.</div>`;
    return;
  }

  historyList.innerHTML = filtered
    .map((b, idx) => {
      const itemCount = Array.isArray(b.items)
        ? b.items.reduce((s, x) => s + (Number(x.qty) || 1), 0)
        : 0;
      const phonePart = b.customer_phone ? ` • ${esc(b.customer_phone)}` : "";
      return `
        <div class="history-row">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:0.85rem;">Bill #${esc(b.invoice_no)}</strong>
              <span class="mode-pill">${esc(b.payment_mode || "Cash")}</span>
              <span style="font-size:0.74rem;color:#94a3b8;">${itemCount} items${phonePart}</span>
            </div>
            <div style="font-size:0.72rem;color:#94a3b8;margin-top:2px;">${esc(getFormattedDateTime(b.created_at))}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
            <strong style="font-size:0.9rem;">₹${Number(b.total_amount || 0).toFixed(2)}</strong>
            <button type="button" class="btn-sm btn-secondary" data-load-bill="${idx}">Load</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function openHistoryModal() {
  historyModal.classList.add("open");
  historyModal.setAttribute("aria-hidden", "false");
  renderHistoryModal();
  pullBillsFromSupabase();
}

function closeHistoryModal() {
  historyModal.classList.remove("open");
  historyModal.setAttribute("aria-hidden", "true");
}

// ==========================================
// AUDIO & BILL LOGIC
// ==========================================
function beep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 1100;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.085);
  } catch {}
}

function setFeedback(text) {
  feedbackText.textContent = text;
}

function snapshotCart() {
  undoHistory.push(JSON.stringify(cart));
  if (undoHistory.length > 25) undoHistory.shift();
}

function addItemToBill(product) {
  snapshotCart();
  const existing = cart.find((item) => item.code === product.code);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      code: product.code,
      name: product.name,
      price: Number(product.price),
      qty: 1
    });
  }
  beep();
  setFeedback(`Added: ${product.name} — ₹${Number(product.price).toFixed(2)}`);
  renderBill();
}

function addLooseItemToBill() {
  const rawName = looseNameInput.value.trim();
  const qty = parseFloat(looseQtyInput.value);
  const amount = parseFloat(looseAmountInput.value);

  if (!rawName || Number.isNaN(qty) || qty <= 0 || Number.isNaN(amount) || amount <= 0) {
    setFeedback("Enter loose item name, qty, and total amount.");
    return;
  }

  const unitPrice = amount / qty;
  const label = qty !== 1 ? `${rawName} (${qty})` : rawName;

  snapshotCart();
  cart.push({
    code: `LOOSE-${Date.now()}`,
    name: label,
    price: Number(unitPrice.toFixed(4)),
    qty: 1,
    displayTotal: Number(amount.toFixed(2))
  });

  beep();
  setFeedback(`Added loose item: ${label} — ₹${amount.toFixed(2)}`);
  renderBill();

  looseNameInput.value = "";
  looseQtyInput.value = "1";
  looseAmountInput.value = "";
}

function getLineTotal(item) {
  if (typeof item.displayTotal === "number" && item.qty === 1) {
    return item.displayTotal;
  }
  return item.price * item.qty;
}

function processInput(rawValue, isFromCamera = false) {
  const code = String(rawValue || "").trim();
  if (!code) return;

  const now = Date.now();
  if (isFromCamera && code === lastCameraCode && now - lastCameraTime < 1500) {
    return;
  }

  lastScannedBarcode = code;

  const exact = catalog.find((p) => p.code.toLowerCase() === code.toLowerCase());
  if (exact) {
    lastCameraCode = exact.code;
    lastCameraTime = now;
    addItemToBill(exact);
    if (!isFromCamera) {
      searchInput.value = "";
      renderCatalog("");
    }
    return;
  }

  if (isFromCamera) {
    lastCameraCode = code;
    lastCameraTime = now;
    beep();
    document.getElementById("prodCode").value = code;
    setFeedback(`New barcode ${code} — enter name & price below.`);
    return;
  }

  const byName = catalog.find((p) => p.name.toLowerCase().includes(code.toLowerCase()));
  if (byName) {
    addItemToBill(byName);
    searchInput.value = "";
    renderCatalog("");
  } else {
    document.getElementById("prodCode").value = code;
    setFeedback(`"${code}" not found — add it below.`);
  }
}

function renderCatalog(query = "") {
  const q = query.trim().toLowerCase();
  const list = catalog.filter(
    (p) => !q || p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q)
  );

  catalogCount.textContent = `${catalog.length} items`;

  if (list.length === 0) {
    catalogList.innerHTML = `<div style="padding:10px;font-size:0.8rem;color:#94a3b8;">No matching product in catalog.</div>`;
    return;
  }

  catalogList.innerHTML = list
    .map(
      (p) => `
      <div class="catalog-row">
        <div style="min-width:0;flex:1;">
          <div style="font-weight:600;font-size:0.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(p.name)}</div>
          <div class="catalog-meta">${esc(p.code)} • ₹${Number(p.price).toFixed(2)}</div>
        </div>
        <button type="button" class="btn-sm btn-secondary" style="flex-shrink:0;" data-quick-add="${escAttr(p.code)}">+ Add</button>
      </div>
    `
    )
    .join("");
}

function renderBill() {
  invoiceLabel.textContent = `Bill #${invoiceNo}`;

  if (cart.length === 0) {
    billTableBody.innerHTML = `<tr><td colspan="4" style="padding:18px 8px;color:#94a3b8;text-align:center;">Scan a barcode or tap + Add to build bill</td></tr>`;
    grandTotalText.textContent = "₹0.00";
    billSummaryMeta.textContent = "0 items";
    return;
  }

  let total = 0;
  let totalQty = 0;

  billTableBody.innerHTML = cart
    .map((item, idx) => {
      const lineTotal = getLineTotal(item);
      total += lineTotal;
      totalQty += item.qty;
      return `
        <tr>
          <td class="col-item">
            <div style="font-weight:600;">${esc(item.name)}</div>
            <div style="font-size:0.72rem;color:#94a3b8;">₹${lineTotal.toFixed(2)} / ${item.qty}u</div>
          </td>
          <td class="col-qty">
            <div class="qty-control">
              <button type="button" data-dec="${idx}">−</button>
              <span>${item.qty}</span>
              <button type="button" data-inc="${idx}">+</button>
            </div>
          </td>
          <td class="col-amt"><strong>₹${lineTotal.toFixed(2)}</strong></td>
          <td class="col-del no-print">
            <button type="button" class="btn-sm btn-danger" style="padding:2px 6px;" data-remove="${idx}">×</button>
          </td>
        </tr>
      `;
    })
    .join("");

  grandTotalText.textContent = `₹${total.toFixed(2)}`;
  billSummaryMeta.textContent = `${totalQty} ${totalQty === 1 ? "item" : "items"} • ${paymentMethod.value}`;
}

function esc(val) {
  return String(val)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escAttr(val) {
  return esc(val).replaceAll("'", "&#39;");
}

// Direct PNG Receipt Generator & Downloader
function downloadReceiptImage() {
  if (cart.length === 0) {
    setFeedback("Add at least one item before downloading.");
    return;
  }

  const hasSubHeader = Boolean(shopProfile.address || shopProfile.phone);
  const width = 440;
  const rowHeight = 36;
  const headerHeight = hasSubHeader ? 185 : 165;
  const footerHeight = 110;
  const height = headerHeight + cart.length * rowHeight + footerHeight;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#111827";
  ctx.textAlign = "center";
  ctx.font = "bold 21px sans-serif";
  ctx.fillText((shopProfile.name || "SCANBAZAAR").toUpperCase(), width / 2, 34);

  let cursorY = 54;
  if (hasSubHeader) {
    ctx.font = "11px sans-serif";
    ctx.fillStyle = "#4b5563";
    const subLine = [shopProfile.address, shopProfile.phone ? `Ph: ${shopProfile.phone}` : ""]
      .filter(Boolean)
      .join("  |  ");
    ctx.fillText(subLine.slice(0, 56), width / 2, cursorY);
    cursorY += 18;
  }

  ctx.font = "12.5px sans-serif";
  ctx.fillStyle = "#4b5563";
  const nowStr = getFormattedDateTime();
  ctx.fillText(`Bill #${invoiceNo}  |  ${nowStr}`, width / 2, cursorY);
  cursorY += 20;

  const phoneVal = customerPhone.value.trim();
  ctx.fillText(
    phoneVal ? `Customer: ${phoneVal}  |  Mode: ${paymentMethod.value}` : `Payment Mode: ${paymentMethod.value}`,
    width / 2,
    cursorY
  );

  const dividerY = cursorY + 18;
  ctx.strokeStyle = "#9ca3af";
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(20, dividerY);
  ctx.lineTo(width - 20, dividerY);
  ctx.stroke();
  ctx.setLineDash([]);

  const headY = dividerY + 26;
  ctx.fillStyle = "#111827";
  ctx.font = "bold 13px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("ITEM", 22, headY);
  ctx.textAlign = "center";
  ctx.fillText("QTY", 275, headY);
  ctx.textAlign = "right";
  ctx.fillText("AMOUNT", width - 22, headY);

  const lineY = headY + 10;
  ctx.strokeStyle = "#d1d5db";
  ctx.beginPath();
  ctx.moveTo(20, lineY);
  ctx.lineTo(width - 20, lineY);
  ctx.stroke();

  let y = lineY + 26;
  let grandTotal = 0;

  cart.forEach((item) => {
    const lineTotal = getLineTotal(item);
    grandTotal += lineTotal;

    const shortName = item.name.length > 26 ? item.name.slice(0, 25) + "…" : item.name;

    ctx.fillStyle = "#111827";
    ctx.font = "600 13px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(shortName, 22, y);

    ctx.fillStyle = "#6b7280";
    ctx.font = "11px sans-serif";
    ctx.fillText(`₹${(lineTotal / Math.max(1, item.qty)).toFixed(2)} each`, 22, y + 14);

    ctx.fillStyle = "#111827";
    ctx.font = "13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(String(item.qty), 275, y + 4);

    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(`₹${lineTotal.toFixed(2)}`, width - 22, y + 4);

    y += rowHeight;
  });

  ctx.strokeStyle = "#111827";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(20, y);
  ctx.lineTo(width - 20, y);
  ctx.stroke();

  ctx.fillStyle = "#111827";
  ctx.font = "bold 18px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("GRAND TOTAL", 22, y + 32);

  ctx.textAlign = "right";
  ctx.fillText(`₹${grandTotal.toFixed(2)}`, width - 22, y + 32);

  ctx.fillStyle = "#6b7280";
  ctx.font = "12px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Thank you for shopping with us!", width / 2, y + 72);

  const link = document.createElement("a");
  link.download = `ScanBazaar_Bill_${invoiceNo}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();

  setFeedback(`Downloaded ScanBazaar_Bill_${invoiceNo}.png`);
}

// Camera Scanner
async function startCameraScanner() {
  stopCameraScanner();

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    viewportMsg.textContent = "Camera API not supported in this browser.";
    return;
  }

  try {
    viewportMsg.textContent = "Opening rear camera...";
    mediaStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: { ideal: "environment" },
        width: { ideal: 1280 },
        height: { ideal: 720 }
      }
    });

    videoEl.srcObject = mediaStream;
    await videoEl.play();

    scannerIdleUi.style.display = "none";
    videoEl.style.display = "block";
    scanGuide.style.display = "block";
    stopCamBtn.style.display = "inline-flex";
    viewportBox.classList.add("live");
    statusBadge.textContent = "Camera Live";
    statusBadge.classList.add("active");

    if ("BarcodeDetector" in window) {
      const detector = new window.BarcodeDetector({
        formats: ["ean_13", "ean_8", "upc_a", "upc_e", "code_128", "code_39", "qr_code"]
      });

      scanLoopTimer = setInterval(async () => {
        if (!mediaStream || videoEl.readyState < 2) return;
        try {
          const barcodes = await detector.detect(videoEl);
          if (barcodes && barcodes.length > 0 && barcodes[0].rawValue) {
            processInput(barcodes[0].rawValue, true);
          }
        } catch {}
      }, 280);
    } else if (window.ZXing && window.ZXing.BrowserMultiFormatReader) {
      zxingReader = new window.ZXing.BrowserMultiFormatReader();
      zxingReader.decodeFromVideoElementContinuously(videoEl, (result) => {
        if (result && result.text) {
          processInput(result.text, true);
        }
      });
    } else {
      setFeedback("Camera open, but barcode decoder failed to load.");
    }
  } catch (err) {
    stopCameraScanner();
    const reason = err && err.name ? err.name : "Permission denied";
    viewportMsg.textContent = `Camera error (${reason}). Allow permission in Chrome.`;
    statusBadge.textContent = "Camera Error";
  }
}

function stopCameraScanner() {
  if (scanLoopTimer) {
    clearInterval(scanLoopTimer);
    scanLoopTimer = null;
  }
  if (zxingReader) {
    try {
      zxingReader.reset();
    } catch {}
    zxingReader = null;
  }
  if (mediaStream) {
    mediaStream.getTracks().forEach((track) => track.stop());
    mediaStream = null;
  }
  videoEl.srcObject = null;
  videoEl.style.display = "none";
  scanGuide.style.display = "none";
  stopCamBtn.style.display = "none";
  scannerIdleUi.style.display = "flex";
  viewportBox.classList.remove("live");
  viewportMsg.textContent = "Tap Start Camera to scan 12/13-digit barcodes";
  statusBadge.textContent = currentUser ? "Scanner Ready" : "Signed Out";
  statusBadge.classList.remove("active");
}

// Event Listeners
tabLogin.addEventListener("click", () => switchAuthTab("login"));
tabSignup.addEventListener("click", () => switchAuthTab("signup"));
authForm.addEventListener("submit", handleAuthSubmit);
logoutBtn.addEventListener("click", handleLogout);

openSettingsBtn.addEventListener("click", openSettingsModal);
document.getElementById("closeSettingsBtn").addEventListener("click", closeSettingsModal);
settingsModal.addEventListener("click", (e) => {
  if (e.target === settingsModal) closeSettingsModal();
});

document.getElementById("saveShopBtn").addEventListener("click", () => {
  const nameVal = shopNameInput.value.trim() || "SCANBAZAAR";
  const addrVal = shopAddressInput.value.trim();
  const phoneVal = shopPhoneInput.value.trim();

  shopProfile = { name: nameVal, address: addrVal, phone: phoneVal };
  saveShopProfileLocal();
  applyShopBranding();
  saveShopProfileToSupabase(shopProfile);
  closeSettingsModal();
  setFeedback(`Shop profile saved: ${shopProfile.name}`);
});

document.getElementById("addLooseBtn").addEventListener("click", addLooseItemToBill);
looseAmountInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addLooseItemToBill();
  }
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    processInput(searchInput.value, false);
  }
});

searchInput.addEventListener("input", () => {
  renderCatalog(searchInput.value);
});

paymentMethod.addEventListener("change", renderBill);

openHistoryBtn.addEventListener("click", openHistoryModal);
document.getElementById("closeHistoryBtn").addEventListener("click", closeHistoryModal);
document.getElementById("refreshHistoryBtn").addEventListener("click", pullBillsFromSupabase);
historySearchInput.addEventListener("input", renderHistoryModal);

historyModal.addEventListener("click", (e) => {
  if (e.target === historyModal) closeHistoryModal();
});

historyList.addEventListener("click", (e) => {
  const idxAttr = e.target.getAttribute("data-load-bill");
  if (idxAttr === null) return;
  const q = (historySearchInput ? historySearchInput.value : "").trim().toLowerCase();
  const filtered = billsHistory.filter((b) => {
    if (!q) return true;
    return (
      String(b.invoice_no || "").toLowerCase().includes(q) ||
      String(b.customer_phone || "").toLowerCase().includes(q) ||
      String(b.payment_mode || "").toLowerCase().includes(q)
    );
  });
  const chosen = filtered[Number(idxAttr)];
  if (!chosen || !Array.isArray(chosen.items)) return;

  snapshotCart();
  cart = chosen.items.map((it) => ({
    code: String(it.code || ""),
    name: String(it.name || "Item"),
    price: Number(it.price) || 0,
    qty: Number(it.qty) || 1
  }));
  if (chosen.payment_mode) paymentMethod.value = chosen.payment_mode;
  customerPhone.value = chosen.customer_phone || "";
  renderBill();
  closeHistoryModal();
  setFeedback(`Loaded Bill #${chosen.invoice_no} into cart.`);
});

catalogList.addEventListener("click", (e) => {
  const code = e.target.getAttribute("data-quick-add");
  if (!code) return;
  const prod = catalog.find((p) => p.code === code);
  if (prod) addItemToBill(prod);
});

billTableBody.addEventListener("click", (e) => {
  const inc = e.target.getAttribute("data-inc");
  const dec = e.target.getAttribute("data-dec");
  const rem = e.target.getAttribute("data-remove");

  if (inc !== null) {
    snapshotCart();
    cart[Number(inc)].qty += 1;
    renderBill();
  } else if (dec !== null) {
    snapshotCart();
    const i = Number(dec);
    if (cart[i].qty > 1) cart[i].qty -= 1;
    else cart.splice(i, 1);
    renderBill();
  } else if (rem !== null) {
    snapshotCart();
    cart.splice(Number(rem), 1);
    renderBill();
  }
});

document.getElementById("undoBtn").addEventListener("click", () => {
  if (undoHistory.length === 0) {
    setFeedback("Nothing to undo.");
    return;
  }
  cart = JSON.parse(undoHistory.pop());
  renderBill();
  setFeedback("Last action undone.");
});

document.getElementById("clearBillBtn").addEventListener("click", () => {
  if (cart.length === 0) return;
  snapshotCart();
  cart = [];
  customerPhone.value = "";
  renderBill();
  setFeedback("Bill cleared.");
});

document.getElementById("downloadBillBtn").addEventListener("click", downloadReceiptImage);

document.getElementById("printBillBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    setFeedback("Add at least one item before printing.");
    return;
  }
  applyShopBranding();
  const phoneVal = customerPhone.value.trim();
  const modeVal = paymentMethod.value;
  const currentBillNum = invoiceNo;
  const normalizedItems = cart.map((it) => ({
    code: it.code,
    name: it.name,
    price: Number(getLineTotal(it).toFixed(2)) / Math.max(1, it.qty),
    qty: it.qty
  }));
  const payload = buildBillPayload(normalizedItems, modeVal, phoneVal, currentBillNum);

  const phonePart = phoneVal ? ` | Mob: ${phoneVal}` : "";
  receiptMeta.textContent = `Bill #${currentBillNum} | ${getFormattedDateTime()} | ${modeVal}${phonePart}`;
  window.print();

  saveBillToSupabase(payload);
  incrementInvoiceNumber();
  cart = [];
  undoHistory = [];
  customerPhone.value = "";
  renderBill();
});

document.getElementById("fillFromScanBtn").addEventListener("click", () => {
  if (!lastScannedBarcode) {
    setFeedback("Scan a barcode first to copy its code.");
    return;
  }
  document.getElementById("prodCode").value = lastScannedBarcode;
  document.getElementById("prodName").focus();
});

document.getElementById("saveProdBtn").addEventListener("click", () => {
  const code = document.getElementById("prodCode").value.trim();
  const name = document.getElementById("prodName").value.trim();
  const price = parseFloat(document.getElementById("prodPrice").value);

  if (!code || !name || Number.isNaN(price) || price <= 0) {
    setFeedback("Enter valid barcode, name, and selling price.");
    return;
  }

  const savedItem = { code, name, price };
  const idx = catalog.findIndex((p) => p.code.toLowerCase() === code.toLowerCase());
  if (idx >= 0) {
    catalog[idx] = savedItem;
    setFeedback(`Updated: ${name} (₹${price.toFixed(2)})`);
  } else {
    catalog.unshift(savedItem);
    setFeedback(`Saved: ${name} (₹${price.toFixed(2)})`);
  }

  saveCatalog();
  syncProductToSupabase(savedItem);
  renderCatalog(searchInput.value);
  document.getElementById("prodCode").value = "";
  document.getElementById("prodName").value = "";
  document.getElementById("prodPrice").value = "";
});

document.getElementById("startCamBtn").addEventListener("click", startCameraScanner);
document.getElementById("stopCamBtn").addEventListener("click", stopCameraScanner);

// Bootstrap Session
applyShopBranding();

if (sbClient) {
  sbClient.auth.getSession().then(({ data }) => {
    if (data && data.session && data.session.user) {
      showAuthenticatedUI(data.session.user);
    } else {
      showLoggedOutUI();
    }
  });

  sbClient.auth.onAuthStateChange((_event, session) => {
    if (session && session.user) {
      showAuthenticatedUI(session.user);
    } else {
      showLoggedOutUI();
    }
  });
} else {
  showAuthenticatedUI(null);
}
