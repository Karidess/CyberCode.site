function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[char]);
}


// ==========================================
// БАЗОВЫЙ КЛАСС ВОПРОСА
// ==========================================

export class Question {

    constructor(data) {
        this.id = data.id;
        this.type = data.type;
        this.question = data.question;
        this.image = data.image || "";
        this.options = data.options;
    }

    // Общая HTML-оболочка
    render(index) {
        const image = this.image == ""
            ? '':`
                <img
                    src="${escapeHTML(this.image)}"
                    class="question-image"
                    alt="Изображение к вопросу"
                >
            `;

        return `
            <div
                class="question-block"
                data-question-id="${this.id}"
                data-question-index="${index}"
            >


                <h3 class="question-text">
                    ${index + 1}. ${escapeHTML(this.question)}
                </h3>

                ${this.renderContent(index)}
            </div>
        `;
    }

    // Переопределяется дочерними классами
    renderContent() {
        return '';
    }

    // Вызывается после добавления HTML в DOM
    init() {}

    // Проверка ответа
    check() {
        return {
            isCorrect: false,
            correctAnswer: ''
        };
    }

    // Получение правильного ответа
    getCorrectAnswer() {
        return '';
    }
}


// ==========================================
// 1. ОДИНОЧНЫЙ ВЫБОР
// ==========================================

export class SingleChoiceQuestion extends Question {

    renderContent() {
        if (!Array.isArray(this.options)) return '';

        return `
            <div class="options-grid">
                ${this.options.map((option, index) => `
                    <button
                        type="button"
                        class="option-btn"
                        data-option-index="${index}"
                    >
                        ${escapeHTML(option.text)}
                    </button>
                `).join('')}
            </div>
        `;
    }

    init(block) {
        const buttons = block.querySelectorAll('.option-btn');

        buttons.forEach(button => {
            button.addEventListener('click', () => {

                // Снимаем выделение со всех вариантов
                buttons.forEach(item => {
                    item.classList.remove('selected');
                });

                // Выделяем выбранный
                button.classList.add('selected');
            });
        });
    }

    check(block) {
        const selected = block.querySelector(
            '.option-btn.selected'
        );

        const correctIndex = this.options.findIndex(
            option => option.correct === true
        );

        return {
            isCorrect:
                selected !== null &&
                correctIndex !== -1 &&
                Number(selected.dataset.optionIndex) === correctIndex,

            correctAnswer: this.getCorrectAnswer()
        };
    }
        isAnswered(block) {
            return block.querySelector('.option-btn.selected') !== null;
        }

    getCorrectAnswer() {
        const correct = this.options.find(
            option => option.correct === true
        );

        return correct?.text || '';
    }
}


// ==========================================
// 2. МНОЖЕСТВЕННЫЙ ВЫБОР
// ==========================================


export class MultiChoiceQuestion extends Question {

    renderContent() {
        if (!Array.isArray(this.options)) return '';

        return `
            <div class="options-list">
                ${this.options.map((option, index) => `
                    <button
                        type="button"
                        class="option-btn"
                        data-option-index="${index}"
                    >
                        ${escapeHTML(option.text)}
                    </button>
                `).join('')}
            </div>
        `;
    }

    init(block) {
        const buttons = block.querySelectorAll('.option-btn');

        buttons.forEach(button => {
            button.addEventListener('click', () => {
                button.classList.toggle('selected');
            });
        });
    }

    check(block) {
        const selected = Array.from(
            block.querySelectorAll('.option-btn.selected')
        ).map(button => Number(button.dataset.optionIndex));

        const expected = this.options
            .map((option, index) =>
                option.correct ? index : null
            )
            .filter(index => index !== null);

        const isCorrect =
            selected.length === expected.length &&
            expected.every(index => selected.includes(index));

        return {
            isCorrect,
            correctAnswer: this.getCorrectAnswer()
        };
    }

    isAnswered(block) {
        return block.querySelector('.option-btn.selected') !== null;
    }

    getCorrectAnswer() {
        return this.options
            .filter(option => option.correct)
            .map(option => option.text)
            .join('; ');
    }
}


// ==========================================
// 3. СОПОСТАВЛЕНИЕ (DRAG & DROP)
// ==========================================

export class MatchQuestion extends Question {

