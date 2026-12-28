document.addEventListener('DOMContentLoaded', () => {
    
    // Theme Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check for saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.classList.remove('ri-moon-line');
            themeIcon.classList.add('ri-sun-line');
        } else {
            themeIcon.classList.remove('ri-sun-line');
            themeIcon.classList.add('ri-moon-line');
        }
    }

    const cvDropdown = document.getElementById('hero-cv');
    const cvToggle = cvDropdown.querySelector('summary');

    cvDropdown.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && cvDropdown.open) {
            event.preventDefault();
            cvDropdown.open = false;
            cvToggle.focus();
        }
    });

    cvDropdown.querySelectorAll('a[download]').forEach((link) => {
        link.addEventListener('click', () => {
            cvDropdown.open = false;
            cvToggle.focus();
        });
    });

    document.addEventListener('click', (event) => {
        if (cvDropdown.open && !cvDropdown.contains(event.target)) {
            cvDropdown.open = false;
        }
    });

    // Sticky Navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active Link Highlighting on Scroll
    const sections = document.querySelectorAll('.section');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinksItems.forEach(a => {
            if (a.getAttribute('href').includes(current) && current !== '') {
                a.style.color = 'var(--color-accent)';
            } else {
                a.style.color = '';
            }
        });
    });
});
