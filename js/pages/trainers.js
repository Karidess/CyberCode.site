// Подключаем создание карточек тренажёров и уроков
import { createTrainerCard } from '../components/trainerCard.js';
import { createLessonCard } from '../components/lessonCard.js';
import { initLessonNotes } from '../components/note.js';

import { Quiz } from '../quiz/quiz.js';

// Пути к JSON-файлам
const TRAINERS_URL = './data/trainers.json';
const QUESTIONS_URL = './data/questions.json';
const LESSONS_URL = './data/lessons.json';

// Количество карточек на одной странице
const ITEMS_PER_PAGE = 6;


// Запуск страницы тренажёров
export async function initTrainersPage() {
    const listView = document.querySelector('#trainers-list-view');
    const detailView = document.querySelector('#trainer-detail');
    const list = document.querySelector('#trainers-list');

    // Проверяем, есть ли нужные элементы на странице
    if (!listView || !detailView || !list) return;

    try {
        // Загружаем все необходимые JSON-файлы
        const [trainers, questions, lessons] = await Promise.all([
            loadJson(TRAINERS_URL),
            loadJson(QUESTIONS_URL),
            loadJson(LESSONS_URL)
        ]);

        const params = new URLSearchParams(window.location.search);
        const trainerId = params.get('id');

        // Если ID есть — открываем конкретный тренажёр
        if (trainerId) {
            const trainer = trainers.find(
                item => String(item.id) === trainerId
            );

            if (!trainer) {
                showDetailMessage('Тренажёр не найден.');
                return;
            }

            renderTrainer(trainer, questions, lessons);
            return;
        }

        renderTrainerList(trainers);

    } catch (error) {
        console.error('Ошибка загрузки страницы тренажёров:', error);

        listView.hidden = false;
        detailView.hidden = true;

        list.textContent =
            'Не удалось загрузить тренажёры.';
    }
}


async function loadJson(path) {
    const response = await fetch(path);

    if (!response.ok) {
        throw new Error(
            `Не удалось загрузить ${path}: ${response.status}`
        );
    }

    return response.json();
}


// Отображение списка тренажёров
function renderTrainerList(trainers) {
    const listView = document.querySelector('#trainers-list-view');
    const detailView = document.querySelector('#trainer-detail');
    const list = document.querySelector('#trainers-list');

    const searchInput = document.querySelector('#searchInput');
    const sortSelect = document.querySelector('#sortSelectTrainers');
    const noResults = document.querySelector('#no-results');

    // Контейнеры пагинации сверху и снизу
    const paginationContainers = [
        document.querySelector('#pagination-top'),
        document.querySelector('#pagination-bottom')
    ].filter(Boolean);

    // Показываем список и скрываем страницу отдельного тренажёра
    listView.hidden = false;
    detailView.hidden = true;

    let filtered = [...trainers];
    let currentPage = 1;
    let sortType = 'popular';


    // Поиск и сортировка тренажёров
    function applyFilters() {
        const term = (searchInput?.value || '')
            .trim()
            .toLocaleLowerCase('ru');

        // Фильтруем по названию и описанию
        filtered = trainers.filter(trainer => {
            const text = `${trainer.title || ''} ${trainer.desc || ''}`
                .toLocaleLowerCase('ru');

            return text.includes(term);
        });

        // Сортировка
        if (sortType === 'name') {
            filtered.sort((a, b) =>
                (a.title || '').localeCompare(b.title || '', 'ru')
            );

        } else if (sortType === 'time') {
            filtered.sort((a, b) =>
                Number(a.time || 0) - Number(b.time || 0)
            );

        } else {
            filtered.sort((a, b) =>
                Number(a.id) - Number(b.id)
            );
        }

        currentPage = 1;
        renderPage();
    }


    // Отображение одной страницы карточек
    function renderPage() {
        const totalPages = Math.ceil(
            filtered.length / ITEMS_PER_PAGE
        );

        const start = (currentPage - 1) * ITEMS_PER_PAGE;

        const pageItems = filtered.slice(
            start,
            start + ITEMS_PER_PAGE
        );

        // Создаём карточки тренажёров
        list.innerHTML = pageItems
            .map(createTrainerCard)
            .join('');

        // Если ничего не найдено — показываем сообщение
        if (noResults) {
            noResults.style.display =
                filtered.length ? 'none' : 'block';
        }

        // Создаём кнопки переключения страниц
        renderPagination(
            paginationContainers,
            totalPages,
            currentPage,
            (page) => {
                currentPage = page;
                renderPage();
            }
        );
    }


    // Обработчик поиска
    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }


    // Обработчик сортировки
    if (sortSelect) {
        const trigger = sortSelect.querySelector('.select-trigger');
        const triggerText = trigger?.querySelector('span');
        const options = sortSelect.querySelectorAll('.option');

        // Открываем и закрываем меню сортировки
        trigger?.addEventListener('click', (event) => {
            event.stopPropagation();
            sortSelect.classList.toggle('open');
        });

        // Выбираем вариант сортировки
        options.forEach(option => {
            option.addEventListener('click', () => {
                sortType = option.dataset.value || 'popular';

                if (triggerText) {
                    triggerText.textContent = option.textContent.trim();
                }

                sortSelect.classList.remove('open');
                applyFilters();
            });
        });

        // Закрываем меню при клике вне него
        document.addEventListener('click', (event) => {
            if (!sortSelect.contains(event.target)) {
                sortSelect.classList.remove('open');
            }
        });
    }

    // Первоначальное отображение списка
    applyFilters();
}


