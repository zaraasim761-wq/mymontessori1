// Global Variables
let myStars = parseInt(localStorage.getItem('myStars')) || 0;
let userAge = localStorage.getItem('userAge');
let safeMode = localStorage.getItem('safeMode') === 'true';

// Sound Setup
const successSound = new Audio(); // Assuming we use Speech Synthesis as primary feedback
const ttsVoice = window.speechSynthesis;

document.addEventListener('DOMContentLoaded', () => {
    updateUI();

    if (!userAge && window.location.pathname.includes('index.html')) {
        document.getElementById('ageModal').classList.add('active');
    }

    // Time Tracking
    if (!localStorage.getItem('timeSpent')) {
        localStorage.setItem('timeSpent', '0');
    }

    setInterval(() => {
        let t = parseInt(localStorage.getItem('timeSpent')) || 0;
        localStorage.setItem('timeSpent', t + 1);
    }, 60000); // add 1 minute every 60s

    applyLanguage();

    if (safeMode && document.getElementById('safeModeBtn')) {
        let btn = document.getElementById('safeModeBtn');
        btn.classList.add('active');
        btn.innerText = '🛡️ Safe Mode: ON';
    }

    // World unlock logic
    unlockWorlds();
});

function updateUI() {
    let starEl = document.getElementById('navStars');
    if (starEl) starEl.innerText = myStars;

    let avatarEl = document.getElementById('navAvatar');
    if (avatarEl) {
        avatarEl.innerText = localStorage.getItem('myAvatar') || '👦🏽';
    }

    let username = localStorage.getItem('username');
    let loginBtn = document.getElementById('loginBtn');
    if (username && loginBtn) {
        loginBtn.innerText = '👤 ' + username;
    }
}

function setAge(ageStr) {
    localStorage.setItem('userAge', ageStr);
    userAge = ageStr;
    document.getElementById('ageModal').classList.remove('active');
    teacherSpeak("Welcome friend! Are you ready for an adventure? Tap the Alphabet Forest to begin!");
}

function addStars(num) {
    myStars += num;
    localStorage.setItem('myStars', myStars);
    updateUI();
    unlockWorlds();
    teacherSpeak(`Great job! You earned ${num} stars! Your total is ${myStars}.`);
}

function unlockWorlds() {
    // 30 Stars = Animal Jungle
    // 50 Stars = Space World
    let w3 = document.getElementById('world3');
    let w4 = document.getElementById('world4');

    if (w3 && myStars >= 30) {
        w3.classList.remove('locked');
        let ov = w3.querySelector('.locked-overlay');
        if (ov) ov.style.display = 'none';
        w3.href = 'animal-jungle.html';
    }

    if (w4 && myStars >= 50) {
        w4.classList.remove('locked');
        let ov = w4.querySelector('.locked-overlay');
        if (ov) ov.style.display = 'none';
        w4.href = 'space-world.html';
    }
}

// AI Teacher Feedback
const encouragements = [
    "You are doing amazing!",
    "Keep up the great work!",
    "Wow, you are so smart!",
    "I'm super proud of you!",
    "Don't give up, you've got this!"
];

function teacherFeedback() {
    let msg = encouragements[Math.floor(Math.random() * encouragements.length)];
    teacherSpeak(msg);
}

function teacherSpeak(text, callback = null) {
    let bubble = document.getElementById('teacherMsg');
    if (bubble) {
        bubble.innerText = text;
        bubble.classList.add('show');
        setTimeout(() => { bubble.classList.remove('show'); }, 4000);
    }

    if (ttsVoice.speaking) ttsVoice.cancel();
    let utterance = new SpeechSynthesisUtterance(text);
    utterance.pitch = 1.5; // Cute voice
    utterance.rate = 1.0;

    if (callback) {
        utterance.onend = callback;
    }
    ttsVoice.speak(utterance);
}

// Safe Mode
function toggleSafeMode() {
    if (!safeMode) {
        document.getElementById('parentModal').classList.add('active');
    } else {
        // Just turn it off directly (in real life, maybe require PIN to turn OFF)
        safeMode = false;
        localStorage.setItem('safeMode', 'false');
        let btn = document.getElementById('safeModeBtn');
        btn.classList.remove('active');
        btn.innerText = '🛡️ Safe Mode: OFF';
    }
}

function verifyPin() {
    let pin = document.getElementById('parentPin').value;
    if (pin === '1234') {
        safeMode = true;
        localStorage.setItem('safeMode', 'true');
        closeParentModal();
        let btn = document.getElementById('safeModeBtn');
        btn.classList.add('active');
        btn.innerText = '🛡️ Safe Mode: ON';
        alert("Safe Mode Activated! Screen time limits and restricted access are now running in the background.");
    } else {
        teacherSpeak("Oops, wrong password!");
    }
}

