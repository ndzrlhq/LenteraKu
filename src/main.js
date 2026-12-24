import './styles/main.css';
import { HabitRepository, getLocalDateKey } from './data/repository.js';

const todayKey = getLocalDateKey();
const dateEl = document.getElementById('today-date');
const listEl = document.getElementById('habit-list');
const progressLabelEl = document.getElementById('progress-label');
const progressFillEl = document.getElementById('progress-fill');
const formEl = document.getElementById('add-habit-form');
const inputEl = document.getElementById('habit-name-input');

// Format tanggal Indonesia
dateEl.textContent = new Date().toLocaleDateString('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});

function render() {
  const habits = HabitRepository.getHabits();
  const logs = HabitRepository.getLogs();
  const doneTodaySet = new Set(
    logs.filter((l) => l.date === todayKey && l.status === 'DONE').map((l) => l.habit_id)
  );

  listEl.innerHTML = '';

  habits.forEach((habit) => {
    const isDone = doneTodaySet.has(habit.id);
    const streak = HabitRepository.calculateStreak(habit.id);

    const card = document.createElement('div');
    card.className = `habit-card ${isDone ? 'done' : ''}`;
    card.innerHTML = `
      <div class="habit-info">
        <span class="habit-icon">${habit.icon}</span>
        <div>
          <div class="habit-title">${habit.name}</div>
          <div class="habit-streak">🔥 Streak: ${streak} hari</div>
        </div>
      </div>
      <div class="toggle-circle">${isDone ? '✓' : ''}</div>
    `;

    card.addEventListener('click', () => {
      HabitRepository.toggleLog(habit.id, todayKey);
      render();
    });

    listEl.appendChild(card);
  });

  // Perbarui progress bar
  const total = habits.length;
  const doneCount = doneTodaySet.size;
  const percent = total > 0 ? Math.round((doneCount / total) * 100) : 0;

  progressLabelEl.textContent = `${doneCount} / ${total} (${percent}%)`;
  progressFillEl.style.width = `${percent}%`;
}

formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = inputEl.value.trim();
  if (!name) return;

  HabitRepository.addHabit(name);
  inputEl.value = '';
  render();
});

render();

// ===== PENGATUR MULTI-TEMA (6 STYLE) =====
const THEME_STORAGE_KEY = 'ht_theme_v1';
const VALID_THEMES = ['clay', 'handdrawn', 'bauhaus', 'aurora', 'kawaii', 'glass', 'flat'];
const themeSelect = document.getElementById('theme-select');

function applyTheme(theme) {
  const safeTheme = VALID_THEMES.includes(theme) ? theme : 'clay';
  document.documentElement.setAttribute('data-theme', safeTheme);
  localStorage.setItem(THEME_STORAGE_KEY, safeTheme);
  if (themeSelect) {
    themeSelect.value = safeTheme;
  }
}

// 1. Terapkan tema tersimpan saat aplikasi pertama kali dibuka
const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'clay';
applyTheme(savedTheme);

// 2. Ganti tema saat pilihan dropdown berubah
if (themeSelect) {
  themeSelect.addEventListener('change', (e) => {
    applyTheme(e.target.value);
  });
}