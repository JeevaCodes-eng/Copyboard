const textArea = document.getElementById("textArea");
const copyBtn = document.getElementById("copyBtn");
const pasteBtn = document.getElementById("pasteBtn");
const statusEl = document.getElementById("status");
let statusTimeoutId = null;

/**
 * Show a temporary status message
 * @param {string} message
 * @param {"normal" | "error"} type
 */
function showStatus(message, type = "normal") {
  if (!statusEl) return;

  statusEl.textContent = message;
  statusEl.classList.add("show");
  statusEl.classList.toggle("error", type === "error");

  if (statusTimeoutId) clearTimeout(statusTimeoutId);

  statusTimeoutId = setTimeout(() => {
    statusEl.classList.remove("show");
  }, 2000);
}

async function copyText() {
  const text = textArea.value;

  if (!text) {
    showStatus("Nothing to copy.", "error");
    return;
  }

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      // Fallback for older browsers
      textArea.select();
      document.execCommand("copy");
      textArea.setSelectionRange(0, 0); // remove selection
    }

    showStatus("Copied!");
  } catch (err) {
    console.error("Copy failed:", err);
    showStatus("Copy failed. Check permissions.", "error");
  }
}

async function pasteText() {
  try {
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      showStatus("Paste not supported in this browser.", "error");
      return;
    }

    const clipboardText = await navigator.clipboard.readText();
    textArea.value = clipboardText;
    textArea.focus();
    showStatus("Pasted!");
  } catch (err) {
    console.error("Paste failed:", err);
    showStatus("Paste blocked. Check permissions.", "error");
  }
}

copyBtn.addEventListener("click", copyText);
pasteBtn.addEventListener("click", pasteText);