// Создание пагинации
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

        // Если страница всего одна — пагинация не нужна
        if (totalPages <= 1) {
            container.style.display = 'none';
            return;
        }

        container.style.display = 'flex';

        const nextButton = container.querySelector('.next');
        const previousButton = container.querySelector('.prev');

        // Делаем кнопки неактивными на первой и последней страницах
        if (previousButton) {
            previousButton.classList.toggle(
                'disabled',
                currentPage === 1
            );
        }

        if (nextButton) {
            nextButton.classList.toggle(
                'disabled',
                currentPage === totalPages
            );
        }

        // Создаём номера страниц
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

        // Кнопка предыдущей страницы
        if (previousButton) {
            previousButton.onclick = () => {
                if (currentPage > 1) {
                    onPageChange(currentPage - 1);
                }
            };
        }

        // Кнопка следующей страницы
        if (nextButton) {
            nextButton.onclick = () => {
                if (currentPage < totalPages) {
                    onPageChange(currentPage + 1);
                }
            };
        }
    });
}


// Отображение отдельного тренажёра
function renderTrainer(trainer, questionsData, lessons) {
    const listView = document.querySelector('#trainers-list-view');
    const detailView = document.querySelector('#trainer-detail');

    const title = document.querySelector('#trainer-title');
    const description = document.querySelector('#trainer-description');

    const relatedLessonBox = document.querySelector('#related-lesson');
    const questionsContainer = document.querySelector('#questions-container');

    // Скрываем список и открываем тренажёр
    listView.hidden = true;
    detailView.hidden = false;

    // Заполняем название и описание
    if (title) {
        title.textContent = trainer.title || 'Тренажёр';
    }

    if (description) {
        description.textContent = trainer.desc || '';
    }


    // Находим урок, связанный с тренажёром
    const relatedLesson = lessons.find(
        lesson => String(lesson.id) === String(trainer.related_lesson)
    );

    if (relatedLessonBox) {
        relatedLessonBox.innerHTML = '';

        if (relatedLesson) {
            const hint = document.createElement('p');

            hint.className = 'lesson-desc-in-trainer';

            hint.textContent =
                'Перед прохождением советуем ознакомиться с информацией по теме. Посмотреть урок можно по ссылке:';

            relatedLessonBox.append(hint);

            relatedLessonBox.insertAdjacentHTML(
                'beforeend',
                createLessonCard(relatedLesson)
            );
        }
    }


    // Получаем ID вопросов, указанные в trainers.json
    const questionIds = Array.isArray(trainer.questions)
        ? trainer.questions
        : [];

    // Проверяем, все ли вопросы существуют в questions.json
    const questionsMap = new Map(
        questionsData.map(question => [
            String(question.id),
            question
        ])
    );

    // Проверяем, все ли вопросы существуют
    const missingIds = questionIds.filter(
        id => !questionsMap.has(String(id))
    );

    // Получаем существующие вопросы
    const quizQuestions = questionIds
        .map(id => questionsMap.get(String(id)))
        .filter(Boolean);

    // Если каких-то вопросов нет — показываем предупреждение
    if (missingIds.length) {
        questionsContainer.innerHTML = '';

        const warning = document.createElement('p');

        warning.className = 'questions-load-error';

        warning.textContent =
            `Для этого тренажёра пока отсутствуют вопросы с ID: ${missingIds.join(', ')}. Проверьте data/questions.json.`;

        questionsContainer.append(warning);
    }


    // Если вопросов вообще нет — завершаем работу
    if (!quizQuestions.length) {
        if (!missingIds.length) {
            questionsContainer.textContent =
                'Вопросы для этого тренажёра ещё не добавлены.';
        }
        
        if (relatedLesson) {
            initLessonNotes(
                relatedLesson.id,
                detailView
            );
        }

        const actions = document.querySelector('#trainer-actions');

        if (actions) {
            actions.style.display = 'none';
        }

        return;
    }


    // Показываем кнопку отправки ответов
    const actions = document.querySelector('#trainer-actions');

    if (actions) {
        actions.style.display = '';
    }

    // Запускаем отображение вопросов
    const quiz = new Quiz(quizQuestions);
    quiz.start();
    // Подключаем общий конспект связанного урока
    if (relatedLesson) {
        initLessonNotes(
            relatedLesson.id,
            detailView
        );
    }
}


// Сообщение, если тренажёр не найден
function showDetailMessage(message) {
    document.querySelector('#trainers-list-view').hidden = true;

    const detail = document.querySelector('#trainer-detail');

    detail.hidden = false;
    detail.textContent = message;
}