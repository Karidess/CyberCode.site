import { QuestionFactory } from './questionFactory.js';


export class Quiz {

    constructor(questionsData) {
        // Создаём объекты нужных классов
        this.questions = QuestionFactory.createMany(questionsData);

        // Находим элементы страницы
        this.container = document.querySelector(
            '#questions-container'
        );

        this.submitButton = document.querySelector(
            '#submit-btn'
        );
    }


    // Запуск тренажёра
    start() {
        if (!this.container) return;

        this.container.innerHTML = '';

        if (this.questions.length === 0) {
            this.container.textContent =
                'В этом тренажёре пока нет вопросов.';
            return;
        }

        // Рисуем все вопросы
        this.questions.forEach((question, index) => {

            this.container.insertAdjacentHTML(
                'beforeend',
                question.render(index)
            );

            const block = this.container.querySelector(
                `[data-question-index="${index}"]`
            );

            // Подключаем обработчики конкретного типа вопроса
            question.init(block, index);
        });

        // Сбрасываем старый результат
        this.resetResult();

        // Назначаем проверку ответов
        if (this.submitButton) {
            this.submitButton.onclick = () => {
                this.checkAnswers();
            };
        }
    }


    // Проверка всех ответов
   checkAnswers() {
    // Сначала проверяем, заполнены ли все вопросы
    const unanswered = [];

    this.questions.forEach((question, index) => {
        const block = this.container.querySelector(
            `[data-question-index="${index}"]`
        );

        if (!block) return;

        const answered = question.isAnswered(block, index);

        block.classList.toggle('incorrect', !answered);
        block.classList.toggle('correct', false);

        if (!answered) {
            unanswered.push(index);
        }
    });

    // Если есть незаполненные вопросы — результат не показываем
    if (unanswered.length > 0) {
        const firstUnanswered = this.container.querySelector(
            `[data-question-index="${unanswered[0]}"]`
        );

        firstUnanswered.scrollIntoView({
            behavior: 'auto',
            block: 'center'
        });

        return;
    }

    // Только теперь проверяем правильность
    let correctCount = 0;
    const errors = [];

    this.questions.forEach((question, index) => {
        const block = this.container.querySelector(
            `[data-question-index="${index}"]`
        );

        const result = question.check(block, index);

        block.classList.toggle('correct', result.isCorrect);
        block.classList.toggle('incorrect', !result.isCorrect);

        if (result.isCorrect) {
            correctCount++;
        } else if (typeof result.correctChoices === 'number') {
            const score = result.totalChoices > 0
                ? result.correctChoices / result.totalChoices
                : 0;

            correctCount += score;

            errors.push({
                title: question.question,
                answer: result.correctAnswer || 'Правильный ответ не найден.'
            });
        } else {
            errors.push({
                title: question.question,
                answer: result.correctAnswer || 'Правильный ответ не найден.'
            });
        }
    });

    this.showResult(
        correctCount,
        this.questions.length,
        errors
    );
}

// Отображение результата
showResult(correct, total, errors) {
    const resultScreen = document.querySelector('#result-screen');
    const resultContent = document.querySelector('#result-content');
    const resultScore = document.querySelector('#result-score');
    const resultText = document.querySelector('#result-text');
    const resultErrors = document.querySelector('#result-errors');
    const loader = document.querySelector('#loader');
    const actions = document.querySelector('#trainer-actions');

    const isSuccess = total > 0 && correct === total && errors.length === 0;
    const score = Number(correct.toFixed(2));

    // Скрываем вопросы и кнопку отправки
    this.container.style.display = 'none';
    actions.style.display = 'none';

    // Показываем загрузку
    resultScreen.style.display = 'flex';
    resultContent.style.display = 'none';
    loader.style.display = 'block';

    // Отображаем результат через секунду
    this.resultTimer = setTimeout(() => {
        loader.style.display = 'none';
        resultContent.style.display = 'block';

        resultContent.classList.toggle('success', isSuccess);
        resultContent.classList.toggle('fail', !isSuccess);

        resultScore.textContent = `${score} / ${total}`;

        resultErrors.replaceChildren();

        resultText.textContent = isSuccess
            ? `Вы ответили правильно на все ${total} вопросов!`
            : `Ваш результат: ${score} из ${total} баллов.`;

        resultErrors.replaceChildren();
        resultErrors.style.display = errors.length ? 'grid' : 'none';

        errors.forEach(error => {
            const item = document.createElement('div');
            item.className = 'result-error';

            const title = document.createElement('h4');
            title.className = 'result-error-title';
            title.textContent = error.title;

            const answer = document.createElement('p');
            answer.className = 'result-error-answer';
            answer.textContent = `Правильный ответ: ${error.answer}`;

            item.append(title, answer);
            resultErrors.append(item);
        });

        if (isSuccess) {
            this.createConfetti(resultContent);
        }

        const header = document.querySelector('.site-header');

        const offset =
            (header?.getBoundingClientRect().bottom || 0) + 12;

        window.scrollTo({
            top: scrollY
                + resultContent.getBoundingClientRect().top
                - offset,

            behavior: 'auto'
        });
    }, 1000);
}

    // Сброс результата перед новым прохождением
// Сброс результата
resetResult() {
    clearTimeout(this.resultTimer);

    const resultContent = document.querySelector('#result-content');
    const resultErrors = document.querySelector('#result-errors');

    this.container.style.display = '';

    document.querySelector('#result-screen').style.display = 'none';
    document.querySelector('#trainer-actions').style.display = '';
    document.querySelector('#loader').style.display = 'none';

    resultContent.style.display = 'none';
    resultContent.classList.remove('success', 'fail');

    resultErrors.style.display = 'none';
    resultErrors.replaceChildren();

    resultContent.querySelectorAll('.confetti-piece')
        .forEach(piece => piece.remove());
}

    // Анимация конфетти
createConfetti(container) {
    container.querySelectorAll('.confetti-piece')
        .forEach(piece => piece.remove());

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const colors = ['#a855f7', '#d39d39', '#ffffff', '#ff5f56'];

    for (let i = 0; i < 50; i++) {
        const piece = document.createElement('div');
        const size = Math.random() * 8 + 4;

        piece.className = 'confetti-piece';

        Object.assign(piece.style, {
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            left: '50%',
            top: '40%',
            width: `${size}px`,
            height: `${size}px`,
            borderRadius: Math.random() > 0.5 ? '50%' : '0'
        });

        container.appendChild(piece);

        const x = (Math.random() - 0.5) * 800;
        const y = (Math.random() - 0.5) * 600;

        const animation = piece.animate([
            {
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            {
                transform: `translate(${x}px, ${y}px) scale(0) rotate(${Math.random() * 720}deg)`,
                opacity: 0
            }
        ], {
            duration: Math.random() * 1500 + 1000,
            easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            fill: 'forwards'
        });

        animation.onfinish = () => piece.remove();
    }
}

clearConfetti(container) {
    container.querySelectorAll('.confetti-piece').forEach(piece => {
        piece.remove();
    });
}
}
