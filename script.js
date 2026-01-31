document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------------------------
    // 1. Theme Toggle
    // ----------------------------------------------------------------------
    const themeBtn = document.getElementById('theme-toggle');
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('theme');

    // Apply saved theme or default to dark (no class needed as default is dark in CSS variables)
    if (savedTheme === 'light') {
        html.setAttribute('data-theme', 'light');
    }

    themeBtn.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // ----------------------------------------------------------------------
    // 2. Mobile Navigation
    // ----------------------------------------------------------------------
    const navToggle = document.getElementById('nav-toggle');
    const body = document.body;
    const navLinks = document.querySelectorAll('.nav__link');

    // Create mobile menu DOM dynamically to avoid cluttering HTML
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    // Clone navigation links into mobile menu
    const navListClone = document.querySelector('.nav__list').innerHTML;
    mobileMenu.innerHTML = `<ul class="mobile-nav-list" style="list-style:none; padding:0; display:flex; flex-direction:column; gap:1.5rem; font-size:1.2rem; text-align:center;">${navListClone}</ul>`;
    document.body.appendChild(mobileMenu);

    navToggle.addEventListener('click', () => {
        body.classList.toggle('mobile-menu-open');
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            body.classList.remove('mobile-menu-open');
        });
    });

    // ----------------------------------------------------------------------
    // 3. Sticky Header & Active State (Scroll Spy)
    // ----------------------------------------------------------------------
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav__link');

    window.addEventListener('scroll', () => {
        // Sticky Header Effect
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Link Highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').includes(current)) {
                item.classList.add('active');
            }
        });
    });

    // ----------------------------------------------------------------------
    // 4. FAQ Accordion
    // ----------------------------------------------------------------------
    const accordions = document.querySelectorAll('.accordion__trigger');

    accordions.forEach(acc => {
        acc.addEventListener('click', () => {
            const content = acc.nextElementSibling;
            const isExpanded = acc.getAttribute('aria-expanded') === 'true';

            // Close all others (optional - for accordion style vs simple expand)
            // accordions.forEach(t => {
            //     t.setAttribute('aria-expanded', 'false');
            //     t.nextElementSibling.style.height = '0';
            // });

            // Toggle current
            acc.setAttribute('aria-expanded', !isExpanded);

            if (!isExpanded) {
                content.style.height = content.scrollHeight + 'px';
            } else {
                content.style.height = '0';
            }
        });
    });

    // ----------------------------------------------------------------------
    // 5. Form Validation
    // ----------------------------------------------------------------------
    const form = document.getElementById('contact-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let valid = true;

            const inputs = form.querySelectorAll('input[required], textarea[required]');

            inputs.forEach(input => {
                const parent = input.parentElement;
                if (!input.value.trim() || !input.checkValidity()) {
                    parent.classList.add('error');
                    valid = false;
                } else {
                    parent.classList.remove('error');
                }
            });

            if (valid) {
                // Determine button to update
                const btn = form.querySelector('button[type="submit"]');
                const originalText = btn.textContent;

                btn.textContent = 'Sending...';
                btn.disabled = true;

                // Simulate network request
                setTimeout(() => {
                    btn.textContent = 'Message Sent!';
                    btn.style.backgroundColor = '#10b981'; // Green success
                    form.reset();

                    setTimeout(() => {
                        btn.textContent = originalText;
                        btn.disabled = false;
                        btn.style.backgroundColor = '';
                    }, 3000);
                }, 1500);
            }
        });

        // Real-time validation removal
        form.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('input', () => {
                if (input.parentElement.classList.contains('error')) {
                    input.parentElement.classList.remove('error');
                }
            });
        });
    }

    // ----------------------------------------------------------------------
    // 6. Smooth Scroll for Anchor Links (Backup for Safari/Older)
    // ----------------------------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

});
