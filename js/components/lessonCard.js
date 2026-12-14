export function createLessonCard(lesson) {
    return `
        <a href="./lessons.html?id=${lesson.id}"
           class="lesson-item lesson-item-page">

            <p class="lesson-number">${lesson.id}</p>

            <div class="lesson-content">
                <div class="lesson-content-top">
                    <h3 class="lesson-title highlight-purple-light-2">
                        ${lesson.title}
                    </h3>

                    <div class="time-use">
                        <span class="eye-icon">👁</span>
                        ${lesson.time} мин
                    </div>
                </div>

                <p class="lesson-desc">${lesson.desc}</p>
            </div>
        </a>
    `;
}