    renderContent() {
        const data = this.options;

        if (
            !data ||
            !Array.isArray(data.replicas) ||
            !Array.isArray(data.targets)
        ) {
            return '<p>Ошибка данных вопроса.</p>';
        }

        return `
            <div class="match-container">

                <div class="match-replicas">
                    <h4>Реплики</h4>

                    <div class="replicas-list">
                        ${data.replicas.map((replica, index) => `
                            <div
                                class="replica-item"
                                draggable="true"
                                data-replica-index="${index}"
                            >
                                ${escapeHTML(replica)}
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="match-targets">
                    <h4>Категории</h4>

                    <div class="targets-list">
                        ${data.targets.map((target, index) => `
                            <div class="target-item">

                                <span class="target-text">
                                    ${escapeHTML(target)}
                                </span>

                                <div
                                    class="drop-zone"
                                    data-target-index="${index}"
                                ></div>

                            </div>
                        `).join('')}
                    </div>
                </div>

            </div>
        `;
    }

    init(block) {
        const replicasList = block.querySelector('.replicas-list');
        const replicas = block.querySelectorAll('.replica-item');
        const dropZones = block.querySelectorAll('.drop-zone');

        let draggedReplica = null;

        const board = block.querySelector('.match-container');

for (const card of replicas) {
    const grip = document.createElement('span');
    grip.className = 'match-grip';
    card.prepend(grip);

    grip.onpointerdown = e => {
        if (!e.isPrimary || e.pointerType === 'mouse') return;

        e.preventDefault();
        grip.setPointerCapture(e.pointerId);

        card.draggable = false;
        card.classList.add('is-moving');

        const copy = document.createElement('div');
        copy.className = 'match-preview';
        copy.textContent = card.textContent.trim();
        document.body.append(copy);

        const header = document.querySelector('.site-header');
        const nav = document.querySelector('.mobile-nav');

        let x = e.clientX;
        let y = e.clientY;
        let zone;
        let frame;

        // Определяем категорию под пальцем
        function target() {
            const hit = document.elementFromPoint(x, y);

            if (!board.contains(hit)) return null;

            return hit.closest('.match-replicas')
                ? replicasList
                : hit.closest('.target-item')
                    ?.querySelector('.drop-zone');
        }

        let last = performance.now();

        function draw(now) {
            const step = Math.min(20, (now - last) * .46);
            last = now;

            const top =
                header?.getBoundingClientRect().bottom || 0;

            const bottom =
                nav?.getBoundingClientRect().top || innerHeight;

            const rect = board.getBoundingClientRect();

            // Автопрокрутка у краёв экрана
            if (y < top + 44 && rect.top < top + 44) {
                window.scrollBy({
                    top: -step,
                    behavior: 'instant'
                });
            } else if (
                y > bottom - 44 &&
                rect.bottom > bottom - 64
            ) {
                window.scrollBy({
                    top: step,
                    behavior: 'instant'
                });
            }

            // Положение копии карточки
            const w = copy.offsetWidth;

            copy.style.left = Math.max(
                8,
                Math.min(x - w / 2, innerWidth - w - 8)
            ) + 'px';

            const h = copy.offsetHeight + 14;

            copy.style.top = (
                y + h < bottom
                    ? y + 14
                    : Math.max(4, y - h)
            ) + 'px';

            // Подсветка категории
            const next = target();

            if (zone !== next) {
                zone?.classList.remove('drag-over');
                zone = next;
                zone?.classList.add('drag-over');
            }

            frame = requestAnimationFrame(draw);
        }

        grip.onpointermove = ev => {
            if (ev.pointerId !== e.pointerId) return;

            x = ev.clientX;
            y = ev.clientY;
        };

        // Завершение или отмена перетаскивания
        grip.onpointerup =
        grip.onpointercancel =
        grip.onlostpointercapture = ev => {
            if (ev.pointerId !== e.pointerId) return;

            cancelAnimationFrame(frame);

            grip.onpointermove = grip.onpointerup = null;

            grip.onpointercancel =
            grip.onlostpointercapture = null;

            copy.remove();

            card.draggable = true;
            card.classList.remove('is-moving');
            zone?.classList.remove('drag-over');

            if (ev.type !== 'pointerup') return;

            x = ev.clientX;
            y = ev.clientY;

            const dest = target();

            if (!dest || dest === card.parentElement) return;

            // Возвращаем предыдущий ответ в список
            if (
                dest !== replicasList &&
                dest.firstElementChild
            ) {
                replicasList.append(dest.firstElementChild);
            }

            dest.append(card);
        };

        draw(last);
    };
}

        // Начало перетаскивания
        replicas.forEach(replica => {
            replica.addEventListener('dragstart', event => {
                draggedReplica = replica;

                event.dataTransfer.setData(
                    'text/plain',
                    replica.dataset.replicaIndex
                );

                event.dataTransfer.effectAllowed = 'move';
            });

            replica.addEventListener('dragend', () => {
                draggedReplica = null;
            });
        });

        // Разрешаем перетаскивание в категории
        dropZones.forEach(zone => {
            zone.addEventListener('dragover', event => {
                event.preventDefault();
                event.dataTransfer.dropEffect = 'move';
            });

            zone.addEventListener('drop', event => {
                event.preventDefault();

                if (!draggedReplica) return;

                // Если в категории уже есть реплика,
                // возвращаем её в исходный список
                const oldReplica = zone.querySelector('.replica-item');

                if (oldReplica) {
                    replicasList.appendChild(oldReplica);
                }

                zone.appendChild(draggedReplica);

                draggedReplica = null;
            });
        });

        // Можно вернуть реплику обратно
        replicasList.addEventListener('dragover', event => {
            event.preventDefault();
        });

        replicasList.addEventListener('drop', event => {
            event.preventDefault();

            if (!draggedReplica) return;

            replicasList.appendChild(draggedReplica);
            draggedReplica = null;
        });
    }

    check(block) {
        const mapping = this.options.correct_mapping || {};

        let isCorrect = true;

        Object.entries(mapping).forEach(
            ([replicaIndex, targetIndex]) => {

                const zone = block.querySelector(
                    `[data-target-index="${targetIndex}"]`
                );

                const replica = zone?.querySelector(
                    `[data-replica-index="${replicaIndex}"]`
                );

                if (!replica) {
                    isCorrect = false;
                }
            }
        );

        // Проверяем, что лишние реплики остались в исходном списке
        this.options.replicas.forEach((_, index) => {
            if (mapping[index] === undefined) {
                const replica = block.querySelector(
                    `.replicas-list [data-replica-index="${index}"]`
                );

                if (!replica) {
                    isCorrect = false;
                }
            }
        });

        return {
            isCorrect,
            correctAnswer: this.getCorrectAnswer()
        };
    }
    
    isAnswered(block) {
        const dropZones = block.querySelectorAll('.drop-zone');

        // Достаточно заполнить все пять зон
        return Array.from(dropZones).every(zone => {
            return zone.querySelector('.replica-item') !== null;
        });
    }

    getCorrectAnswer() {
        const mapping = this.options.correct_mapping || {};

        return Object.entries(mapping)
            .map(([replicaIndex, targetIndex]) => {
                return (
                    `${this.options.replicas[replicaIndex]} — ` +
                    `${this.options.targets[targetIndex]}`
                );
            })
            .join('; ');
    }
}


// ==========================================
// 4. КОНСТРУКТОР СООБЩЕНИЯ
// ==========================================

export class BuilderQuestion extends Question {

    renderContent() {
        const categories = this.options?.categories;

        if (!categories) {
            return '<p>Ошибка данных конструктора.</p>';
        }

        return `
            <div class="builder-container">

                ${Object.entries(categories).map(
                    ([categoryId, category]) => `
                        <div
                            class="builder-category"
                            data-category="${escapeHTML(categoryId)}"
                        >
                            <h4 class="builder-title">
                                ${escapeHTML(category.title)}
                            </h4>

                            <div class="builder-options">

                                ${category.items.map((item, index) => `
                                    <button
                                        type="button"
                                        class="builder-btn"
                                        data-option-index="${index}"
                                    >
                                        ${escapeHTML(item)}
                                    </button>
                                `).join('')}

                            </div>
                        </div>
                    `
                ).join('')}

            </div>
        `;
    }

    init(block) {
        const categories = block.querySelectorAll(
            '.builder-category'
        );

        categories.forEach(category => {
            const buttons = category.querySelectorAll(
                '.builder-btn'
            );

            buttons.forEach(button => {
                button.addEventListener('click', () => {

                    // В каждой категории только один выбор
                    buttons.forEach(item => {
                        item.classList.remove('selected');
                    });

                    button.classList.add('selected');
                });
            });
        });
    }

    check(block) {
        const categories = this.options.categories;

        const results = Object.entries(categories).map(
            ([categoryId, category]) => {

                const categoryBlock = block.querySelector(
                    `[data-category="${categoryId}"]`
                );

                const selected = categoryBlock?.querySelector(
                    '.builder-btn.selected'
                );

                return {
                    isCorrect:
                        selected !== null &&
                        selected !== undefined &&
                        Number(selected.dataset.optionIndex) ===
                            category.correct,

                    correctAnswer:
                        category.items[category.correct]
                };
            }
        );

        return {
            isCorrect: results.every(item => item.isCorrect),

            correctAnswer: results
                .map(item => item.correctAnswer)
                .join('; ')
        };
    }

    isAnswered(block) {
        return Array.from(
            block.querySelectorAll('.builder-category')
        ).every(category => {
            return category.querySelector('.builder-btn.selected') !== null;
        });
    }
    getCorrectAnswer() {
        return Object.values(this.options.categories)
            .map(category => category.items[category.correct])
            .join('; ');
    }

}


export class ScenarioQuestion extends Question {

    constructor(data) {
        super(data);

        // Данные сценария лежат непосредственно в JSON вопроса
        this.options = {
            start: data.start,
            steps: data.steps,
            endings: data.endings
        };

        this.currentStep = null;
        this.answers = [];
        this.finished = false;
        this.currentEnding = null;
    }

    // Первоначальная HTML-разметка
    renderContent() {
        return `
            <div class="scenario-container">

                <div class="scenario-message"></div>

                <div class="scenario-options"></div>

                <div class="scenario-ending" hidden></div>

            </div>
        `;
    }

    // Запуск сценария
    init(block) {
        this.block = block;

        this.currentStep = this.options.start;
        this.answers = [];
        this.finished = false;
        this.currentEnding = null;

        this.renderStep();
    }

    // Отображение текущего шага
    renderStep() {
        const step = this.options.steps[this.currentStep];

        if (!step) {
            console.error(
                'Шаг сценария не найден:',
                this.currentStep
            );
            return;
        }

        const message = this.block.querySelector(
            '.scenario-message'
        );

        const optionsContainer = this.block.querySelector(
            '.scenario-options'
        );

        message.textContent = step.message;

        optionsContainer.innerHTML = step.options.map(
            (option, index) => `
                <button
                    type="button"
                    class="scenario-option"
                    data-option-index="${index}"
                >
                    ${escapeHTML(option.text)}
                </button>
            `
        ).join('');

        optionsContainer.querySelectorAll(
            '.scenario-option'
        ).forEach(button => {

            button.addEventListener('click', () => {
                const index = Number(
                    button.dataset.optionIndex
                );

                this.selectOption(index);
            });

        });
    }

    // Обработка выбора
    selectOption(index) {
        if (this.finished) return;

        const step = this.options.steps[this.currentStep];
        const option = step?.options[index];

        if (!option) return;

        // Сохраняем ответ
        this.answers.push({
            step: this.currentStep,
            text: option.text,
            correct: option.correct === true
        });

        // Переходим к следующему шагу
        if (option.next) {

            // Если следующий пункт — финал
            if (this.options.endings[option.next]) {
                this.finish(option.next);
                return;
            }

            this.currentStep = option.next;
            this.renderStep();
            return;
        }

        console.error(
            'У варианта ответа не указан следующий шаг.'
        );
    }

    // Завершение сценария
    finish(endingId) {
        const ending = this.options.endings[endingId];

        if (!ending) {
            console.error(
                'Финал сценария не найден:',
                endingId
            );
            return;
        }

        this.finished = true;
        this.currentEnding = ending;

        const message = this.block.querySelector(
            '.scenario-message'
        );

        const options = this.block.querySelector(
            '.scenario-options'
        );

        const endingContainer = this.block.querySelector(
            '.scenario-ending'
        );

        message.textContent = '';
        message.hidden = true;

        options.innerHTML = '';

        endingContainer.hidden = false;

        endingContainer.innerHTML = `
            <h4>${escapeHTML(ending.title)}</h4>
            <p>${escapeHTML(ending.message)}</p>
        `;
    }

    // Проверка заполненности
    isAnswered() {
        return this.finished;
    }

    // Проверка результата
    check() {
        const total = this.answers.length;

        const correctChoices = this.answers.filter(
            answer => answer.correct
        ).length;

        const isCorrect =
            this.finished &&
            this.currentEnding?.correct === true &&
            correctChoices === total;

        return {
            isCorrect,
            correctChoices,
            totalChoices: total,
            correctAnswer: this.getCorrectAnswer()
        };
    }
    // Получение правильного ответа
    getCorrectAnswer() {
        if (!this.finished) {
            return 'Сценарий не завершён.';
        }

        const mistakes = this.answers.filter(
            answer => !answer.correct
        );

        if (mistakes.length === 0) {
            return 'Все решения приняты правильно!';
        }

        return mistakes.map(answer => {
            const step = this.options.steps[answer.step];

            const correctOptions = step.options
                .filter(option => option.correct)
                .map(option => option.text);

            return `
                Ваш выбор: ${answer.text}.
                Правильное действие: ${correctOptions.join(' или ')}.
            `;
        }).join(' ');
    }
}


export class HotspotQuestion extends Question {

    constructor(data) {
        super(data);
        this.selected = new Set();
    }

    renderContent() {
        const elements = this.options.elements || [];

        return `
            <div class="hotspot-instruction">
                Нажимайте на подозрительные фрагменты письма.
                Выбранные элементы будут отмечаться.
            </div>

            <div class="fake-email">
                <div class="fake-email-header">
                    <span>✉ Почта</span>
                    <span>Входящие</span>
                </div>

                <div class="fake-email-content">
                    <div class="hotspot-line">
                        <span class="email-label">От кого:</span>
                        ${this.renderElements(elements, 'sender')}
                    </div>

                    <div class="hotspot-line">
                        <span class="email-label">Тема:</span>
                        ${this.renderElements(elements, 'subject')}
                    </div>

                    <div class="email-body">
                        ${this.renderElements(elements, 'greeting')}
                        <p>Ваша учётная запись временно ограничена.
                        Для восстановления доступа необходимо
                        подтвердить личные данные.</p>

                        <p>${this.renderElements(elements, 'password')}, чтобы завершить проверку.</p>
                        ${this.renderElements(elements, 'backup')}
                    </div>

                    <div class="email-footer">
                        С уважением, служба поддержки
                    </div>
                </div>
            </div>
        `;
    }

    renderElements(elements, position) {
        return elements
            .filter(item => item.position === position)
            .map(item => `
                <button
                    type="button"
                    class="hotspot-element"
                    data-hotspot-id="${item.id}"
                >${item.text}</button>
            `).join('');
    }

    init(block) {
        this.selected.clear();

        block.querySelectorAll('.hotspot-element').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.dataset.hotspotId;

                if (this.selected.has(id)) {
                    this.selected.delete(id);
                    button.classList.remove('selected');
                } else {
                    this.selected.add(id);
                    button.classList.add('selected');
                }
            });
        });
    }

    isAnswered() {
        return this.selected.size > 0;
    }

    check() {
        const correct = new Set(
            this.options.elements
                .filter(item => item.correct)
                .map(item => String(item.id))
        );

        const isCorrect =
            correct.size === this.selected.size &&
            [...correct].every(id => this.selected.has(id));

        return {
            isCorrect,
            correctAnswer: this.getCorrectAnswer()
        };
    }

    getCorrectAnswer() {
        return this.options.elements
            .filter(item => item.correct)
            .map(item => item.text)
            .join('; ');
    }
}

export class VisualChoiceQuestion extends Question {

    renderContent() {
        return `
            <div class="visual-choice-list">
                ${this.options.map((option, index) => `
                    <label class="visual-choice-card">
                        <input
                            type="radio"
                            name="visual-${this.id}"
                            value="${index}"
                        >

                        <img
                            class="visual-choice-image"
                            src="${escapeHTML(option.image)}"
                            alt="${escapeHTML(option.label)}"
                        >
                    </label>
                `).join('')}
            </div>
        `;
    }

    init(block) {}

    isAnswered(block) {
        return !!block.querySelector(
            'input[type="radio"]:checked'
        );
    }

    check(block) {
        const selected = block.querySelector(
            'input[type="radio"]:checked'
        );

        const index = selected ? Number(selected.value) : -1;
        const correctIndex = this.options.findIndex(
            option => option.correct
        );

        return {
            isCorrect: index === correctIndex,
            correctAnswer: this.getCorrectAnswer()
        };
    }

    getCorrectAnswer() {
        const correct = this.options.find(option => option.correct);
        return correct ? correct.label : '';
    }
}