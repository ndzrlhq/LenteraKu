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
