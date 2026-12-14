
export function initInfoModal() {

    const openBtn = document.getElementById('open-info-btn');
    const closeBtn = document.getElementById('close-info-btn');
    const modal = document.getElementById('info-modal');

    // Если нужных элементов нет — выходим
    if (!openBtn || !modal) return;

    // Открытие
    openBtn.addEventListener('click', () => {
        modal.classList.add('active');
    });

    // Закрытие по крестику
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    // Закрытие по клику на тёмный фон
    modal.addEventListener('click', event => {
        if (event.target === modal) {
            modal.classList.remove('active');
        }
    });
}
