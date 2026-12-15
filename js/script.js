const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = '01010101010101010101010101010101';
const fontSize = 25;
const columns = canvas.width / fontSize;

const drops = [];
for (let x = 0; x < columns; x++) {
    drops[x] = Math.random() * -20; 
}

function draw() {
    // Полностью очищаем экран каждый кадр
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        // Начинаем рисовать только когда капля заехала на экран
        if (drops[i] > 0) {
            
            // Рисуем "хвостик" из 4 символов, который летит вместе с каплей
            for (let j = 0; j < 24; j++) {
                // Вычисляем позицию каждого символа в хвосте
                const yPos = (drops[i] - j) * fontSize;
                
                // Если символ находится в пределах экрана
                if (yPos > 0 && yPos < canvas.height) {
                    const text = letters.charAt(Math.floor(Math.random() * letters.length));
                    
                    // Верхний символ (j === 0) - самый яркий и со свечением
                    if (j === 0) {
                        ctx.fillStyle = '#6664af'; // Яркий фиолетовый
                        ctx.shadowBlur = 10; 
                        ctx.shadowColor = '#4d4c90'; 
                    } else {
                        // Остальные символы хвоста - тускнеют с каждым шагом
                        // 0.3 - прозрачность. Чем дальше от капли, тем тусклее
                        ctx.fillStyle = `rgba(139, 138, 255, ${1 - j * 0.05})`; 
                        ctx.shadowBlur = 10;          // Мягкое размытие (попробуй 4 или 6)
                        ctx.shadowColor = '#7dd3fc';
                    }

                    ctx.fillText(text, i * fontSize, yPos);
                }
            }
            // Сбрасываем тень после отрисовки
            ctx.shadowBlur = 0;
        }

        drops[i]++;

        // Если капля упала за нижний край, возвращаем её наверх
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
    }
}

// Пауза перед стартом
setTimeout(() => {
    setInterval(draw, 80);
}, 0);

// Обработка ресайза
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
const freeScroll = matchMedia(
    '(max-width: 1024px), (any-pointer: coarse), (hover: none), (prefers-reduced-motion: reduce)'
);

const stats = document.querySelector('.stats-section');
const panel = document.querySelector('.glass-panel');

if (stats && panel) {
    const title = stats.querySelector('.section-title');
    const end = stats.querySelector('.bottom-text');

    const topOf = el =>
        scrollY + el.getBoundingClientRect().top;

    let lockedUntil = 0;

    window.addEventListener('wheel', e => {

        if (
            freeScroll.matches ||
            e.ctrlKey ||
            e.shiftKey ||
            !e.cancelable ||
            Math.abs(e.deltaY) <= Math.abs(e.deltaX)
        ) return;

        const now = e.timeStamp;

        if (now < lockedUntil) {
            e.preventDefault();

            lockedUntil = Math.max(
                lockedUntil,
                now + 120
            );

            return;
        }

        const header = document.querySelector('.site-header');

        const gap =
            (header?.getBoundingClientRect().bottom || 0) + 12;

        const start = Math.min(
            topOf(stats),
            topOf(title) - gap
        );

        const finish =
            topOf(end) + end.offsetHeight - innerHeight + 8;

        const stops = [0, start];

        // Для невысоких экранов
        if (finish > start + 8) {
            stops.push(finish);
        }

        stops.push(topOf(panel) - gap);

        const dir = Math.sign(e.deltaY);

        if (dir < 0) stops.reverse();

        const next = stops.find(
            y => (y - scrollY) * dir > 3
        );

        if (next === undefined) return;

        const unit = e.deltaMode === 1
            ? 16
            : e.deltaMode === 2
                ? innerHeight
                : 1;

        const aligned = stops.some(
            y => Math.abs(y - scrollY) <= 3
        );

        if (
            !aligned &&
            Math.abs(next - scrollY) >
            Math.abs(e.deltaY) * unit
        ) return;

        e.preventDefault();

        lockedUntil = now + 650;

        window.scrollTo({
            top: next,
            behavior: 'smooth'
        });

    }, { passive: false });
}