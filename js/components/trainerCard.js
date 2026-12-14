export function createTrainerCard(trainer) {
    return `
        <a href="./trainers.html?id=${trainer.id}"
           class="trainer-card lesson-trainer trainer-item-page">

            <div class="trainer-image">
                ${trainer.image
                    ? `<img src="${trainer.image}" alt="${trainer.title}">`
                    : ''
                }
            </div>

            <div class="trainer-info">
                <h3 class="trainer-name highlight-purple-light-2">
                    ${trainer.title}
                </h3>

                <span class="trainer-time">
                    👁 ${trainer.time} мин
                </span>

                <p class="trainer-desc">${trainer.desc}</p>
            </div>
        </a>
    `;
}