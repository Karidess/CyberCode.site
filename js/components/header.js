
export function createHeader(activePage = '') {
    return `
        <header class="site-header">
            <div class="header-container">

                <a href="./index.html" class="logo">
                    👾 КИБЕРКОД
                </a>

                <nav class="main-nav">
                    <a href="./index.html"
                       class="nav-link ${activePage === 'home' ? 'active' : ''}">
                        О нас
                    </a>

                    <a href="./lessons.html"
                       class="nav-link ${activePage === 'lessons' ? 'active' : ''}">
                        Уроки
                    </a>

                    <a href="./trainers.html"
                       class="nav-link ${activePage === 'trainers' ? 'active' : ''}">
                        Тренажёр
                    </a>
                </nav>

                <a href="./contact.html" class="btn-contact">
                    СВЯЗАТЬСЯ С НАМИ
                </a>

            </div>
        </header>

        <nav class="mobile-nav" aria-label="Мобильная навигация">

            <a href="./index.html"
               class="mobile-nav-link ${activePage === 'home' ? 'active' : ''}">
                <svg viewBox="0 0 24 24">
                    <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>
                    <path d="M9 21v-8h6v8"/>
                </svg>
                <span>О нас</span>
            </a>

            <a href="./lessons.html"
               class="mobile-nav-link ${activePage === 'lessons' ? 'active' : ''}">
                <svg viewBox="0 0 24 24">
                    <path d="M12 7v14"/>
                    <path d="M3 18V4c4-1 7 0 9 3 2-3 5-4 9-3v14c-4-1-7 0-9 3-2-3-5-4-9-3z"/>
                </svg>
                <span>Уроки</span>
            </a>

            <a href="./trainers.html"
               class="mobile-nav-link ${activePage === 'trainers' ? 'active' : ''}">
                <svg viewBox="0 0 24 24" aria-hidden="true">

                    <path d="M8 5h8c3 0 4.4 2.4 5 5.5l1 5.7c.5 3.2-2.5 4.5-4.6 2.3L15 16H9l-2.4 2.5c-2.1 2.2-5.1.9-4.6-2.3l1-5.7C3.6 7.4 5 5 8 5Z"/>

                    <path d="M5.5 10.7h4.2M7.6 8.6v4.2"/>

                    <g fill="currentColor" stroke="none">
                        <circle cx="14.8" cy="12" r="1.3"/>
                        <circle cx="17.5" cy="9.3" r="1.3"/>
                    </g>

                </svg>
                <span>Тренажёр</span>
            </a>

            <a href="./contact.html"
               class="mobile-nav-link ${activePage === 'contact' ? 'active' : ''}">
                <svg viewBox="0 0 24 24">
                    <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>
                </svg>
                <span>Связь</span>
            </a>

        </nav>
    `;
}
