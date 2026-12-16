
export function createHeader(activePage = '') {
    return `
        <header class="site-header">
            <div class="header-container">

                <a href="./index.html" class="logo">
                     <?xml version="1.0" encoding="UTF-8" ?>
                        <svg version="1.1" width="50" height="50" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
                        <rect x="5" y="4" width="4" height="2" fill="#0B092A" />
                        <rect x="41" y="4" width="4" height="2" fill="#0B092A" />
                        <rect x="3" y="6" width="2" height="2" fill="#0B092A" />
                        <rect x="5" y="6" width="4" height="2" fill="#776DFB" />
                        <rect x="9" y="6" width="2" height="2" fill="#0B092A" />
                        <rect x="39" y="6" width="2" height="2" fill="#0B092A" />
                        <rect x="41" y="6" width="4" height="2" fill="#776DFB" />
                        <rect x="45" y="6" width="2" height="2" fill="#0B092A" />
                        <rect x="5" y="8" width="2" height="2" fill="#0B092A" />
                        <rect x="7" y="8" width="2" height="2" fill="#4B41CE" />
                        <rect x="9" y="8" width="2" height="4" fill="#776DFB" />
                        <rect x="11" y="8" width="2" height="8" fill="#0B092A" />
                        <rect x="17" y="8" width="2" height="2" fill="#0B092A" />
                        <rect x="31" y="8" width="2" height="2" fill="#0B092A" />
                        <rect x="37" y="8" width="2" height="8" fill="#0B092A" />
                        <rect x="39" y="8" width="2" height="4" fill="#776DFB" />
                        <rect x="41" y="8" width="2" height="2" fill="#4B41CE" />
                        <rect x="43" y="8" width="2" height="2" fill="#0B092A" />
                        <rect x="7" y="10" width="2" height="4" fill="#0B092A" />
                        <rect x="15" y="10" width="2" height="6" fill="#0B092A" />
                        <rect x="17" y="10" width="2" height="4" fill="#776DFB" />
                        <rect x="19" y="10" width="2" height="4" fill="#0B092A" />
                        <rect x="29" y="10" width="2" height="4" fill="#0B092A" />
                        <rect x="31" y="10" width="2" height="4" fill="#776DFB" />
                        <rect x="33" y="10" width="2" height="6" fill="#0B092A" />
                        <rect x="41" y="10" width="2" height="4" fill="#0B092A" />
                        <rect x="9" y="12" width="2" height="4" fill="#4B41CE" />
                        <rect x="39" y="12" width="2" height="4" fill="#4B41CE" />
                        <rect x="5" y="14" width="2" height="4" fill="#0B092A" />
                        <rect x="7" y="14" width="2" height="4" fill="#4B41CE" />
                        <rect x="17" y="14" width="2" height="6" fill="#4B41CE" />
                        <rect x="19" y="14" width="2" height="2" fill="#776DFB" />
                        <rect x="21" y="14" width="8" height="2" fill="#0B092A" />
                        <rect x="29" y="14" width="2" height="2" fill="#776DFB" />
                        <rect x="31" y="14" width="2" height="6" fill="#4B41CE" />
                        <rect x="41" y="14" width="2" height="4" fill="#4B41CE" />
                        <rect x="43" y="14" width="2" height="4" fill="#0B092A" />
                        <rect x="9" y="16" width="2" height="2" fill="#0B092A" />
                        <rect x="13" y="16" width="2" height="4" fill="#0B092A" />
                        <rect x="15" y="16" width="2" height="2" fill="#776DFB" />
                        <rect x="19" y="16" width="2" height="4" fill="#4B41CE" />
                        <rect x="21" y="16" width="8" height="2" fill="#776DFB" />
                        <rect x="29" y="16" width="2" height="4" fill="#4B41CE" />
                        <rect x="33" y="16" width="2" height="2" fill="#776DFB" />
                        <rect x="35" y="16" width="2" height="4" fill="#0B092A" />
                        <rect x="39" y="16" width="2" height="2" fill="#0B092A" />
                        <rect x="3" y="18" width="2" height="10" fill="#0B092A" />
                        <rect x="5" y="18" width="2" height="10" fill="#4B41CE" />
                        <rect x="7" y="18" width="2" height="6" fill="#0B092A" />
                        <rect x="15" y="18" width="2" height="8" fill="#4B41CE" />
                        <rect x="21" y="18" width="8" height="4" fill="#4B41CE" />
                        <rect x="33" y="18" width="2" height="8" fill="#4B41CE" />
                        <rect x="41" y="18" width="2" height="6" fill="#0B092A" />
                        <rect x="43" y="18" width="2" height="10" fill="#4B41CE" />
                        <rect x="45" y="18" width="2" height="10" fill="#0B092A" />
                        <rect x="11" y="20" width="2" height="4" fill="#0B092A" />
                        <rect x="13" y="20" width="2" height="2" fill="#776DFB" />
                        <rect x="17" y="20" width="4" height="2" fill="#776DFB" />
                        <rect x="29" y="20" width="4" height="2" fill="#776DFB" />
                        <rect x="35" y="20" width="2" height="2" fill="#776DFB" />
                        <rect x="37" y="20" width="2" height="4" fill="#0B092A" />
                        <rect x="13" y="22" width="2" height="10" fill="#4B41CE" />
                        <rect x="17" y="22" width="2" height="6" fill="#0B092A" />
                        <rect x="19" y="22" width="4" height="2" fill="#776DFB" />
                        <rect x="23" y="22" width="4" height="12" fill="#4B41CE" />
                        <rect x="27" y="22" width="4" height="2" fill="#776DFB" />
                        <rect x="31" y="22" width="2" height="6" fill="#0B092A" />
                        <rect x="35" y="22" width="2" height="10" fill="#4B41CE" />
                        <rect x="7" y="24" width="2" height="2" fill="#776DFB" />
                        <rect x="9" y="24" width="2" height="2" fill="#0B092A" />
                        <rect x="11" y="24" width="2" height="8" fill="#4B41CE" />
                        <rect x="19" y="24" width="2" height="6" fill="#0B092A" />
                        <rect x="21" y="24" width="2" height="2" fill="#776DFB" />
                        <rect x="27" y="24" width="2" height="2" fill="#776DFB" />
                        <rect x="29" y="24" width="2" height="6" fill="#0B092A" />
                        <rect x="37" y="24" width="2" height="8" fill="#4B41CE" />
                        <rect x="39" y="24" width="2" height="2" fill="#0B092A" />
                        <rect x="41" y="24" width="2" height="2" fill="#776DFB" />
                        <rect x="7" y="26" width="2" height="8" fill="#0B092A" />
                        <rect x="9" y="26" width="2" height="4" fill="#4B41CE" />
                        <rect x="15" y="26" width="2" height="2" fill="#EC4B4B" />
                        <rect x="21" y="26" width="2" height="10" fill="#4B41CE" />
                        <rect x="27" y="26" width="2" height="10" fill="#4B41CE" />
                        <rect x="33" y="26" width="2" height="2" fill="#EC4B4B" />
                        <rect x="39" y="26" width="2" height="4" fill="#4B41CE" />
                        <rect x="41" y="26" width="2" height="8" fill="#0B092A" />
                        <rect x="5" y="28" width="2" height="2" fill="#0B092A" />
                        <rect x="15" y="28" width="2" height="6" fill="#4B41CE" />
                        <rect x="17" y="28" width="2" height="2" fill="#EC4B4B" />
                        <rect x="31" y="28" width="2" height="2" fill="#EC4B4B" />
                        <rect x="33" y="28" width="2" height="6" fill="#4B41CE" />
                        <rect x="43" y="28" width="2" height="2" fill="#0B092A" />
                        <rect x="9" y="30" width="2" height="2" fill="#0B092A" />
                        <rect x="17" y="30" width="2" height="6" fill="#4B41CE" />
                        <rect x="19" y="30" width="2" height="2" fill="#D53F3F" />
                        <rect x="29" y="30" width="2" height="2" fill="#D53F3F" />
                        <rect x="31" y="30" width="2" height="6" fill="#4B41CE" />
                        <rect x="39" y="30" width="2" height="2" fill="#0B092A" />
                        <rect x="3" y="32" width="4" height="2" fill="#0B092A" />
                        <rect x="9" y="32" width="2" height="4" fill="#3028A7" />
                        <rect x="11" y="32" width="2" height="4" fill="#0B092A" />
                        <rect x="13" y="32" width="2" height="2" fill="#3028A7" />
                        <rect x="19" y="32" width="2" height="4" fill="#4B41CE" />
                        <rect x="29" y="32" width="2" height="4" fill="#4B41CE" />
                        <rect x="35" y="32" width="2" height="2" fill="#3028A7" />
                        <rect x="37" y="32" width="2" height="4" fill="#0B092A" />
                        <rect x="39" y="32" width="2" height="4" fill="#3028A7" />
                        <rect x="43" y="32" width="4" height="2" fill="#0B092A" />
                        <rect x="3" y="34" width="2" height="2" fill="#0B092A" />
                        <rect x="5" y="34" width="2" height="2" fill="#4B41CE" />
                        <rect x="7" y="34" width="2" height="2" fill="#3028A7" />
                        <rect x="13" y="34" width="2" height="2" fill="#0B092A" />
                        <rect x="15" y="34" width="2" height="2" fill="#3028A7" />
                        <rect x="23" y="34" width="4" height="4" fill="#0B092A" />
                        <rect x="33" y="34" width="2" height="2" fill="#3028A7" />
                        <rect x="35" y="34" width="2" height="2" fill="#0B092A" />
                        <rect x="41" y="34" width="2" height="2" fill="#3028A7" />
                        <rect x="43" y="34" width="2" height="2" fill="#4B41CE" />
                        <rect x="45" y="34" width="2" height="2" fill="#0B092A" />
                        <rect x="5" y="36" width="6" height="2" fill="#0B092A" />
                        <rect x="15" y="36" width="2" height="2" fill="#0B092A" />
                        <rect x="17" y="36" width="4" height="2" fill="#3028A7" />
                        <rect x="21" y="36" width="2" height="4" fill="#0B092A" />
                        <rect x="27" y="36" width="2" height="4" fill="#0B092A" />
                        <rect x="29" y="36" width="4" height="2" fill="#3028A7" />
                        <rect x="33" y="36" width="2" height="2" fill="#0B092A" />
                        <rect x="39" y="36" width="6" height="2" fill="#0B092A" />
                        <rect x="11" y="38" width="4" height="2" fill="#0B092A" />
                        <rect x="15" y="38" width="2" height="4" fill="#3028A7" />
                        <rect x="17" y="38" width="4" height="2" fill="#0B092A" />
                        <rect x="29" y="38" width="4" height="2" fill="#0B092A" />
                        <rect x="33" y="38" width="2" height="4" fill="#3028A7" />
                        <rect x="35" y="38" width="4" height="2" fill="#0B092A" />
                        <rect x="9" y="40" width="2" height="4" fill="#0B092A" />
                        <rect x="11" y="40" width="2" height="2" fill="#4B41CE" />
                        <rect x="13" y="40" width="2" height="2" fill="#3028A7" />
                        <rect x="17" y="40" width="2" height="2" fill="#0B092A" />
                        <rect x="31" y="40" width="2" height="2" fill="#0B092A" />
                        <rect x="35" y="40" width="2" height="2" fill="#3028A7" />
                        <rect x="37" y="40" width="2" height="2" fill="#4B41CE" />
                        <rect x="39" y="40" width="2" height="4" fill="#0B092A" />
                        <rect x="11" y="42" width="6" height="2" fill="#0B092A" />
                        <rect x="33" y="42" width="6" height="2" fill="#0B092A" />
                        </svg>
                <img src="./assets/images/logo.png">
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
