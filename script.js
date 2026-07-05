const STORAGE_KEY = 'comebackChallengeData';
const TASK_LABELS = [
  'Drink 3–4L Water',
  'Eat 4–5 Healthy Meals',
  'Eat Protein (Milk / Eggs / Paneer / Soya / Dal)',
  'Exercise / Workout (45–60 min)',
  'Sleep Before 10:00 PM',
  'Sleep 8+ Hours',
  'Face Wash (Morning & Night)',
  'No Pimple Popping',
  'No Junk Food',
  'No Masturbation',
  'Study (Minimum 2 Hours)'
];
const QUOTES = [
  'Remember why you started.',
  'Future You Is Watching.',
  'Don\'t Break The Chain.',
  'Discipline Beats Motivation.',
  'One More Day Closer To Your Goal.',
  'Small Wins Become Big Results.',
  'No Excuses.',
  'Your Future Self Will Thank You.',
  'Keep Going.',
  'Stay Consistent.'
];

const todayDateEl = document.getElementById('todayDate');
const countdownTextEl = document.getElementById('countdownText');
const totalDaysEl = document.getElementById('totalDays');
const daysCompletedEl = document.getElementById('daysCompleted');
const daysRemainingEl = document.getElementById('daysRemaining');
const daysCompletedSoFarEl = document.getElementById('daysCompletedSoFar');
const userNameEl = document.getElementById('userName');
const subMessageEl = document.getElementById('subMessage');
const currentStreakEl = document.getElementById('currentStreak');
const bestStreakEl = document.getElementById('bestStreak');
const completionPercentEl = document.getElementById('completionPercent');
const percentageLabelEl = document.getElementById('percentageLabel');
const progressFillEl = document.getElementById('progressFill');
const dailyQuoteEl = document.getElementById('dailyQuote');
const dailyMessageEl = document.getElementById('dailyMessage');
const completeBtn = document.getElementById('completeBtn');
const completeHintEl = document.getElementById('completeHint');
const calendarGridEl = document.getElementById('calendarGrid');
const statCompletedEl = document.getElementById('statCompleted');
const statMissedEl = document.getElementById('statMissed');
const statCurrentStreakEl = document.getElementById('statCurrentStreak');
const statBestStreakEl = document.getElementById('statBestStreak');
const statPercentEl = document.getElementById('statPercent');
const statRemainingEl = document.getElementById('statRemaining');
const finalPanel = document.getElementById('finalPanel');
const finalBeforePhoto = document.getElementById('finalBeforePhoto');
const finalAfterPhoto = document.getElementById('finalAfterPhoto');
const finalCompletedEl = document.getElementById('finalCompleted');
const finalStreakEl = document.getElementById('finalStreak');
const finalBestEl = document.getElementById('finalBest');
const finalPercentEl = document.getElementById('finalPercent');
const downloadReportBtn = document.getElementById('downloadReport');
const onboardOverlay = document.getElementById('onboardOverlay');
const dayDetailModal = document.getElementById('dayDetailModal');
const afterPhotoOverlay = document.getElementById('afterPhotoOverlay');
const closeDayDetailBtn = document.getElementById('closeDayDetail');
const nameInput = document.getElementById('nameInput');
const photoInput = document.getElementById('photoInput');
const photoPreview = document.getElementById('photoPreview');
const photoPreviewWrap = document.getElementById('photoPreviewWrap');
const startChallengeBtn = document.getElementById('startChallengeBtn');
const afterPhotoInput = document.getElementById('afterPhotoInput');
const afterPhotoPreview = document.getElementById('afterPhotoPreview');
const afterPhotoPreviewWrap = document.getElementById('afterPhotoPreviewWrap');
const saveAfterPhotoBtn = document.getElementById('saveAfterPhotoBtn');
const detailDateEl = document.getElementById('detailDate');
const settingsBtn = document.getElementById('settingsBtn');
const settingsOverlay = document.getElementById('settingsOverlay');
const closeSettingsBtn = document.getElementById('closeSettings');
const restartChallengeBtn = document.getElementById('restartChallengeBtn');
const exportBackupBtn = document.getElementById('exportBackupBtn');
const importBackupInput = document.getElementById('importBackupInput');
const detailStatusEl = document.getElementById('detailStatus');
const detailTasksListEl = document.getElementById('detailTasksList');
const taskCheckboxes = Array.from(document.querySelectorAll('.task-item input'));
const todayLabelEl = document.getElementById('todayLabel');
const todayProgressEl = document.getElementById('todayProgress');
const milestoneBadgesEl = document.getElementById('milestoneBadges');
const taskWarningEl = document.getElementById('taskWarning');
const totalDays = 184;
const MILESTONES = [7, 30, 60, 90, 183];