function closeParentModal() {
    document.getElementById('parentModal').classList.remove('active');
    document.getElementById('parentPin').value = '';
}

// --- LOGIN LOGIC ---
function openLoginModal() {
    let loginMod = document.getElementById('loginModal');
    if (loginMod) loginMod.classList.add('active');
}

function closeLoginModal() {
    let loginMod = document.getElementById('loginModal');
    if (loginMod) loginMod.classList.remove('active');
}

function loginUser() {
    let un = document.getElementById('usernameInput').value;
    if (un && un.trim().length > 0) {
        localStorage.setItem('username', un);
        updateUI();
        closeLoginModal();
        teacherSpeak("Welcome back, " + un + "!");
    } else {
        alert("Please enter a username!");
    }
}

// --- LANGUAGE TOGGLE ---
let currentLang = localStorage.getItem('lang') || 'en';

function toggleLang() {
    currentLang = currentLang === 'en' ? 'ur' : 'en';
    localStorage.setItem('lang', currentLang);
    applyLanguage();
}

const translations = {
    'en': {
        'Where do you want to go today? 🚀': 'Where do you want to go today? 🚀',
        'Earn stars to travel to new magical worlds!': 'Earn stars to travel to new magical worlds!',
        'Learning TV 📺': 'Learning TV 📺',
        'Fun shorts & nursery rhymes!': 'Fun shorts & nursery rhymes!',
        'Alphabet Forest 🌳': 'Alphabet Forest 🌳',
        'Math Mountain ⛰️': 'Math Mountain ⛰️',
        'Creative Studio': 'Creative Studio',
        'Talking Stories': 'Talking Stories',
        'Brain Gym': 'Brain Gym',
        'Quest Game': 'Quest Game'
    },
    'ur': {
        'Where do you want to go today? 🚀': 'آج آپ کہاں جانا چاہتے ہیں؟ 🚀',
        'Earn stars to travel to new magical worlds!': 'نئی جادوئی دنیا میں جانے کے لئے ستارے کمائیں!',
        'Learning TV 📺': 'لرننگ ٹی وی 📺',
        'Fun shorts & nursery rhymes!': 'مزے دار کارٹون اور نظمیں!',
        'Alphabet Forest 🌳': 'حروف تہجی کا جنگل 🌳',
        'Math Mountain ⛰️': 'ریاضی کا پہاڑ ⛰️',
        'Creative Studio': 'تخلیقی سٹوڈیو',
        'Talking Stories': 'بولتی کہانیاں',
        'Brain Gym': 'دماغی ورزش',
        'Quest Game': 'پراسرار کھیل'
    }
};

function applyLanguage() {
    let btn = document.getElementById('langBtn');
    if (btn) {
        btn.innerText = currentLang === 'en' ? '🌐 EN' : '🇵🇰 UR';
    }

    let textEls = document.querySelectorAll('h1, h2, p');
    textEls.forEach(el => {
        let pureText = el.innerText.trim();
        // Skip elements with children like spans unless we check carefully, 
        // but for now simple innerText replacement works for our tags.
        let originalText = el.getAttribute('data-en');
        if (!originalText) {
            el.setAttribute('data-en', pureText);
            originalText = pureText;
        }

        if (translations[currentLang] && translations[currentLang][originalText]) {
            el.innerText = translations[currentLang][originalText];
        }
    });
}

// --- PROGRESS REPORT ---
function openProgressModal() {
    let progMod = document.getElementById('progressModal');
    if (progMod) {
        let t = parseInt(localStorage.getItem('timeSpent')) || 0;
        let v = parseInt(localStorage.getItem('videosWatched')) || 0;

        document.getElementById('timeSpentVal').innerText = t + " mins";
        document.getElementById('starsVal').innerText = myStars;
        document.getElementById('videosWatchedVal').innerText = v;

        loadReviews();
        progMod.classList.add('active');
    }
}

function closeProgressModal() {
    let progMod = document.getElementById('progressModal');
    if (progMod) progMod.classList.remove('active');
}

function submitReview() {
    let rev = document.getElementById('reviewInput').value;
    if (rev && rev.trim().length > 0) {
        let reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
        reviews.push(rev);
        localStorage.setItem('reviews', JSON.stringify(reviews));
        document.getElementById('reviewInput').value = '';
        loadReviews();
        alert("Review submitted! Thank you!");
    }
}

function loadReviews() {
    let list = document.getElementById('reviewsList');
    if (!list) return;

    let reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
    if (reviews.length > 0) {
        list.innerHTML = reviews.map(r => `<p style="padding:5px; border-bottom:1px solid #ccc;"><i>"${r}"</i></p>`).join('');
    } else {
        list.innerHTML = `<p><i>"Amazing platform, my child loves learning here!" - Sarah (Demo)</i></p>`;
    }
}
