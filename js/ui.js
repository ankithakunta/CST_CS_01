/**
 * Caesar Cipher — UI Logic
 * SkillCraft Technology
 */

/* ── State ── */
let currentMode   = 'encrypt';
let currentShift  = 3;
let currentOutput = '';

/* ── DOM Refs ── */
const messageInput  = document.getElementById('messageInput');
const shiftRange    = document.getElementById('shiftRange');
const shiftDisplay  = document.getElementById('shiftDisplay');
const encryptBtn    = document.getElementById('encryptBtn');
const decryptBtn    = document.getElementById('decryptBtn');
const runBtn        = document.getElementById('runBtn');
const outputText    = document.getElementById('outputText');
const outputModeTag = document.getElementById('outputModeTag');
const outputBox     = document.querySelector('.output-box');
const copyBtn       = document.getElementById('copyBtn');
const swapBtn       = document.getElementById('swapBtn');
const clearBtn      = document.getElementById('clearBtn');
const charCount     = document.getElementById('charCount');
const alphabetGrid  = document.getElementById('alphabetGrid');
const wheelCanvas   = document.getElementById('cipherWheel');
const wheelShiftLbl = document.getElementById('wheelShiftLabel');
const toast         = document.getElementById('toast');

/* ── Init ── */
window.addEventListener('DOMContentLoaded', () => {
  renderAlphabetMap(currentShift);
  drawCipherWheel(currentShift);
  updatePlaceholderStyle();
});

/* ── Message Input ── */
messageInput.addEventListener('input', () => {
  charCount.textContent = messageInput.value.length;
});

/* ── Shift Slider ── */
shiftRange.addEventListener('input', () => {
  currentShift = parseInt(shiftRange.value, 10);
  shiftDisplay.textContent = currentShift;
  wheelShiftLbl.textContent = currentShift;

  // Bounce the badge
  shiftDisplay.style.transform = 'scale(1.3)';
  setTimeout(() => (shiftDisplay.style.transform = ''), 150);

  renderAlphabetMap(currentShift);
  drawCipherWheel(currentShift);

  // Live re-run if there's output
  if (currentOutput) runCipher(false);
});

/* ── Mode Toggle ── */
encryptBtn.addEventListener('click', () => setMode('encrypt'));
decryptBtn.addEventListener('click', () => setMode('decrypt'));

function setMode(mode) {
  currentMode = mode;
  encryptBtn.classList.toggle('active', mode === 'encrypt');
  decryptBtn.classList.toggle('active', mode === 'decrypt');
  outputModeTag.textContent = mode === 'encrypt' ? 'Encrypted' : 'Decrypted';
  outputModeTag.classList.toggle('decrypt-mode', mode === 'decrypt');
  outputText.classList.toggle('decrypt-output', mode === 'decrypt');
  if (currentOutput) runCipher(false);
}

/* ── Run Cipher ── */
runBtn.addEventListener('click', () => runCipher(true));

// Also run on Enter (Ctrl/Cmd + Enter in textarea)
messageInput.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') runCipher(true);
});

function runCipher(animate = true) {
  const message = messageInput.value;
  const shift   = currentShift;

  if (!message.trim()) {
    shakeElement(runBtn);
    return;
  }

  currentOutput = currentMode === 'encrypt'
    ? encrypt(message, shift)
    : decrypt(message, shift);

  outputText.textContent = currentOutput;
  outputText.classList.remove('placeholder');

  if (animate) {
    outputBox.classList.remove('pulse');
    void outputBox.offsetWidth; // force reflow
    outputBox.classList.add('pulse');
  }

  updatePlaceholderStyle();
}

function updatePlaceholderStyle() {
  if (!outputText.classList.contains('placeholder') && outputText.textContent !== 'Your result will appear here…') return;
  outputText.classList.add('placeholder');
}

/* ── Action Buttons ── */
copyBtn.addEventListener('click', () => {
  if (!currentOutput) return;
  navigator.clipboard.writeText(currentOutput)
    .then(() => showToast('Copied to clipboard!'))
    .catch(() => showToast('Copy failed'));
});

swapBtn.addEventListener('click', () => {
  if (!currentOutput) return;
  messageInput.value = currentOutput;
  charCount.textContent = currentOutput.length;
  currentOutput = '';
  outputText.textContent = 'Your result will appear here…';
  outputText.classList.add('placeholder');
});

