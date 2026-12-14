
import { createLessonCard } from '../components/lessonCard.js';
import { createTrainerCard } from '../components/trainerCard.js';
import { initLessonNotes } from '../components/note.js';
import { initInfoModal } from '../components/modal.js';

// Количество уроков на странице
const ITEMS_PER_PAGE = 5;


// ==========================================
// ЗАГРУЗКА УРОКОВ
// ==========================================

async function getLessons() {
    const response = await fetch('./data/lessons.json');

    if (!response.ok) {
        throw new Error('Не удалось загрузить уроки');
    }

    return await response.json();
}

async function getTrainers() {
    const response = await fetch('./data/trainers.json');

    if (!response.ok) {
        throw new Error('Не удалось загрузить тренажёры');
    }

    return await response.json();
}

// ==========================================
// СПИСОК УРОКОВ
// ==========================================

function renderLessons(lessons) {

    const listView = document.querySelector('#lessons-list-view');
    const lessonDetail = document.querySelector('#lesson-detail');

    const lessonsList = document.querySelector('#lessons-list');

    const searchInput = document.querySelector('#searchInput');
    const customSelect = document.querySelector('#sortSelect');

    const noResults = document.querySelector('#no-results');

    const paginationContainers = [
        document.querySelector('#pagination-top'),
        document.querySelector('#pagination-bottom')
    ].filter(Boolean);

    // Показываем список и скрываем отдельный урок
    listView.hidden = false;
    lessonDetail.hidden = true;

    let filteredLessons = [...lessons];

    let currentPage = 1;
    let sortType = 'order';


    // ======================================
    // ФИЛЬТРАЦИЯ И СОРТИРОВКА
    // ======================================

    function applyFilters() {

        const searchTerm = (searchInput?.value || '')
            .trim()
            .toLocaleLowerCase('ru');

        filteredLessons = lessons.filter(lesson => {

            const title = (lesson.title || '')
                .toLocaleLowerCase('ru');

            const desc = (lesson.desc || '')
                .toLocaleLowerCase('ru');

            return (
                title.includes(searchTerm) ||
                desc.includes(searchTerm)
            );
        });

        // Сортировка
        if (sortType === 'name') {

            filteredLessons.sort((a, b) =>
                (a.title || '').localeCompare(
                    b.title || '',
                    'ru'
                )
            );

        } else if (sortType === 'time') {

            filteredLessons.sort((a, b) =>
                Number(a.time || 0) - Number(b.time || 0)
            );

        } else {

            filteredLessons.sort((a, b) =>
                Number(a.id) - Number(b.id)
            );
        }

        currentPage = 1;

        renderPage();
    }


    // ======================================
    // ОТОБРАЖЕНИЕ СТРАНИЦЫ
    // ======================================

    function renderPage() {

        const totalPages = Math.ceil(
            filteredLessons.length / ITEMS_PER_PAGE
        );

        const startIndex =
            (currentPage - 1) * ITEMS_PER_PAGE;

        const pageLessons = filteredLessons.slice(
            startIndex,
            startIndex + ITEMS_PER_PAGE
        );

        // Создаём карточки
        lessonsList.innerHTML = pageLessons
            .map(lesson => createLessonCard(lesson))
            .join('');

        // Нет результатов
        if (noResults) {
            noResults.style.display =
                filteredLessons.length ? 'none' : 'block';
        }

        // Пагинация
        renderPagination(
            paginationContainers,
            totalPages,
            currentPage,
            page => {
                currentPage = page;
                renderPage();
            }
        );
    }


    // ======================================
    // ПОИСК
    // ======================================

    searchInput?.addEventListener('input', applyFilters);


    // ======================================
    // КАСТОМНЫЙ SELECT
    // ======================================

    if (customSelect) {

        const trigger = customSelect.querySelector('.select-trigger');
        const triggerText = trigger?.querySelector('span');

        const options = customSelect.querySelectorAll('.option');

        trigger?.addEventListener('click', event => {
            event.stopPropagation();

            customSelect.classList.toggle('open');
        });

        options.forEach(option => {

            option.addEventListener('click', () => {

                sortType = option.dataset.value || 'order';

                if (triggerText) {
                    triggerText.textContent =
                        option.textContent.trim();
                }

                customSelect.classList.remove('open');

                applyFilters();
            });
        });

        document.addEventListener('click', event => {

            if (!customSelect.contains(event.target)) {
                customSelect.classList.remove('open');
            }
        });
    }

    // Первоначальное отображение
    applyFilters();
}


// ==========================================
// ПАГИНАЦИЯ
// ==========================================

