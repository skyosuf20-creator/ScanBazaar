const PRODUCTS_KEY = "scanbazaar_catalog_v1";
const INVOICE_NO_KEY = "scanbazaar_invoice_seq_v1";

const STARTER_PRODUCTS = [
  { code: "8901058851201", name: "Maggi 2-Min Noodles 70g", price: 14 },
  { code: "8901725121015", name: "Sunfeast Dark Fantasy 75g", price: 30 },
  { code: "8901030865242", name: "Tata Salt 1kg", price: 28 },
  { code: "8901207021011", name: "Parle-G Gold Biscuits", price: 10 },
  { code: "8901063092716", name: "Britannia Good Day 100g", price: 20 },
  { code: "LOOSE-RICE-1KG", name: "Miniket Rice (1 kg)", price: 58 },
  { code: "LOOSE-DAL-1KG", name: "Masoor Dal (1 kg)", price: 110 }
];

let catalog = loadCatalog();
let invoiceNo = loadInvoiceNumber();
let cart = [];
let undoHistory = [];
let lastScannedBarcode = "";
let lastCameraCode = "";
let lastCameraTime = 0;

let mediaStream = null;
let scanLoopTimer = null;
let zxingReader = null;

const statusBadge = document.getElementById("statusBadge");
const catalogCount = document.getElementById("catalogCount");
const videoEl = document.getElementById("videoPreview");
const scanGuide = document.getElementById("scanGuide");
const viewportMsg = document.getElementById("viewportMsg");
const feedbackText = document.getElementById("feedbackText");
const searchInput = document.getElementById("searchInput");
const catalogList = document.getElementById("catalogList");
const billTableBody = document.getElementById("billTableBody");
const grandTotalText = document.getElementById("grandTotalText");
const billSummaryMeta = document.getElementById("billSummaryMeta");
const invoiceLabel = document.getElementById("invoiceLabel");
const receiptMeta = document.getElementById("receiptMeta");
const paymentMethod = document.getElementById("paymentMethod");

function loadCatalog() {
  try {
    const saved = localStorage.getItem(PRODUCTS_KEY);
    if (!saved) {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(STARTER_PRODUCTS));
      return [...STARTER_PRODUCTS];
    }
    return JSON.parse(saved);
  } catch {
    return [...STARTER_PRODUCTS];
  }
}

function saveCatalog() {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(catalog));
}

function loadInvoiceNumber() {
  const saved = parseInt(localStorage.getItem(INVOICE_NO_KEY) || "1001", 10);
  return Number.isNaN(saved) ? 1001 : saved;
}

function incrementInvoiceNumber() {
  invoiceNo += 1;
  localStorage.setItem(INVOICE_NO_KEY, String(invoiceNo));
  invoiceLabel.textContent = `Bill #${invoiceNo}`;
}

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
    catalogList.innerHTML = `<div style="padding:10px;font-size:0.8rem;color:#6b7280;">No matching product in catalog.</div>`;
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
        <button type="button" class="btn-sm" style="flex-shrink:0;" data-quick-add="${escAttr(p.code)}">+ Add</button>
      </div>
    `
    )
    .join("");
}

function renderBill() {
  invoiceLabel.textContent = `Bill #${invoiceNo}`;

  if (cart.length === 0) {
    billTableBody.innerHTML = `<tr><td colspan="4" style="padding:16px 8px;color:#6b7280;text-align:center;">Scan a barcode or tap + Add to build bill</td></tr>`;
    grandTotalText.textContent = "₹0.00";
    billSummaryMeta.textContent = "0 items";
    return;
  }

  let total = 0;
  let totalQty = 0;

  billTableBody.innerHTML = cart
    .map((item, idx) => {
      const lineTotal = item.price * item.qty;
      total += lineTotal;
      totalQty += item.qty;
      return `
        <tr>
          <td class="col-item">
            <div style="font-weight:600;">${esc(item.name)}</div>
            <div style="font-size:0.72rem;color:#6b7280;">₹${item.price.toFixed(2)} each</div>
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

// Camera Start & Stop (Native BarcodeDetector first, ZXing fallback second)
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

    viewportMsg.style.display = "none";
    videoEl.style.display = "block";
    scanGuide.style.display = "block";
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
    viewportMsg.textContent = `Camera error (${reason}). Check Chrome site permissions.`;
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
  viewportMsg.style.display = "block";
  viewportMsg.textContent = "Camera is off. Tap Start Camera or search below.";
  statusBadge.textContent = "Scanner Ready";
  statusBadge.classList.remove("active");
}

// Event Listeners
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
  renderBill();
  setFeedback("Bill cleared.");
});

document.getElementById("printBillBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    setFeedback("Add at least one item before printing.");
    return;
  }
  const nowStr = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  });
  receiptMeta.textContent = `Bill #${invoiceNo} | ${nowStr} | Mode: ${paymentMethod.value}`;
  window.print();
  incrementInvoiceNumber();
  cart = [];
  undoHistory = [];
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

  const idx = catalog.findIndex((p) => p.code.toLowerCase() === code.toLowerCase());
  if (idx >= 0) {
    catalog[idx] = { code, name, price };
    setFeedback(`Updated: ${name} (₹${price.toFixed(2)})`);
  } else {
    catalog.unshift({ code, name, price });
    setFeedback(`Saved: ${name} (₹${price.toFixed(2)})`);
  }

  saveCatalog();
  renderCatalog(searchInput.value);
  document.getElementById("prodCode").value = "";
  document.getElementById("prodName").value = "";
  document.getElementById("prodPrice").value = "";
});

document.getElementById("startCamBtn").addEventListener("click", startCameraScanner);
document.getElementById("stopCamBtn").addEventListener("click", stopCameraScanner);

renderCatalog();
renderBill();
