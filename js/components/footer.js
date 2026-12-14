export function createFooter() {
    return `
        <footer class="site-footer">
                <div class="footer-container">
                    
                    <!-- Колонка 1: Сайт -->
                    <div class="footer-col">
                        <h3 class="footer-title">Сайт</h3>
                        <ul class="footer-links">
                            <li><a href="/index.html">О нас</a></li>
                            <li><a href="/lessons.html">Уроки</a></li>
                            <li><a href="/trainers.html">Тренажёры</a></li>
                            <li><a href="/contact.html">Связь с нами</a></li>
                        </ul>
                    </div>

                    <!-- Колонка 2: Поддержка -->
                    <div class="footer-col">
                        <h3 class="footer-title">Поддержка</h3>
                        <ul class="footer-links">
                            <li><a href="#">Справочный центр</a></li>
                            <li><a href="mailto:CyberCode67@mail.ru">CyberCode67@mail.ru</a></li>
                            <li><a href="mailto:CyberCode67@gmail.com">CyberCode67@gmail.com</a></li>
                            <li><a href="#">Телеграм бот</a></li>
                        </ul>
                    </div>

                    <!-- Колонка 3: Копирайт -->
                    <div class="footer-col footer-right">
                        <p class="footer-note">С заботой<br>о безопасности!</p>
                        <p class="footer-copy">CyberCode, 2026</p>
                    </div>

                </div>
        </footer>
    `;
}