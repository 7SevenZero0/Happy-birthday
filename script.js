// === Настройки ===
const BIRTHDAY_DATE = new Date('2026-03-15T00:00:00'); // Измени дату на нужную

// === Конфетти ===
const COLORS = ['#ff6b6b', '#f4c430', '#ffb88c', '#c44569', '#6bcb77', '#4d96ff'];

function createConfetti(count = 80) {
    const container = document.getElementById('confetti');
    if (!container) return;

    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.cssText = `
            position: fixed;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 6 + 4}px;
            background: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
            left: ${Math.random() * 100}vw;
            top: -20px;
            opacity: ${Math.random() * 0.5 + 0.5};
            transform: rotate(${Math.random() * 360}deg);
            animation: confetti-fall ${Math.random() * 3 + 2}s linear forwards;
            pointer-events: none;
        `;
        confetti.style.setProperty('--delay', `${Math.random() * 0.5}s`);
        container.appendChild(confetti);

        setTimeout(() => confetti.remove(), 5000);
    }
}

// Добавляем keyframes для конфетти, если ещё нет
if (!document.querySelector('#confetti-styles')) {
    const style = document.createElement('style');
    style.id = 'confetti-styles';
    style.textContent = `
        @keyframes confetti-fall {
            to {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Конфетти при загрузке
window.addEventListener('load', () => {
    setTimeout(() => createConfetti(100), 500);
});

// Кнопка "Ещё конфетти"
document.getElementById('moreConfetti')?.addEventListener('click', () => {
    createConfetti(60);
});

// === Таймер обратного отсчёта ===
function updateCountdown() {
    const now = new Date();
    const diff = BIRTHDAY_DATE - now;

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (diff <= 0) {
        if (daysEl) daysEl.textContent = '00';
        if (hoursEl) hoursEl.textContent = '00';
        if (minutesEl) minutesEl.textContent = '00';
        if (secondsEl) secondsEl.textContent = '00';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);