let challengeData = loadData();
const now = new Date();
const challengeStart = new Date(now.getFullYear(), 6, 1);
const challengeEnd = new Date(now.getFullYear(), 11, 31, 23, 59, 59);
const challengeEndDay = new Date(challengeEnd);
challengeEndDay.setHours(0, 0, 0, 0);

function pad(value) {
  return String(value).padStart(2, '0');
}

function formatDate(date) {
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function getDateKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function loadData() {
  const value = localStorage.getItem(STORAGE_KEY);
  if (value) {
    try {
      return JSON.parse(value);
    } catch (error) {
      console.warn('Corrupt local storage data, resetting.');
    }
  }
  return {
    name: '',
    beforePhoto: '',
    afterPhoto: '',
    entries: {}
  };
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(challengeData));
}

function getTodayEntry(createIfMissing = false) {
  const todayKey = getTodayKey();
  let entry = challengeData.entries[todayKey];
  if (!entry && createIfMissing) {
    entry = { tasks: new Array(TASK_LABELS.length).fill(false), status: 'pending' };
    challengeData.entries[todayKey] = entry;
  }
  return entry;
}

function handleTaskCheckboxChange() {
  const todayKey = getTodayKey();
  const entry = getTodayEntry(true);
  entry.tasks = taskCheckboxes.map((checkbox) => checkbox.checked).slice(0, TASK_LABELS.length);
  if (entry.status !== 'completed') {
    entry.status = 'pending';
  }
  saveData();
  updateTaskSection();
}

function openSettings() {
  settingsOverlay.classList.remove('hidden');
}

function closeSettings() {
  settingsOverlay.classList.add('hidden');
}

function restartChallenge() {
  challengeData = {
    name: '',
    beforePhoto: '',
    afterPhoto: '',
    entries: {}
  };
  saveData();
  onboardOverlay.classList.remove('hidden');
  dayDetailModal.classList.add('hidden');
  afterPhotoOverlay.classList.add('hidden');
  finalPanel.classList.add('hidden');
  closeSettings();
  nameInput.value = '';
  photoInput.value = '';
  photoPreview.src = '';
  photoPreviewWrap.classList.add('hidden');
  afterPhotoInput.value = '';
  afterPhotoPreview.src = '';
  afterPhotoPreviewWrap.classList.add('hidden');
  startChallengeBtn.disabled = true;
  taskCheckboxes.forEach((checkbox) => {
    checkbox.checked = false;
    checkbox.disabled = false;
  });
  completeBtn.disabled = true;
  completeBtn.textContent = 'Complete Today';
  completeHintEl.textContent = 'Tick all tasks to unlock today\'s completion.';
  generateCalendar();
  updateDashboard();
}

