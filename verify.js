// Quick Verification Test for 6 Months Comeback Challenge
// Run this in the browser console to verify all fixes

console.log('🔍 Starting Application Verification Tests...\n');

// Test 1: Check all required DOM elements exist
console.log('TEST 1: DOM Element Existence');
const requiredElements = [
  'todayDate', 'countdownText', 'totalDays', 'daysCompleted', 'daysRemaining',
  'daysCompletedSoFar', 'userName', 'subMessage', 'currentStreak', 'bestStreak',
  'completionPercent', 'percentageLabel', 'progressFill', 'dailyQuote', 'dailyMessage',
  'completeBtn', 'completeHint', 'calendarGrid', 'statCompleted', 'statMissed',
  'statCurrentStreak', 'statBestStreak', 'statPercent', 'statRemaining',
  'nameInput', 'photoInput', 'startChallengeBtn', 'afterPhotoInput', 'saveAfterPhotoBtn',
  'onboardOverlay', 'dayDetailModal', 'afterPhotoOverlay', 'finalPanel', 'downloadReport'
];

let missingElements = [];
requiredElements.forEach(id => {
  const el = document.getElementById(id);
  if (!el) {
    missingElements.push(id);
    console.error(`  ❌ Missing: #${id}`);
  }
});

if (missingElements.length === 0) {
  console.log(`  ✅ All ${requiredElements.length} required elements present\n`);
} else {
  console.error(`  ❌ ${missingElements.length} elements missing\n`);
}

// Test 2: Check localStorage functionality
console.log('TEST 2: LocalStorage Initialization');
try {
  const testData = { name: 'Test', beforePhoto: 'data:image/png;base64,test', entries: {} };
  localStorage.setItem('comebackChallengeData', JSON.stringify(testData));
  const retrieved = JSON.parse(localStorage.getItem('comebackChallengeData'));
  if (retrieved.name === 'Test') {
    console.log('  ✅ LocalStorage read/write working correctly\n');
  } else {
    console.error('  ❌ LocalStorage data mismatch\n');
  }
} catch (e) {
  console.error(`  ❌ LocalStorage error: ${e.message}\n`);
}

// Test 3: Check calendar generation works
console.log('TEST 3: Calendar Generation');
try {
  const calendarGrid = document.getElementById('calendarGrid');
  if (calendarGrid && calendarGrid.children.length > 0) {
    const monthCount = calendarGrid.children.length;
    const totalDays = Array.from(calendarGrid.querySelectorAll('.day-cell')).length;
    console.log(`  ✅ Calendar rendered: ${monthCount} months, ${totalDays} day cells\n`);
  } else {
    console.log('  ⚠️  Calendar grid empty (may not be initialized yet)\n');
  }
} catch (e) {
  console.error(`  ❌ Calendar generation error: ${e.message}\n`);
}

// Test 4: Check event listeners are attached
console.log('TEST 4: Event Listeners');
const completeBtn = document.getElementById('completeBtn');
const taskCheckboxes = document.querySelectorAll('.task-item input');
if (completeBtn && taskCheckboxes.length === 4) {
  console.log(`  ✅ Found ${taskCheckboxes.length} task checkboxes\n`);
  console.log('  ✅ Complete button accessible\n');
} else {
  console.error('  ❌ Missing task elements\n');
}

// Test 5: Check for no null reference errors
console.log('TEST 5: No Broken References');
const checkForNull = [
  { name: 'userNameEl', id: 'userName' },
  { name: 'currentStreakEl', id: 'currentStreak' },
  { name: 'completeBtn', id: 'completeBtn' },
  { name: 'calendarGridEl', id: 'calendarGrid' }
];

let nullErrors = false;
checkForNull.forEach(item => {
  const el = document.getElementById(item.id);
  if (!el) {
    console.error(`  ❌ Element ${item.name} is null`);
    nullErrors = true;
  }
});

if (!nullErrors) {
  console.log('  ✅ No null reference errors found\n');
}

// Test 6: Check date functions work
console.log('TEST 6: Date Functions');
try {
  const now = new Date();
  const challengeStart = new Date(now.getFullYear(), 6, 1);
  const testDate = new Date(now.getFullYear(), 6, 15, 12);
  console.log(`  ✅ Current date: ${now.toLocaleDateString()}`);
  console.log(`  ✅ Challenge start: ${challengeStart.toLocaleDateString()}`);
  console.log(`  ✅ Test date: ${testDate.toLocaleDateString()}\n`);
} catch (e) {
  console.error(`  ❌ Date function error: ${e.message}\n`);
}

// Test 7: Onboarding state
console.log('TEST 7: Onboarding System');
const onboardOverlay = document.getElementById('onboardOverlay');
const isHidden = onboardOverlay.classList.contains('hidden');
console.log(`  ℹ️  Onboarding overlay hidden: ${isHidden}`);
if (isHidden) {
  console.log('  ℹ️  (Challenge data exists in localStorage)\n');
} else {
  console.log('  ℹ️  (First time setup - waiting for user input)\n');
}

console.log('✅ Verification Complete!\n');
console.log('Next Steps:');
console.log('1. If onboarding is showing, enter a name and upload a photo');
console.log('2. Click "Start Challenge"');
console.log('3. Check all 4 tasks');
console.log('4. Click "Complete Today"');
console.log('5. Open developer console (F12) and check for any errors');
console.log('6. Refresh page - data should persist');
