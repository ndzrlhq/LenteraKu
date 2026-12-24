const STORAGE_KEY_HABITS = 'ht_habits_v1';
const STORAGE_KEY_LOGS = 'ht_logs_v1';

// Helper untuk mendapatkan tanggal lokal YYYY-MM-DD (menghindari bug timezone UTC)
export function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Data awal tiruan (mock data) jika penyimpanan masih kosong
const defaultHabits = [
  { id: 'HBT-001', name: 'Minum Air 2 Liter', icon: '💧', created_at: getLocalDateKey() },
  { id: 'HBT-002', name: 'Baca Buku 15 Menit', icon: '📖', created_at: getLocalDateKey() },
  { id: 'HBT-003', name: 'Olahraga Ringan', icon: '🏃', created_at: getLocalDateKey() }
];

export const HabitRepository = {
  getHabits() {
    const raw = localStorage.getItem(STORAGE_KEY_HABITS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_HABITS, JSON.stringify(defaultHabits));
      return defaultHabits;
    }
    return JSON.parse(raw);
  },

  addHabit(name, icon = '✨') {
    const habits = this.getHabits();
    const newHabit = {
      id: `HBT-${Date.now().toString().slice(-5)}`,
      name: name.trim(),
      icon,
      created_at: getLocalDateKey()
    };
    habits.push(newHabit);
    localStorage.setItem(STORAGE_KEY_HABITS, JSON.stringify(habits));
    return newHabit;
  },

  getLogs() {
    const raw = localStorage.getItem(STORAGE_KEY_LOGS);
    return raw ? JSON.parse(raw) : [];
  },

  toggleLog(habitId, dateKey = getLocalDateKey()) {
    const logs = this.getLogs();
    const existingIndex = logs.findIndex(
      (log) => log.habit_id === habitId && log.date === dateKey
    );

    if (existingIndex >= 0) {
      logs.splice(existingIndex, 1); // Hapus log jika dibatalkan
    } else {
      logs.push({
        habit_id: habitId,
        date: dateKey,
        status: 'DONE',
        updated_at: new Date().toISOString()
      });
    }
    localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(logs));
    return logs;
  },

  calculateStreak(habitId) {
    const logs = this.getLogs()
      .filter((l) => l.habit_id === habitId && l.status === 'DONE')
      .map((l) => l.date);
    const logSet = new Set(logs);

    let streak = 0;
    const cursor = new Date();
    // Jika hari ini belum selesai, mulai pengecekan dari kemarin
    if (!logSet.has(getLocalDateKey(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
    }

    while (logSet.has(getLocalDateKey(cursor))) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }
};