function exportBackup() {
  const backupData = JSON.stringify(challengeData, null, 2);
  const blob = new Blob([backupData], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'comeback-challenge-backup.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function importBackup(event) {
  const file = event.target.files[0];
  if (!file) {
    return;
  }
  const reader = new FileReader();
  reader.onload = (loadEvent) => {
    try {
      const parsed = JSON.parse(loadEvent.target.result);
      if (parsed && typeof parsed === 'object') {
        challengeData = {
          name: parsed.name || '',
          beforePhoto: parsed.beforePhoto || '',
          afterPhoto: parsed.afterPhoto || '',
          entries: parsed.entries || {}
        };
        saveData();
        closeSettings();
        generateCalendar();
        updateDashboard();
      }
    } catch (error) {
      console.warn('Invalid backup file.', error);
    }
  };
  reader.readAsText(file);
}

function isSameDay(dateA, dateB) {
  return dateA.getFullYear() === dateB.getFullYear() && dateA.getMonth() === dateB.getMonth() && dateA.getDate() === dateB.getDate();
}

function getTodayKey() {
  return getDateKey(new Date());
}

function getDayStatus(dayKey) {
  const todayKey = getTodayKey();
  const nowDate = new Date();
  const [year, month, day] = dayKey.split('-').map(Number);
  const date = new Date(year, month - 1, day, 12);
  const entry = challengeData.entries[dayKey];
  if (entry && entry.status === 'completed') {
    return 'completed';
  }
  if (dayKey === todayKey) {
    return 'today';
  }
  if (date < nowDate && date >= challengeStart) {
    return 'missed';
  }
  return 'upcoming';
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function updateCountdown() {
  const nowDate = new Date();
  const diff = challengeEnd - nowDate;
  if (diff <= 0) {
    countdownTextEl.textContent = 'Challenge ends today.';
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  countdownTextEl.textContent = `Ends in ${days}d ${hours}h ${minutes}m ${seconds}s`;
}

function computeStats() {
  const today = new Date();
  let completed = 0;
  let missed = 0;
  let bestStreak = 0;
  let currentStreak = 0;
  let running = 0;
  const dayIterator = new Date(challengeStart);
  const todayKey = getTodayKey();
  const lastDate = today < challengeEnd ? today : challengeEnd;

  while (dayIterator <= lastDate) {
    const key = getDateKey(dayIterator);
    const status = getDayStatus(key);
    if (status === 'completed') {
      completed += 1;
      running += 1;
      bestStreak = Math.max(bestStreak, running);
    } else {
      if (dayIterator < today) {
        missed += 1;
      }
      running = 0;
    }
    if (key === todayKey) {
      currentStreak = running;
    }
    dayIterator.setDate(dayIterator.getDate() + 1);
  }

  const normalizedToday = new Date(today);
  normalizedToday.setHours(0, 0, 0, 0);
  if (normalizedToday <= challengeEndDay && getDayStatus(todayKey) !== 'completed') {
    currentStreak = 0;
  }

  return {
    completed,
    missed,
    currentStreak,
    bestStreak,
    completionPercent: Math.round((completed / totalDays) * 100)
  };
}

function updateDashboard() {
  const today = new Date();
  todayDateEl.textContent = `Today • ${formatDate(today)}`;
  totalDaysEl.textContent = totalDays;
  const stats = computeStats();
  daysCompletedEl.textContent = stats.completed;
  daysRemainingEl.textContent = Math.max(totalDays - stats.completed, 0);
  daysCompletedSoFarEl.textContent = `${stats.completionPercent}%`;
  userNameEl.textContent = challengeData.name || 'Friend';
  currentStreakEl.textContent = stats.currentStreak;
  bestStreakEl.textContent = stats.bestStreak;
  completionPercentEl.textContent = `${stats.completionPercent}%`;
  percentageLabelEl.textContent = `${stats.completionPercent}%`;
  progressFillEl.style.width = `${clamp(stats.completionPercent, 0, 100)}%`;
  dailyQuoteEl.textContent = QUOTES[(today.getDate() + today.getMonth()) % QUOTES.length];
  const yesterdayDate = new Date(today);
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterdayKey = getDateKey(yesterdayDate);
  const yesterdayStatus = challengeData.entries[yesterdayKey] && challengeData.entries[yesterdayKey].status === 'completed' ? 'completed' : 'missed';

  if (today > challengeStart && yesterdayDate >= challengeStart) {
    if (yesterdayStatus === 'missed') {
      dailyMessageEl.textContent = 'You missed yesterday. Don\'t let one bad day become two.';
    } else if (yesterdayStatus === 'completed') {
      dailyMessageEl.textContent = 'Welcome back. Another day to build your comeback.';
    } else {
      dailyMessageEl.textContent = 'Build momentum. One step at a time.';
    }
  } else {
    dailyMessageEl.textContent = 'Your comeback starts strong. Stay consistent.';
  }

  statCompletedEl.textContent = stats.completed;
  statMissedEl.textContent = stats.missed;
  statCurrentStreakEl.textContent = stats.currentStreak;
  statBestStreakEl.textContent = stats.bestStreak;
  statPercentEl.textContent = `${stats.completionPercent}%`;
  statRemainingEl.textContent = Math.max(totalDays - stats.completed, 0);

  if (challengeData.afterPhoto && stats.completed === totalDays) {
    showFinalPanel();
  }

  if (stats.completed === totalDays && !challengeData.afterPhoto && getTodayKey() === getDateKey(challengeEnd)) {
    showAfterPhotoDialog();
  }

  updateTaskSection();
  // Render milestone badges
  if (milestoneBadgesEl) {
    const html = MILESTONES.map((m) => `
      <span class="badge ${stats.completed >= m ? 'earned' : ''}">${m}d</span>
    `).join('');
    milestoneBadgesEl.innerHTML = html;
  }
}

function updateTaskSection() {
  const todayKey = getTodayKey();
  const entry = challengeData.entries[todayKey];
  const completedToday = entry && entry.status === 'completed';
  const savedTasks = entry && Array.isArray(entry.tasks)
    ? entry.tasks.concat(new Array(TASK_LABELS.length).fill(false)).slice(0, TASK_LABELS.length)
    : new Array(TASK_LABELS.length).fill(false);
  // If saved entry exists but length mismatches, migrate to padded array without losing data
  if (entry && Array.isArray(entry.tasks) && entry.tasks.length !== TASK_LABELS.length) {
    entry.tasks = savedTasks.slice();
    saveData();
  }
  taskCheckboxes.forEach((checkbox, index) => {
    checkbox.disabled = completedToday;
    checkbox.checked = !!savedTasks[index];
  });
  const checkedCount = savedTasks.filter(Boolean).length;
  if (todayProgressEl) todayProgressEl.textContent = `${checkedCount} / ${TASK_LABELS.length}`;
  if (completedToday) {
    completeBtn.textContent = 'Already Completed';
    completeBtn.disabled = true;
    completeHintEl.textContent = 'Great work — you have completed today.';
  } else {
    completeBtn.textContent = 'Complete Today';
    completeBtn.disabled = !taskCheckboxes.every((checkbox) => checkbox.checked);
    completeHintEl.textContent = taskCheckboxes.every((checkbox) => checkbox.checked)
      ? 'Ready to save today and keep your streak.'
      : 'Tick all tasks to unlock today\'s completion.';
  }

  // Show a gentle warning if yesterday was missed and today is not fully checked
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  let yesterdayMissed = false;
  if (yesterdayDate >= challengeStart) {
    const yKey = getDateKey(yesterdayDate);
    const yEntry = challengeData.entries[yKey];
    const yDateObj = new Date(yesterdayDate);
    yDateObj.setHours(0, 0, 0, 0);
    if (yDateObj < new Date()) {
      yesterdayMissed = !yEntry || yEntry.status !== 'completed';
    }
  }
  if (taskWarningEl) {
    if (!taskCheckboxes.every((c) => c.checked) && yesterdayMissed) {
      taskWarningEl.classList.remove('hidden');
      taskWarningEl.textContent = "You missed yesterday — don’t let one day become two. Finish today's tasks.";
    } else {
      taskWarningEl.classList.add('hidden');
      taskWarningEl.textContent = '';
    }
  }

  todayLabelEl.textContent = 'Today';
}

function generateCalendar() {
  calendarGridEl.innerHTML = '';
  const monthNames = ['July', 'August', 'September', 'October', 'November', 'December'];

  for (let month = 6; month <= 11; month += 1) {
    const monthIndex = month - 6;
    const monthBlock = document.createElement('div');
    const monthTitle = document.createElement('div');
    monthTitle.className = 'month-title';
    monthTitle.innerHTML = `<span>${monthNames[monthIndex]}</span><small>${new Date(now.getFullYear(), month, 1).toLocaleString('en-US', { month: 'short' })}</small>`;
    monthBlock.appendChild(monthTitle);

    const monthRow = document.createElement('div');
    monthRow.className = 'month-row';
    const daysInMonth = new Date(now.getFullYear(), month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(now.getFullYear(), month, day, 12);
      const dayKey = getDateKey(date);
      const status = getDayStatus(dayKey);
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = `day-cell ${status}`;
      cell.dataset.date = dayKey;
      cell.innerHTML = `<span>${day}</span><small>${status === 'completed' ? 'Done' : status === 'missed' ? 'Missed' : status === 'today' ? 'Today' : 'Upcoming'}</small>`;
      if (status === 'completed') {
        cell.addEventListener('click', () => showDayDetail(dayKey));
      }
      if (status === 'today') {
        cell.setAttribute('aria-current', 'date');
      }
      monthRow.appendChild(cell);
    }

    monthBlock.appendChild(monthRow);
    calendarGridEl.appendChild(monthBlock);
  }
}

function showDayDetail(dayKey) {
  const entry = challengeData.entries[dayKey];
  detailDateEl.textContent = new Date(dayKey).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  if (entry && entry.status === 'completed') {
    detailStatusEl.textContent = 'Completed';
    detailTasksListEl.innerHTML = TASK_LABELS.map((task) => `<li>✅ ${task}</li>`).join('');
  } else {
    detailStatusEl.textContent = 'Missed';
    detailTasksListEl.innerHTML = TASK_LABELS.map((task) => `<li>❌ ${task}</li>`).join('');
  }
  dayDetailModal.classList.remove('hidden');
}

function closeDayDetail() {
  dayDetailModal.classList.add('hidden');
}

function showAfterPhotoDialog() {
  afterPhotoOverlay.classList.remove('hidden');
}

function hideAfterPhotoDialog() {
  afterPhotoOverlay.classList.add('hidden');
}

function showFinalPanel() {
  finalPanel.classList.remove('hidden');
  finalBeforePhoto.src = challengeData.beforePhoto;
  finalAfterPhoto.src = challengeData.afterPhoto;
  const stats = computeStats();
  finalCompletedEl.textContent = stats.completed;
  finalStreakEl.textContent = stats.currentStreak;
  finalBestEl.textContent = stats.bestStreak;
  finalPercentEl.textContent = `${stats.completionPercent}%`;
  document.getElementById('finalPanel').scrollIntoView({ behavior: 'smooth' });
  triggerConfetti();
}

function triggerConfetti() {
  const confetti = document.getElementById('confetti');
  confetti.classList.remove('hidden');
  setTimeout(() => confetti.classList.add('hidden'), 4200);
}

function updateOnboardingState() {
  const validName = nameInput.value.trim().length > 0;
  const validPhoto = !!photoPreview.src;
  startChallengeBtn.disabled = !(validName && validPhoto);
}

function handlePhotoUpload(event) {
  const file = event.target.files[0];
  if (!file) {
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    photoPreview.src = e.target.result;
    photoPreviewWrap.classList.remove('hidden');
    updateOnboardingState();
  };
  reader.readAsDataURL(file);
}

function handleAfterPhotoUpload(event) {
  const file = event.target.files[0];
  if (!file) {
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    afterPhotoPreview.src = e.target.result;
    afterPhotoPreviewWrap.classList.remove('hidden');
    saveAfterPhotoBtn.disabled = false;
  };
  reader.readAsDataURL(file);
}

function startChallenge() {
  const name = nameInput.value.trim();
  const beforePhoto = photoPreview.src;
  if (!name || !beforePhoto) {
    return;
  }
  challengeData.name = name;
  challengeData.beforePhoto = beforePhoto;
  saveData();
  onboardOverlay.classList.add('hidden');
  generateCalendar();
  updateDashboard();
}

function saveAfterPhoto() {
  const afterPhoto = afterPhotoPreview.src;
  if (!afterPhoto) {
    return;
  }
  challengeData.afterPhoto = afterPhoto;
  saveData();
  hideAfterPhotoDialog();
  updateDashboard();
}

function completeToday() {
  const todayKey = getTodayKey();
  if (challengeData.entries[todayKey] && challengeData.entries[todayKey].status === 'completed') {
    return;
  }
  if (!taskCheckboxes.every((checkbox) => checkbox.checked)) {
    return;
  }
  challengeData.entries[todayKey] = {
    tasks: taskCheckboxes.map((checkbox) => checkbox.checked).slice(0, TASK_LABELS.length),
    status: 'completed',
    completedAt: new Date().toISOString()
  };
  saveData();
  generateCalendar();
  updateDashboard();
  // show a short motivational message after completing today's tasks
  dailyMessageEl.textContent = QUOTES[Math.floor(Math.random() * QUOTES.length)];
}

function initializeApp() {
  if (!challengeData.name || !challengeData.beforePhoto) {
    onboardOverlay.classList.remove('hidden');
  } else {
    onboardOverlay.classList.add('hidden');
  }
  generateCalendar();
  updateDashboard();
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function getImageDataFromDataURL(dataURL) {
  const base64 = dataURL.split(',')[1];
  const binary = atob(base64);
  const array = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    array[i] = binary.charCodeAt(i);
  }
  return array;
}

async function prepareJpegDataUrl(dataURL, maxWidth = 320) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = Math.min(1, maxWidth / image.width);
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', 0.8));
    };
    image.src = dataURL;
  });
}