clearBtn.addEventListener('click', () => {
  messageInput.value  = '';
  charCount.textContent = '0';
  currentOutput = '';
  outputText.textContent = 'Your result will appear here…';
  outputText.classList.add('placeholder');
});

/* ── Alphabet Map ── */
function renderAlphabetMap(shift) {
  const map = buildAlphabetMap(shift);
  alphabetGrid.innerHTML = '';
  map.forEach(({ original, encoded }) => {
    const pair = document.createElement('div');
    pair.className = 'alpha-pair';
    pair.innerHTML = `
      <span class="alpha-orig">${original}</span>
      <span class="alpha-arrow">↓</span>
      <span class="alpha-enc">${encoded}</span>
    `;
    alphabetGrid.appendChild(pair);
  });
}

/* ── Cipher Wheel ── */
function drawCipherWheel(shift) {
  const canvas = wheelCanvas;
  const ctx    = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2;
  const R_outer = 110, R_inner = 72, R_label_out = 92, R_label_in = 54;

  ctx.clearRect(0, 0, W, H);

  // Background circle
  ctx.beginPath();
  ctx.arc(cx, cy, R_outer + 8, 0, Math.PI * 2);
  ctx.fillStyle = '#18181f';
  ctx.fill();
  ctx.strokeStyle = '#2a2a36';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Draw outer ring (original A–Z)
  for (let i = 0; i < 26; i++) {
    const angle = (i / 26) * Math.PI * 2 - Math.PI / 2;

    // Tick
    const x1 = cx + (R_outer - 4) * Math.cos(angle);
    const y1 = cy + (R_outer - 4) * Math.sin(angle);
    const x2 = cx + R_outer * Math.cos(angle);
    const y2 = cy + R_outer * Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = '#3a3a50';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Letter
    const lx = cx + R_label_out * Math.cos(angle);
    const ly = cy + R_label_out * Math.sin(angle);
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(angle + Math.PI / 2);
    ctx.font = "bold 10px 'DM Mono', monospace";
    ctx.fillStyle = '#6b6b80';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String.fromCharCode(65 + i), 0, 0);
    ctx.restore();
  }

  // Draw outer ring border
  ctx.beginPath();
  ctx.arc(cx, cy, R_outer - 12, 0, Math.PI * 2);
  ctx.strokeStyle = '#2a2a36';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Draw inner ring (shifted letters)
  ctx.beginPath();
  ctx.arc(cx, cy, R_inner + 8, 0, Math.PI * 2);
  ctx.fillStyle = '#111116';
  ctx.fill();
  ctx.strokeStyle = '#2a2a36';
  ctx.lineWidth = 1;
  ctx.stroke();

  for (let i = 0; i < 26; i++) {
    const angle = (i / 26) * Math.PI * 2 - Math.PI / 2;
    const encLetter = String.fromCharCode(((i + shift) % 26) + 65);

    const lx = cx + R_label_in * Math.cos(angle);
    const ly = cy + R_label_in * Math.sin(angle);
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(angle + Math.PI / 2);
    ctx.font = "bold 10px 'DM Mono', monospace";
    ctx.fillStyle = '#e8ff47';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(encLetter, 0, 0);
    ctx.restore();
  }

  // Center hub
  ctx.beginPath();
  ctx.arc(cx, cy, 28, 0, Math.PI * 2);
  ctx.fillStyle = '#0a0a0c';
  ctx.fill();
  ctx.strokeStyle = '#2a2a36';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Center shift text
  ctx.font = "bold 14px 'Syne', sans-serif";
  ctx.fillStyle = '#e8ff47';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`+${shift}`, cx, cy);

  // Pointer at top
  ctx.beginPath();
  ctx.moveTo(cx, cy - R_outer - 2);
  ctx.lineTo(cx - 5, cy - R_outer + 10);
  ctx.lineTo(cx + 5, cy - R_outer + 10);
  ctx.closePath();
  ctx.fillStyle = '#e8ff47';
  ctx.fill();
}

/* ── Helpers ── */
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}

function shakeElement(el) {
  el.style.animation = 'none';
  el.style.transform = 'translateX(-6px)';
  setTimeout(() => { el.style.transform = 'translateX(6px)'; }, 60);
  setTimeout(() => { el.style.transform = 'translateX(-4px)'; }, 120);
  setTimeout(() => { el.style.transform = 'translateX(4px)'; }, 180);
  setTimeout(() => { el.style.transform = 'translateX(0)'; }, 240);
}
