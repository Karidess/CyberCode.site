
import { createHeader } from './components/header.js';
import { createFooter } from './components/footer.js';

import { initHomePage } from './pages/home.js';
import { initLessonsPage } from './pages/lessons.js';
import { initTrainersPage } from './pages/trainers.js';
import { initContactPage } from './pages/contact.js';

const currentPage = document.body.dataset.page;

// Создаём шапку
const header = document.querySelector('#header');

if (header) {
    header.innerHTML = createHeader(currentPage);
}

// Создаём подвал
const footer = document.querySelector('#footer');

if (footer) {
    footer.innerHTML = createFooter();
}

// Запускаем нужную страницу
switch (currentPage) {

    case 'home':
        initHomePage();
        break;

    case 'lessons':
        initLessonsPage();
        break;

    case 'trainers':
        initTrainersPage();
        break;
    
    case 'contact':
        initContactPage();
        break;
}
