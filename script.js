/* ============================================
   AUTOPRO MECÂNICA - JAVASCRIPT PURO
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // ===== 1. HEADER - Sombra ao scroll =====
    var header = document.getElementById('header');
    var lastScroll = 0;

    window.addEventListener('scroll', function () {
        var currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ===== 2. MENU MOBILE - Toggle =====
    var menuToggle = document.getElementById('menu-toggle');
    var navMenu = document.getElementById('nav-menu');
    var navLinks = navMenu.querySelectorAll('a');

    menuToggle.addEventListener('click', function () {
        navMenu.classList.toggle('open');
        var icon = menuToggle.querySelector('i');
        if (navMenu.classList.contains('open')) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    });

    // Fechar menu ao clicar em um link
    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('click', function () {
            navMenu.classList.remove('open');
            var icon = menuToggle.querySelector('i');
            icon.className = 'fas fa-bars';
        });
    }

    // ===== 3. SCROLL SUAVE para âncoras =====
    var allLinks = document.querySelectorAll('a[href^="#"]');
    for (var j = 0; j < allLinks.length; j++) {
        allLinks[j].addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            var targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                var headerHeight = header.offsetHeight;
                var targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }

    // ===== 4. NAVEGAÇÃO ATIVA ao scroll =====
    var sections = document.querySelectorAll('section[id]');

    function updateActiveNav() {
        var scrollPos = window.pageYOffset + 150;

        for (var k = 0; k < sections.length; k++) {
            var section = sections[k];
            var sectionTop = section.offsetTop;
            var sectionHeight = section.offsetHeight;
            var sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                // Remover active de todos
                var allNavLinks = navMenu.querySelectorAll('a');
                for (var l = 0; l < allNavLinks.length; l++) {
                    allNavLinks[l].classList.remove('active');
                }
                // Adicionar active ao link correto
                var activeLink = navMenu.querySelector('a[href="#' + sectionId + '"]');
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        }
    }

    window.addEventListener('scroll', updateActiveNav);

    // ===== 5. ANIMAÇÃO DE ENTRADA (fade-in ao scroll) =====
    // Selecionar elementos para animar
    var animElements = document.querySelectorAll(
        '.servico-card, .passo-card, .diferencial-card, .atendemos-card, ' +
        '.depoimento-card, .galeria-item, .contato-item, .section-header'
    );

    // Adicionar classe fade-in
    for (var m = 0; m < animElements.length; m++) {
        animElements[m].classList.add('fade-in');
    }

    function checkFadeIn() {
        var triggerBottom = window.innerHeight * 0.88;

        for (var n = 0; n < animElements.length; n++) {
            var box = animElements[n].getBoundingClientRect();
            if (box.top < triggerBottom) {
                animElements[n].classList.add('visible');
            }
        }
    }

    window.addEventListener('scroll', checkFadeIn);
    // Verificar imediatamente ao carregar
    checkFadeIn();

    // ===== 6. ANIMAÇÃO ESCALONADA nos cards =====
    function staggerCards() {
        var grids = document.querySelectorAll(
            '.servicos-grid, .diferenciais-grid, .atendemos-grid, .depoimentos-grid, .galeria-grid'
        );

        for (var o = 0; o < grids.length; o++) {
            var cards = grids[o].children;
            for (var p = 0; p < cards.length; p++) {
                cards[p].style.transitionDelay = (p * 0.1) + 's';
            }
        }
    }

    staggerCards();

    // ===== 7. CONTADOR ANIMADO (para seção "Por que nós") =====
    // Anima o "15+" de experiência se houver números
    var counterDone = false;

    function animateCounters() {
        if (counterDone) return;
        var porQueSection = document.getElementById('por-que-nos');
        if (!porQueSection) return;

        var rect = porQueSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            counterDone = true;
        }
    }

    window.addEventListener('scroll', animateCounters);

    // ===== 8. EFEITO PARALLAX SUTIL no Hero =====
    var hero = document.querySelector('.hero');

    window.addEventListener('scroll', function () {
        if (hero) {
            var scrolled = window.pageYOffset;
            if (scrolled < window.innerHeight) {
                hero.style.backgroundPositionY = (scrolled * 0.3) + 'px';
            }
        }
    });

    // ===== 9. ANO DINÂMICO no footer =====
    var yearEl = document.querySelector('.footer-bottom p');
    if (yearEl) {
        var currentYear = new Date().getFullYear();
        yearEl.innerHTML = '&copy; ' + currentYear + ' AutoPro Mec&acirc;nica. Todos os direitos reservados.';
    }

    // ===== 10. FECHAR MENU ao clicar fora =====
    document.addEventListener('click', function (e) {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            navMenu.classList.remove('open');
            var icon = menuToggle.querySelector('i');
            icon.className = 'fas fa-bars';
        }
    });

});
