import { createLessonCard } from '../components/lessonCard.js';
import { createTrainerCard } from '../components/trainerCard.js';


export async function initHomePage() {

    // Загружаем данные из JSON
    const lessonsResponse = await fetch('./data/lessons.json');
    const trainersResponse = await fetch('./data/trainers.json');

    const lessons = await lessonsResponse.json();
    const trainers = await trainersResponse.json();


    // Находим места, куда будем добавлять карточки
    const lessonsList = document.querySelector('#lessons-list');
    const trainersList = document.querySelector('#trainers-list');


    // Создаём карточки уроков
    if (lessonsList) {
        lessonsList.innerHTML = lessons
            .slice(0, 4)
            .map(lesson => createLessonCard(lesson))
            .join('');
    }


    // Создаём карточки тренажёров
    if (trainersList) {
        trainersList.innerHTML = trainers
            .slice(0, 6)
            .map(trainer => createTrainerCard(trainer))
            .join('');
    }
}