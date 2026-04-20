const navbar = document.querySelector('.navbar');
const menuToggle = document.querySelector('.menu-toggle');
const mainMenu = document.querySelector('#main-menu');

if (navbar && menuToggle && mainMenu) {
    const setMenuOpen = (isOpen) => {
        navbar.classList.toggle('is-open', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    };

    menuToggle.addEventListener('click', () => {
        setMenuOpen(!navbar.classList.contains('is-open'));
    });

    mainMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            setMenuOpen(false);
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            setMenuOpen(false);
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 760) {
            setMenuOpen(false);
        }
    });
}

const classSigninForm = document.querySelector('#class-signin-form');

if (classSigninForm) {
    classSigninForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const status = classSigninForm.querySelector('.form-status');
        const formData = new FormData(classSigninForm);
        const signIn = Object.fromEntries(formData.entries());

        signIn.submitted_at = new Date().toISOString();
        console.log('Class sign-in ready to save:', signIn);

        status.textContent = 'Sign-in captured on this page. Connect this form to a spreadsheet or database to save it permanently.';
        classSigninForm.reset();
    });
}
