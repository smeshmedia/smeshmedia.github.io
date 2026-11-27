document.addEventListener("DOMContentLoaded", () => {
    document.title += " | Каталог медиапродукции Смешариков";

    const pageCard = document.querySelector(".page-card");

    if (pageCard) {
        pageCard.insertAdjacentHTML("afterbegin", `
            <header class="site-header">
                <div class="header-content">
                    <a href="/" class="logo">
                        <img src="/_ui/logo.png" width="48" height="48">
                        Каталог медиапродукции Смешариков
                    </a>

                    <nav>
                        <ul class="nav-list">
                            <li><a href="/dvd" class="nav-link">Видео</a></li>
                            <li><a href="/audio" class="nav-link">Аудио</a></li>
                            <li><a href="/games" class="nav-link">Игры</a></li>
                            <li><a href="/promo" class="nav-link">Промо</a></li>
                            <li><a href="/sets" class="nav-link">Комплекты</a></li>
                        </ul>
                    </nav>
                </div>
            </header>
        `);

        pageCard.insertAdjacentHTML("beforeend", `
            <footer class="site-footer">
                <div class="footer-content">
                    <div class="footer-info">
                        &copy; 2026 SmeshMedia. Hosted by Neocities
                    </div>
                </div>
            </footer>
        `);
    }

    document.querySelectorAll(".spoiler-button").forEach(button => {
        const spoiler = button.closest(".spoiler");
        const content = spoiler.querySelector(".spoiler-content");

        let animationId = 0;

        button.addEventListener("click", () => {
            const isOpen = spoiler.classList.contains("spoiler--open");
            const currentAnimationId = ++animationId;

            if (isOpen) {
                // Запоминаем текущую высоту перед закрытием.
                content.style.height =
                    `${content.getBoundingClientRect().height}px`;

                // Применяем высоту до начала анимации.
                void content.offsetHeight;

                button.setAttribute("aria-expanded", "false");
                spoiler.classList.remove("spoiler--open");

                const finishClosing = event => {
                    if (
                        event.target !== content ||
                        event.propertyName !== "height"
                    ) {
                        return;
                    }

                    content.removeEventListener(
                        "transitionend",
                        finishClosing
                    );

                    if (
                        currentAnimationId === animationId &&
                        !spoiler.classList.contains("spoiler--open")
                    ) {
                        content.style.height = "0px";
                    }
                };

                content.addEventListener(
                    "transitionend",
                    finishClosing
                );

                content.style.height = "0px";
            } else {
                spoiler.classList.add("spoiler--open");
                button.setAttribute("aria-expanded", "true");

                // Рассчитываем высоту по всему содержимому.
                content.style.height = `${content.scrollHeight}px`;

                const finishOpening = event => {
                    if (
                        event.target !== content ||
                        event.propertyName !== "height"
                    ) {
                        return;
                    }

                    content.removeEventListener(
                        "transitionend",
                        finishOpening
                    );

                    // Не вмешиваемся, если пользователь уже
                    // успел снова нажать кнопку.
                    if (
                        currentAnimationId === animationId &&
                        spoiler.classList.contains("spoiler--open")
                    ) {
                        // Теперь высота может меняться свободно.
                        content.style.height = "auto";
                    }
                };

                content.addEventListener(
                    "transitionend",
                    finishOpening
                );
            }
        });
    });
});