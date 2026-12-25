import './styles/main.css';

// 1. PENGATUR MULTI-TEMA (7 STYLE)
const THEME_STORAGE_KEY = 'ht_theme_v1';
const VALID_THEMES = ['clay', 'handdrawn', 'bauhaus', 'aurora', 'kawaii', 'glass', 'flat'];
const themeSelect = document.getElementById('theme-select');

function applyTheme(theme) {
  const safeTheme = VALID_THEMES.includes(theme) ? theme : 'clay';
  document.documentElement.setAttribute('data-theme', safeTheme);
  localStorage.setItem(THEME_STORAGE_KEY, safeTheme);
  if (themeSelect) themeSelect.value = safeTheme;
}

applyTheme(localStorage.getItem(THEME_STORAGE_KEY) || 'clay');
themeSelect?.addEventListener('change', (e) => applyTheme(e.target.value));

// 2. TOGGLE SIDEBAR DI LAYAR PONSEL
const sidebar = document.getElementById('sidebar');
document.getElementById('menu-toggle-btn')?.addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

// Tutup sidebar otomatis saat link diklik di ponsel
document.querySelectorAll('.nav-item').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach((el) => el.classList.remove('active'));
    link.classList.add('active');
    sidebar.classList.remove('open');
  });
});

// 3. INTERACTIVE CARD TOGGLE
const interactiveCard = document.getElementById('interactive-card');
interactiveCard?.addEventListener('click', () => {
  interactiveCard.classList.toggle('done');
});

// 4. PROGRESS BAR ACAK
const progressLabel = document.getElementById('progress-label');
const progressFill = document.getElementById('progress-fill');
document.getElementById('random-progress-btn')?.addEventListener('click', () => {
  const value = Math.floor(Math.random() * 101);
  progressLabel.textContent = `${value}%`;
  progressFill.style.width = `${value}%`;
});

// 5. FEEDBACK: TOAST NOTIFICATION
const toastContainer = document.getElementById('toast-container');
document.getElementById('trigger-toast-btn')?.addEventListener('click', () => {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = '✅ Perubahan berhasil disimpan!';
  toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
});

// 6. FEEDBACK: ERROR SHAKE ANIMATION
const errorInput = document.getElementById('error-input');
document.getElementById('trigger-shake-btn')?.addEventListener('click', () => {
  errorInput.classList.remove('shake');
  void errorInput.offsetWidth; // Trik reflow agar animasi bisa diputar ulang
  errorInput.classList.add('shake');
  errorInput.focus();
});

// 7. TAB NAVIGATION
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-tab');
    tabButtons.forEach((b) => b.classList.remove('active'));
    tabPanels.forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(targetId)?.classList.add('active');
  });
});

// 8. MODAL DIALOG
const demoModal = document.getElementById('demo-modal');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const cancelModalBtn = document.getElementById('cancel-modal-btn');
const confirmModalBtn = document.getElementById('confirm-modal-btn');

function setModalOpen(isOpen) {
  demoModal?.classList.toggle('open', isOpen);
  demoModal?.setAttribute('aria-hidden', String(!isOpen));
}

openModalBtn?.addEventListener('click', () => setModalOpen(true));
closeModalBtn?.addEventListener('click', () => setModalOpen(false));
cancelModalBtn?.addEventListener('click', () => setModalOpen(false));
confirmModalBtn?.addEventListener('click', () => {
  setModalOpen(false);
  document.getElementById('trigger-toast-btn')?.click();
});

// Tutup modal jika klik area luar (backdrop) atau tekan Escape
demoModal?.addEventListener('click', (e) => {
  if (e.target === demoModal) setModalOpen(false);
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setModalOpen(false);
});
