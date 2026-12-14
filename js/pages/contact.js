// Внешний сервис или ваш API. Примеры:
//   Formspree:  https://formspree.io/f/XXXXXXX
//   Getform:    https://getform.io/f/XXXXXXX
//   Свой API:   https://api.example.com/contact
// Если пока ничего нет — оставьте пустую строку, и форма покажет "успех"
// локально (полезно на этапе вёрстки).
const CONTACT_ENDPOINT = '';

export function initContactPage() {
    const form = document.querySelector('#contact-form');
    const successBlock = document.querySelector('#success-message');
    const submitBtn = form ? form.querySelector('button[type="submit"]') : null;

    if (!form) return;

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        // Нативная валидация (required, type=email и т.д.)
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const formData = new FormData(form);

        // Блокируем кнопку на время отправки
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.dataset.originalText = submitBtn.textContent;
            submitBtn.textContent = 'Отправка...';
        }

        try {
            if (CONTACT_ENDPOINT) {
                const response = await fetch(CONTACT_ENDPOINT, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
            } else {
                // Заглушка: эндпоинт не задан — эмулируем успех
                await new Promise(resolve => setTimeout(resolve, 400));
            }

            // Показываем сообщение об успехе и прячем форму
            form.style.display = 'none';
            if (successBlock) {
                successBlock.hidden = false;
            }
        } catch (error) {
            console.error('Ошибка отправки формы:', error);
            alert('Не удалось отправить заявку. Попробуйте позже.');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = submitBtn.dataset.originalText || 'Отправить заявку';
            }
        }
    });
}