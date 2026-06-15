/* -------------------------------------------------
   WorkHub – Main JavaScript
   Handles:
   • Theme toggling with persistence (localStorage)
   • Simple contact form validation & simulated submission
   • Dynamic year in footer
   ------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const root = document.documentElement;
    const storedTheme = localStorage.getItem('theme');

    // Initialize theme
    const initTheme = () => {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = storedTheme || (prefersDark ? 'dark' : 'light');
        setTheme(theme);
    };

    const setTheme = (theme) => {
        if (theme === 'dark') {
            root.removeAttribute('data-theme');
            themeIcon.innerHTML = '<path d="M12 3a1 1 0 011 1v2a1 1 0 01-2 0V4a1 1 0 011-1zm5.657 2.343a1 1 0 011.414 0l1.414 1.414a1 1 0 01-1.414 1.414L17.657 6.757a1 1 0 010-1.414zM21 11a1 1 0 010 2h-2a1 1 0 010-2h2zm-3.343 6.657a1 1 0 010 1.414l-1.414 1.414a1 1 0 01-1.414-1.414l1.414-1.414a1 1 0 011.414 0zM12 17a5 5 0 100-10 5 5 0 000 10zm-7 2a1 1 0 010-2h2a1 1 0 010 2H5zm1.343-9.657a1 1 0 010-1.414L7.757 6.343a1 1 0 011.414 1.414L6.757 9.172a1 1 0 01-1.414 0zM4 11a1 1 0 010-2h2a1 1 0 010 2H4z"/>';
        } else {
            root.setAttribute('data-theme', 'light');
            themeIcon.innerHTML = '<path d="M12 4.354a7.646 7.646 0 1 0 0 15.292 7.646 7.646 0 0 0 0-15.292zm0 13.292a5.646 5.646 0 1 1 0-11.292 5.646 5.646 0 0 1 0 11.292z"/>';
        }
        localStorage.setItem('theme', theme);
    };

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        setTheme(currentTheme);
    });

    // Contact form handling
    const form = document.getElementById('contact-form');
    const statusEl = document.getElementById('form-status');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
            statusEl.textContent = 'Please fill out the form correctly.';
            statusEl.style.color = getComputedStyle(document.documentElement).getPropertyValue('--color-error');
            return;
        }
        // Simulate async submission
        statusEl.textContent = 'Sending...';
        statusEl.style.color = getComputedStyle(document.documentElement).getPropertyValue('--color-muted');
        setTimeout(() => {
            statusEl.textContent = 'Message sent! We will get back to you soon.';
            statusEl.style.color = getComputedStyle(document.documentElement).getPropertyValue('--color-success');
            form.reset();
        }, 1200);
    });

    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Initialize everything
    initTheme();
});