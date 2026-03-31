let currentPin = '';
const correctPin = '0211';

function goToStep2() {
    document.getElementById('step1').classList.remove('active');
    document.getElementById('step2').classList.add('active');
}

function goBack() {
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.remove('active');
    document.getElementById('step1').classList.add('active');
    currentPin = '';
    updatePinDisplay();
    document.getElementById('errorMessage').textContent = '';

    // Stop birthday song
    const audio = document.getElementById('birthdaySong');
    audio.pause();
    audio.currentTime = 0;
}

function enterPin(digit) {
    if (currentPin.length < 4) {
        currentPin += digit;
        updatePinDisplay();

        // Clear error message when user starts typing
        document.getElementById('errorMessage').textContent = '';
    }
}

function updatePinDisplay() {
    for (let i = 1; i <= 4; i++) {
        const dot = document.getElementById(`dot${i}`);
        if (i <= currentPin.length) {
            dot.classList.add('filled');
        } else {
            dot.classList.remove('filled');
        }
    }
}

function clearPin() {
    if (currentPin.length > 0) {
        currentPin = currentPin.slice(0, -1);
        updatePinDisplay();
        document.getElementById('errorMessage').textContent = '';
    }
}

function submitPin() {
    if (currentPin.length !== 4) {
        document.getElementById('errorMessage').textContent = '비밀번호 4자리를 모두 입력해주세요';
        return;
    }

    if (currentPin === correctPin) {
        // Correct PIN
        document.getElementById('step2').classList.remove('active');
        document.getElementById('step3').classList.add('active');

        // Play birthday song
        const audio = document.getElementById('birthdaySong');
        audio.play().catch(err => {
            console.log('Auto-play prevented:', err);
        });

        // Create confetti
        createConfetti();
    } else {
        // Incorrect PIN
        document.getElementById('errorMessage').textContent = '비밀번호가 올바르지 않습니다. 다시 입력해주세요.';
        currentPin = '';
        updatePinDisplay();

        // Shake animation
        const pinDisplay = document.querySelector('.pin-display');
        pinDisplay.style.animation = 'shake 0.5s';
        setTimeout(() => {
            pinDisplay.style.animation = '';
        }, 500);
    }
}

// Allow keyboard input for desktop testing
document.addEventListener('keydown', (e) => {
    if (document.getElementById('step2').classList.contains('active')) {
        if (e.key >= '0' && e.key <= '9') {
            enterPin(e.key);
        } else if (e.key === 'Backspace') {
            clearPin();
        } else if (e.key === 'Enter') {
            submitPin();
        }
    }
});

// Create confetti effect
function createConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#FF6B9D', '#C06CFF', '#6E8EFF', '#FFD93D', '#FFC371', '#FF9A8B'];

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(confetti);
    }
}

// Add shake animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);
