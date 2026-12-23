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
                        <span class="eye-icon">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15.0007 12C15.0007 13.6569 13.6576 15 12.0007 15C10.3439 15 9.00073 13.6569 9.00073 12C9.00073 10.3431 10.3439 9 12.0007 9C13.6576 9 15.0007 10.3431 15.0007 12Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M12.0012 5C7.52354 5 3.73326 7.94288 2.45898 12C3.73324 16.0571 7.52354 19 12.0012 19C16.4788 19 20.2691 16.0571 21.5434 12C20.2691 7.94291 16.4788 5 12.0012 5Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg></span>
                        ${lesson.time} мин
                    </div>
                </div>

                <p class="lesson-desc">${lesson.desc}</p>
            </div>
        </a>
    `;
}