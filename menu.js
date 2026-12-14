
(function () {
    // ==========================================
    // BIPH MUSIC SHARED MENU
    // ==========================================

    const menuContainer = document.getElementById('shared-menu');

    if (!menuContainer) return;

    // ==========================================
    // MENU STYLES
    // ==========================================

    const style = document.createElement('style');

    style.textContent = `
        /*
           SITE-SPECIFIC COLOR VARIABLES

           These defaults preserve the existing menu appearance.
           Individual websites can override them in their own CSS.
        */

        :root {
            /* Default colors — individual websites can override these */

            --menu-text: #ffffff;
            --menu-link-text: rgba(255, 255, 255, 0.97);
            --menu-footer-text: rgba(255, 255, 255, 0.85);

            --menu-hover: rgba(255, 255, 255, 0.12);
            --menu-active: rgba(255, 255, 255, 0.18);

            --menu-border: rgba(255, 255, 255, 0.30);
            --menu-accent: rgba(255, 255, 255, 0.8);
        }

        .hamburger-menu {
            position: fixed;
            top: calc(30px + env(safe-area-inset-top));
            left: 16px;
            z-index: 1000;
            text-align: left;
        }

        /* ======================================
           HAMBURGER TOGGLE
        ====================================== */

        .menu-toggle {
            display: flex;
            flex-direction: column;
            justify-content: space-around;
            width: 30px;
            height: 25px;
            padding: 0;
            background: transparent;
            border: none;
            border-radius: 0;
            box-shadow: none;
            cursor: pointer;
            -webkit-tap-highlight-color: transparent;
        }

        .menu-toggle:focus-visible {
            outline: 2px solid rgba(255, 255, 255, 0.7);
            outline-offset: 5px;
            border-radius: 3px;
        }

        .menu-toggle span {
            display: block;
            width: 30px;
            height: 3px;
            background: var(--menu-text);
            border-radius: 10px;
            transition:
                transform 0.3s ease,
                opacity 0.2s ease;
        }

        .menu-toggle.open span:nth-child(1) {
            transform: translateY(7px) rotate(45deg);
        }

        .menu-toggle.open span:nth-child(2) {
            opacity: 0;
        }

        .menu-toggle.open span:nth-child(3) {
            transform: translateY(-7px) rotate(-45deg);
        }

        /* ======================================
           MENU PANEL
        ====================================== */

        .menu-items {
            position: absolute;
            top: 40px;
            left: 0;

            width: 270px;
            max-width: calc(100vw - 32px);

            height: min(78vh, 650px);
            max-height: calc(100dvh - 110px - env(safe-area-inset-top));

            box-sizing: border-box;
            display: flex;
            flex-direction: column;

            padding: 14px 0 0;

            background: var(--menu-background);

            border: 1px solid var(--menu-border);
            border-radius: 14px;

            box-shadow:
                0 12px 35px rgba(0, 0, 0, 0.30),
                inset 0 1px 0 rgba(255, 255, 255, 0.08);

            backdrop-filter: blur(28px) brightness(0.65);
            -webkit-backdrop-filter: blur(28px) brightness(0.0);

            overflow-x: hidden;
            overflow-y: auto;
            overscroll-behavior: contain;
            -webkit-overflow-scrolling: touch;

            opacity: 0;
            visibility: hidden;
            pointer-events: none;

            /* Horizontal movement ONLY */
            transform: translateX(-18px);
            transform-origin: top left;

            transition:
                opacity 0.25s ease,
                transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1),
                visibility 0.3s;
        }

        .menu-items.show {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateX(0);
        }

        /* ======================================
           MENU TITLE
        ====================================== */

        .menu-title {
            flex-shrink: 0;

            text-align: center;
            color: var(--menu-text);

            font-family: 'Andika', system-ui, sans-serif;
            font-size: 19px;
            font-weight: 700;
            letter-spacing: 1px;

            padding: 8px 12px 14px;
            margin: 0 14px 8px;
        }

        /* ======================================
           MENU LINKS
        ====================================== */

        .menu-items a {
            display: flex;
            align-items: center;
            gap: 14px;

            flex-shrink: 0;
            box-sizing: border-box;

            min-height: 48px;
            padding: 11px 20px;

            color: var(--menu-link-text);

            font-family: 'Andika', system-ui, sans-serif;
            font-size: 1rem;
            font-weight: 400;

            text-decoration: none;
            white-space: nowrap;

            border-left: 3px solid transparent;

            opacity: 0;
            transform: translateX(-12px);

            transition:
                opacity 0.25s ease,
                transform 0.3s ease,
                background 0.2s ease,
                border-color 0.2s ease;
        }

        .menu-items.show a {
            opacity: 1;
            transform: translateX(0);
        }

        .menu-items a:hover,
        .menu-items a:focus-visible {
            background: var(--menu-hover);
            border-left-color: var(--menu-accent);
            outline: none;
        }

        .menu-items a:active {
            background: var(--menu-active);
        }

        /* Staggered entrance */

        .menu-items a:nth-of-type(1) {
            transition-delay: 0.04s;
        }

        .menu-items a:nth-of-type(2) {
            transition-delay: 0.08s;
        }

        .menu-items a:nth-of-type(3) {
            transition-delay: 0.12s;
        }

        .menu-items a:nth-of-type(4) {
            transition-delay: 0.16s;
        }

        .menu-items a:nth-of-type(5) {
            transition-delay: 0.20s;
        }

        .menu-items a:nth-of-type(6) {
            transition-delay: 0.24s;
        }

        .menu-items a:nth-of-type(7) {
            transition-delay: 0.28s;
        }

        /* ======================================
           MENU FOOTER
        ====================================== */

        .menu-footer {
            position: relative;
            flex-shrink: 0;
            margin-top: auto;

            width: 100%;
            box-sizing: border-box;

            padding: 18px 10px 12px;

            text-align: center;

            color: var(--menu-footer-text);
            font-family: 'Andika', system-ui, sans-serif;
            font-size: 12px;
        }

        .qr-image {
            display: block;
            margin: 0 auto 7px;
            width: 110px;
            height: auto;
        }

        /* ======================================
           SMALL SCREENS
        ====================================== */

        @media (max-height: 600px) {
            .menu-items {
                height: calc(100dvh - 105px);
            }

            .qr-image {
                width: 75px;
            }

            .menu-footer {
                padding-top: 10px;
            }
        }

        /* ======================================
           REDUCED MOTION
        ====================================== */

        @media (prefers-reduced-motion: reduce) {
            .menu-toggle,
            .menu-toggle span,
            .menu-items,
            .menu-items a {
                transition-duration: 0.01ms;
                transition-delay: 0ms;
            }
        }
    `;

    document.head.appendChild(style);

    // ==========================================
    // MENU HTML
    // ==========================================

    menuContainer.innerHTML = `
        <div class="hamburger-menu">

            <button
                class="menu-toggle"
                type="button"
                aria-label="Open navigation menu"
                aria-expanded="false"
                aria-controls="menu-items"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <nav
                class="menu-items"
                id="menu-items"
                aria-label="Main navigation"
            >

                <div class="menu-title">BIPH Music</div>

                <a href="https://biphband.github.io/">
                    Home
                </a>

                <a href="https://biphband.github.io/winterconcert/">
                    Winter Concert
                </a>

                <a href="https://biphband.github.io/practicetracks/">
                    Practice Tracks
                </a>

                <a href="https://biphband.github.io/tuner/">
                    Tuner
                </a>

                <a href="https://biphband.github.io/cuecards/">
                    Mr. Grinch
                </a>

                <a href="https://biphband.github.io/seatingchart.html">
                    Seating Chart
                </a>

                <a href="mailto:garrison.tubbs-biph@basischina.com">
                    Contact
                </a>

                <div class="menu-footer">
                    <img
                        src="qr.png"
                        alt="QR Code"
                        class="qr-image"
                        onerror="this.onerror=null; this.src='../qr.png';"
                    >

                    © Garrison Tubbs 2026
                </div>

            </nav>
        </div>
    `;

    // ==========================================
    // MENU FUNCTIONALITY
    // ==========================================

    const menuToggle = menuContainer.querySelector('.menu-toggle');
    const menuItems = menuContainer.querySelector('.menu-items');

    function toggleMenu(forceState) {

        const isOpen = typeof forceState === 'boolean'
            ? forceState
            : !menuItems.classList.contains('show');

        menuToggle.classList.toggle('open', isOpen);
        menuItems.classList.toggle('show', isOpen);

        menuToggle.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

        menuToggle.setAttribute(
            'aria-label',
            isOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
        );
    }

    // Toggle button

    menuToggle.addEventListener('click', function (event) {
        event.stopPropagation();
        toggleMenu();
    });

    // Click outside to close

    document.addEventListener('click', function (event) {
        if (!menuContainer.contains(event.target)) {
            toggleMenu(false);
        }
    });

    // Escape key to close

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            toggleMenu(false);
        }
    });

    // Close after selecting a link

    menuItems.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            toggleMenu(false);
        });
    });

})();
