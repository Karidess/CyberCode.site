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

let isScrolling = false;

const heroSection = document.querySelector('.hero-section');
const statsSection = document.querySelector('.stats-section');
const glassPanel = document.querySelector('.glass-panel');

if (heroSection && statsSection && glassPanel) {
    
    window.addEventListener('wheel', (e) => {
        // Если идет анимация — не мешаем
        if (isScrolling) return;

        const scrollY = window.scrollY;
        const heroTop = heroSection.offsetTop;
        const statsTop = statsSection.offsetTop;
        const glassTop = glassPanel.offsetTop;

        const direction = e.deltaY > 0 ? 1 : -1;
        let targetElement = null;

        // ВНИЗ
        if (direction === 1) {
            // Если мы в самом начале (на Hero) -> кидаем на Статистику
            if (scrollY < heroTop + 50) {
                targetElement = statsSection;
            }
            // Если мы на Статистике -> кидаем на Панель
            else if (scrollY >= statsTop - 100 && scrollY < statsTop + 100) {
                targetElement = glassPanel;
            }
        }
        
        // ВВЕРХ
        else if (direction === -1) {
            // Если мы в самом верху панели -> кидаем на Статистику
            if (scrollY <= glassTop + 50 && scrollY > statsTop) {
                targetElement = statsSection;
            }
            // Если мы на Статистике -> кидаем на Hero
            else if (scrollY <= statsTop + 50 && scrollY > 0) {
                targetElement = heroSection;
            }
        }

        if (targetElement) {
            e.preventDefault();
            isScrolling = true;
            
            window.scrollTo({
                top: targetElement.offsetTop - 100, // Отступ для хедера
                behavior: 'smooth'
            });

            // Блокируем на 500мс, чтобы не пролетало два блока
            setTimeout(() => {
                isScrolling = false;
            }, 500);
        }

    }, { passive: false });
}