function pdfEscape(text) {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

async function createPdfBlob(report) {
  const encoder = new TextEncoder();
  const bodyCommands = [];
  const margin = 50;
  const lineHeight = 20;
  let yPos = 760;
  const addText = (text, size = 14) => {
    bodyCommands.push(`/${'F1'} ${size} Tf`);
    bodyCommands.push(`${margin} ${yPos} Td`);
    bodyCommands.push(`(${pdfEscape(text)}) Tj`);
    yPos -= lineHeight;
  };
  addText(`Name: ${report.name}`, 18);
  addText(`Challenge duration: July 1 - December 31`, 14);
  addText(`Days completed: ${report.completed}`, 14);
  addText(`Days missed: ${report.missed}`, 14);
  addText(`Best streak: ${report.bestStreak}`, 14);
  addText(`Final completion: ${report.completionPercent}%`, 14);
  if (report.message) {
    addText(report.message, 14);
  }

  const imageObjects = [];
  const xObjectEntries = [];
  let imageCount = 0;

  if (report.beforePhoto) {
    imageCount += 1;
    xObjectEntries.push({ name: '/Im1', key: `Im1`, positionX: 50, positionY: 520 });
    imageObjects.push({ key: 'Im1', dataUrl: report.beforePhoto });
  }
  if (report.afterPhoto) {
    imageCount += 1;
    xObjectEntries.push({ name: '/Im2', key: `Im2`, positionX: 320, positionY: 520 });
    imageObjects.push({ key: 'Im2', dataUrl: report.afterPhoto });
  }

  let xObjectsString = '';
  if (imageObjects.length > 0) {
    xObjectsString = '/XObject << ' + imageObjects.map((img, index) => `${img.key} ${6 + index} 0 R`).join(' ') + ' >>';
  }

  const imageStreamCommands = [];
  if (imageObjects.length > 0) {
    for (const entry of xObjectEntries) {
      imageStreamCommands.push('q');
      imageStreamCommands.push('220 0 0 150 ' + entry.positionX + ' ' + entry.positionY + ' cm');
      imageStreamCommands.push(`${entry.name} Do`);
      imageStreamCommands.push('Q');
    }
  }

  const streamCommands = [...imageStreamCommands, 'BT', ...bodyCommands, 'ET'];
  const contentText = streamCommands.join('\n');
  const contentBytes = encoder.encode(contentText);
  const contentStream = `<< /Length ${contentBytes.length} >>\nstream\n${contentText}\nendstream\n`;

  const objects = [];
  const objectEntries = [];
  const pushObject = (text) => {
    objectEntries.push({ text, bytes: null });
    return objectEntries.length;
  };
  const pushImageObject = (headerText, imageBytes) => {
    objectEntries.push({ text: headerText, bytes: imageBytes });
    return objectEntries.length;
  };

  pushObject(`1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`);
  pushObject(`2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n`);
  pushObject(`3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> ${xObjectsString ? `/ProcSet [/PDF /Text /ImageC] ${xObjectsString}` : ''} >> /Contents 5 0 R >>\nendobj\n`);
  pushObject(`4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`);
  pushObject(`5 0 obj\n${contentStream}endobj\n`);

  if (imageObjects.length > 0) {
    for (let index = 0; index < imageObjects.length; index += 1) {
      const entry = imageObjects[index];
      const cleanDataUrl = await prepareJpegDataUrl(entry.dataUrl);
      const imageBytes = getImageDataFromDataURL(cleanDataUrl);
      const width = 220;
      const height = 150;
      const header = `${6 + index} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imageBytes.length} >>\nstream\n`;
      pushImageObject(header, imageBytes);
    }
  }

  const chunks = [];
  let offset = 0;
  const offsets = [0];
  objectEntries.forEach((entry) => {
    const textBytes = encoder.encode(entry.text);
    chunks.push(textBytes);
    offset += textBytes.length;
    if (entry.bytes) {
      chunks.push(entry.bytes);
      offset += entry.bytes.length;
      const footer = encoder.encode('\nendstream\nendobj\n');
      chunks.push(footer);
      offset += footer.length;
    }
    offsets.push(offset);
  });

  const xrefOffset = offset;
  const xrefLines = ['xref', `0 ${objectEntries.length + 1}`, '0000000000 65535 f '];
  offsets.slice(1).forEach((start) => {
    xrefLines.push(String(start).padStart(10, '0') + ' 00000 n ');
  });
  const trailer = `trailer\n<< /Size ${objectEntries.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  chunks.push(encoder.encode(xrefLines.join('\n') + '\n'));
  chunks.push(encoder.encode(trailer));

  return new Blob(chunks, { type: 'application/pdf' });
}

async function downloadReport() {
  const stats = computeStats();
  const report = {
    name: challengeData.name,
    completed: stats.completed,
    missed: stats.missed,
    bestStreak: stats.bestStreak,
    completionPercent: stats.completionPercent,
    message: 'You completed the 6 Months Comeback Challenge.',
    beforePhoto: challengeData.beforePhoto,
    afterPhoto: challengeData.afterPhoto
  };
  const pdfBlob = await createPdfBlob(report);
  const url = URL.createObjectURL(pdfBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'comeback-challenge-report.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function attachEventListeners() {
  taskCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener('change', handleTaskCheckboxChange);
  });
  completeBtn.addEventListener('click', completeToday);
  nameInput.addEventListener('input', updateOnboardingState);
  photoInput.addEventListener('change', handlePhotoUpload);
  startChallengeBtn.addEventListener('click', startChallenge);
  closeDayDetailBtn.addEventListener('click', closeDayDetail);
  dayDetailModal.addEventListener('click', (event) => {
    if (event.target === dayDetailModal) closeDayDetail();
  });
  afterPhotoInput.addEventListener('change', handleAfterPhotoUpload);
  saveAfterPhotoBtn.addEventListener('click', saveAfterPhoto);
  downloadReportBtn.addEventListener('click', downloadReport);
  settingsBtn.addEventListener('click', openSettings);
  closeSettingsBtn.addEventListener('click', closeSettings);
  restartChallengeBtn.addEventListener('click', restartChallenge);
  exportBackupBtn.addEventListener('click', exportBackup);
  importBackupInput.addEventListener('change', importBackup);
  settingsOverlay.addEventListener('click', (event) => {
    if (event.target === settingsOverlay) closeSettings();
  });
}

attachEventListeners();
initializeApp();
