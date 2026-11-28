async function startCameraScanner() {
  stopCameraScanner();

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    viewportMsg.textContent = "getUserMedia not supported in this browser.";
    return;
  }

  try {
    viewportMsg.textContent = "Requesting camera access...";
    mediaStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: "environment" } }
    });

    videoEl.style.display = "block";
    videoEl.srcObject = mediaStream;
    await videoEl.play();

    viewportMsg.style.display = "none";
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
      setFeedback("Camera open, barcode decoder missing.");
    }
  } catch (err) {
    const errName = err && err.name ? err.name : "Error";
    const errMsg = err && err.message ? err.message : "Unknown error";
    stopCameraScanner();
    viewportMsg.textContent = `${errName}: ${errMsg}`;
    statusBadge.textContent = "Camera Failed";
  }
}
