
export function initLessonNotes(lessonId, contentRoot) {
    if (!lessonId || !contentRoot) return;

    // Удаляем предыдущую панель, если она существует
    document.getElementById('floating-notes-wrapper')?.remove();

    // Уникальное хранилище для урока и всех его тренажёров
    const storageKey = `cybercode_notes_lesson_${lessonId}`;

    let savedNotes = [];

    try {
        savedNotes = JSON.parse(
            localStorage.getItem(storageKey) || '[]'
        );
    } catch (error) {
        console.error('Ошибка загрузки конспекта:', error);
    }

    // ======================================
    // СОЗДАНИЕ РАЗМЕТКИ КОНСПЕКТА
    // На основе src/note.php
    // ======================================

    const wrapper = document.createElement('div');

    wrapper.className = 'floating-notes';
    wrapper.id = 'floating-notes-wrapper';
    wrapper.dataset.lessonId = lessonId;

    wrapper.innerHTML = `
        <button class="notes-toggle-btn" id="notes-toggle-btn">
            <img src="./assets/images/conspect.svg" alt="Конспект">
        </button>
        <div class="notes-window" id="sidebar-container">

            <div
                class="notes-drag-handle"
                id="notes-drag-handle"
            >

                <div class="notes-top">

                    <span class="mini-btn"><img src="./assets/images/conspect.svg" alt="Конспект">Конспект</span>

                    <button
                        class="notes-icon-btn"
                        id="clear-notes-btn"
                        title="Очистить конспект"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 48 48"
                            width="25px"
                            height="25px"
                        >
                            <path d="M24 4C20.49 4 17.57 6.62 17.08 10H6.5a1.5 1.5 0 0 0 0 3h2.14l2.52 26.03A5.5 5.5 0 0 0 16.63 44h14.74a5.5 5.5 0 0 0 5.47-4.97L39.36 13h2.14a1.5 1.5 0 0 0 0-3H30.92C30.43 6.62 27.51 4 24 4z"/>
                        </svg>
                    </button>

                </div>

                <button
                    class="notes-close-btn"
                    id="notes-close-btn"
                >
                    ✖
                </button>

            </div>

            <div class="lesson-notes-panel">
                <ul id="notes-list">
                    <li class="empty-note">
                        Нажимайте на выделенные слова в тексте,
                        чтобы добавить важные мысли сюда.
                    </li>
                </ul>
            </div>

        </div>
    `;

    document.body.appendChild(wrapper);

    // Элементы конспекта
    const windowEl = wrapper.querySelector('#sidebar-container');
    const notesList = wrapper.querySelector('#notes-list');

    const clearBtn = wrapper.querySelector('#clear-notes-btn');
    const closeBtn = wrapper.querySelector('#notes-close-btn');
    const toggleBtn = wrapper.querySelector('#notes-toggle-btn');
    const dragHandle = wrapper.querySelector('#notes-drag-handle');

    // ======================================
    // СОХРАНЕНИЕ
    // ======================================

    function saveNotes() {
        localStorage.setItem(
            storageKey,
            JSON.stringify(savedNotes)
        );
    }

    // ======================================
    // ОТРИСОВКА
    // ======================================

    function renderNotes() {
        notesList.innerHTML = '';

        if (!savedNotes.length) {
            notesList.innerHTML = `
                <li class="empty-note">
                    Нажимайте на выделенные слова в тексте,
                    чтобы добавить важные мысли сюда.
                </li>
            `;
            return;
        }

        savedNotes.forEach(note => {
            const li = document.createElement('li');

            const textWrapper = document.createElement('span');
            textWrapper.className = 'note-text';

            // Сохраняем исходное HTML-выделение red-note
            textWrapper.innerHTML = note.context;

            li.appendChild(textWrapper);
            notesList.appendChild(li);
        });
    }

    // ======================================
    // ИНТЕРАКТИВНЫЕ СЛОВА
    // ======================================

    function getInteractiveWords() {
        return contentRoot.querySelectorAll('.text-mesh[data-id]');
    }

    // Восстанавливаем ранее добавленные слова
    function restoreWords() {
        getInteractiveWords().forEach(word => {
            const wordId = word.dataset.id;

            word.classList.toggle(
                'added',
                savedNotes.some(note => note.id === wordId)
            );
        });
    }

    // Делегирование: работает и с динамическими элементами
    contentRoot.addEventListener('click', event => {
        const word = event.target.closest('.text-mesh[data-id]');

        if (!word || !contentRoot.contains(word)) return;

        if (word.classList.contains('added')) return;

        const wordId = word.dataset.id;

        if (!wordId) return;

        let noteText = '';

        // Если у слова есть готовый контекст
        if (word.hasAttribute('data-context')) {

            noteText = word.getAttribute('data-context');

        } else {

            // Иначе берём предложение, в котором оно находится
            const parent = word.closest('p, li, div');

            if (parent) {
                const sentences =
                    parent.textContent.match(/[^.!?]+[.!?]+/g) ||
                    [parent.textContent];

                const wordText = word.textContent.trim();

                const foundSentence = sentences.find(sentence =>
                    sentence.includes(wordText)
                );

                noteText = foundSentence
                    ? foundSentence.trim()
                    : wordText;

            } else {
                noteText = word.textContent.trim();
            }
        }

        word.classList.add('added');

        savedNotes.push({
            id: wordId,
            context: noteText
        });

        saveNotes();
        renderNotes();
    });

    // ======================================
    // ОЧИСТКА
    // ======================================

    clearBtn.addEventListener('click', () => {

        if (!confirm('Точно очистить конспект?')) return;

        savedNotes = [];

        localStorage.removeItem(storageKey);

        getInteractiveWords().forEach(word => {
            word.classList.remove('added');
        });

        renderNotes();
    });

    // ======================================
    // СВОРАЧИВАНИЕ И РАЗВОРАЧИВАНИЕ
    // ======================================

    function applyVisibilityState(isOpen) {
        if (isOpen) {
            windowEl.style.display = 'flex';
            toggleBtn.style.display = 'none';
        } else {
            windowEl.style.display = 'none';
            toggleBtn.style.display = 'flex';
        }
    }

    const savedVisibility = localStorage.getItem(
        'cybercode_notes_visibility'
    );

    applyVisibilityState(savedVisibility === 'open');

    closeBtn.addEventListener('click', () => {
        applyVisibilityState(false);

        localStorage.setItem(
            'cybercode_notes_visibility',
            'collapsed'
        );
    });

    toggleBtn.addEventListener('click', () => {
        applyVisibilityState(true);

        localStorage.setItem(
            'cybercode_notes_visibility',
            'open'
        );
    });

    // ======================================
    // ПЕРЕТАСКИВАНИЕ
    // ======================================

    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    dragHandle.addEventListener('mousedown', event => {

        if (event.target.closest('button')) return;

        isDragging = true;

        const rect = windowEl.getBoundingClientRect();

        offsetX = event.clientX - rect.left;
        offsetY = event.clientY - rect.top;

        windowEl.style.transition = 'none';

        event.preventDefault();
    });

    document.addEventListener('mousemove', event => {

        if (!isDragging) return;

        let newX = event.clientX - offsetX;
        let newY = event.clientY - offsetY;

        newX = Math.max(
            0,
            Math.min(newX, window.innerWidth - windowEl.offsetWidth)
        );

        newY = Math.max(
            0,
            Math.min(newY, window.innerHeight - windowEl.offsetHeight)
        );

        windowEl.style.position = 'fixed';
        windowEl.style.left = `${newX}px`;
        windowEl.style.top = `${newY}px`;
        windowEl.style.bottom = 'auto';
        windowEl.style.right = 'auto';
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;

        windowEl.style.transition =
            'opacity 0.3s, transform 0.3s';
    });

    // ======================================
    // ЗАПУСК
    // ======================================

    restoreWords();
    renderNotes();

    return {
        refresh: restoreWords,
        destroy: () => wrapper.remove()
    };
}