function renderPagination(
    containers,
    totalPages,
    currentPage,
    onPageChange
) {

    containers.forEach(container => {

        // Удаляем старые номера страниц
        container.querySelectorAll('.page-num')
            .forEach(button => button.remove());

        // Если страница одна — скрываем пагинацию
        if (totalPages <= 1) {
            container.style.display = 'none';
            return;
        }

        container.style.display = 'flex';

        const nextButton = container.querySelector('.next');
        const previousButton = container.querySelector('.prev');

        // Состояние предыдущей страницы
        if (previousButton) {
            previousButton.classList.toggle(
                'disabled',
                currentPage === 1
            );

            previousButton.onclick = () => {
                if (currentPage > 1) {
                    onPageChange(currentPage - 1);
                }
            };
        }

        // Состояние следующей страницы
        if (nextButton) {
            nextButton.classList.toggle(
                'disabled',
                currentPage === totalPages
            );

            nextButton.onclick = () => {
                if (currentPage < totalPages) {
                    onPageChange(currentPage + 1);
                }
            };
        }

        // Номера страниц
        for (let page = 1; page <= totalPages; page++) {

            const button = document.createElement('span');

            button.className = 'page-btn page-num';
            button.textContent = String(page);

            if (page === currentPage) {
                button.classList.add('active');
            }

            button.addEventListener('click', () => {
                onPageChange(page);
            });

            container.insertBefore(
                button,
                nextButton || null
            );
        }
    });
}


// ==========================================
// ОТДЕЛЬНЫЙ УРОК
// ==========================================

function renderLesson(lesson, trainers) {

    const listView = document.querySelector('#lessons-list-view');
    const lessonDetail = document.querySelector('#lesson-detail');

    // ВАЖНО: скрываем всю секцию списка,
    // включая заголовок, поиск и пагинацию
    listView.hidden = true;

    lessonDetail.hidden = false;

    const relatedTrainers = (lesson.related_trainers || [])
        .map(id => trainers.find(trainer => Number(trainer.id) === Number(id)))
        .filter(Boolean);

    const trainersHTML = relatedTrainers.length
        ? relatedTrainers.map(createTrainerCard).join('')
        : '<p>Для этого урока пока нет тренажёров.</p>';


    // Сохраняем существующую разметку нового проекта
    lessonDetail.innerHTML = `
        <div class="single-lesson">

            <div class="lesson-top-bar">

                <h1 class="lesson-title-big highlight-purple">
                    ${lesson.title}
                </h1>

                <a href="./lessons.html" class="btn-back">
                    &lt;&lt; К урокам
                </a>

            </div>

            <div class="lesson-main-content">

                ${lesson.desc ? `<p>${lesson.desc}</p>` : ''}

            </div>

            <div class="lesson-main-content lesson-content">
                ${lesson.content || ''}
            </div>

            <div class="lesson-practice">

                <h2 class="practice-title">
                    ЗАКРЕПИТЕ ЗНАНИЯ НА ПРАКТИКЕ!
                </h2>

                <div class="trainers-grid">
                    ${trainersHTML}
                </div>

            </div>

        </div>
    `;
    
    // Интерактивный чек-лист
    lessonDetail
        .querySelectorAll('.interactive-checklist li')
        .forEach(item => {

            item.addEventListener('click', () => {
                item.classList.toggle('checked');
            });
        });

    // Запускаем конспект после создания содержимого урока
    initLessonNotes(lesson.id, lessonDetail);
}


// ==========================================
// ИНИЦИАЛИЗАЦИЯ
// ==========================================

export async function initLessonsPage() {

    // Подключаем модальное окно
    initInfoModal();

    try {

        const lessons = await getLessons();

        const params = new URLSearchParams(
            window.location.search
        );

        const lessonId = params.get('id');

        const trainers = await getTrainers();

        // Если ID нет — показываем список
        if (!lessonId) {
            renderLessons(lessons);
            return;
        }

        // Ищем нужный урок
        const selectedLesson = lessons.find(
            lesson => String(lesson.id) === lessonId
        );

        // Если урок не найден
        if (!selectedLesson) {

            document.querySelector(
                '#lessons-list-view'
            ).hidden = true;

            const detail = document.querySelector('#lesson-detail');

            detail.hidden = false;
            detail.textContent = 'Урок не найден.';

            return;
        }

        // Показываем выбранный урок
        renderLesson(selectedLesson, trainers);

    } catch (error) {

        console.error('Ошибка загрузки уроков:', error);

        const detail = document.querySelector('#lesson-detail');

        detail.hidden = false;

        detail.textContent =
            'Не удалось загрузить уроки. Попробуйте обновить страницу.';
    }
}
