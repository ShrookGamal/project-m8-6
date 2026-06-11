document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const sideMenu = document.getElementById('sideMenu');
    const closeMenu = document.getElementById('closeMenu');
    const overlay = document.getElementById('overlay');
    const sideLinks = document.querySelectorAll('.side-link');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // فتح وإغلاق المنيو
    const toggleMenu = () => {
        sideMenu.classList.toggle('open');
        overlay.classList.toggle('show');
        document.body.style.overflow = sideMenu.classList.contains('open') ? 'hidden' : 'auto';
    };

    menuToggle.addEventListener('click', toggleMenu);
    closeMenu.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    // إغلاق المنيو عند الضغط على لينك
    sideLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // Scroll Spy - تغيير الـ Active Link حسب السكرول
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // إضافة تأثير ظهور الهيدر عند السكرول
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.main-header');
        if (window.scrollY > 50) {
            header.style.height = '70px';
            header.style.background = 'rgba(255, 255, 255, 1)';
        } else {
            header.style.height = '80px';
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
});