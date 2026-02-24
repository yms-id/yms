(function () {
    /* =============================
       MOBILE MENU TOGGLE
    ============================= */
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinksWrapper = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinksWrapper.classList.toggle('active');
    });


    /* =============================
       SCROLL ANIMATION (.animate)
    ============================= */
    const animateObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                }
            });
        },
        { threshold: 0.2 }
    );

    document.querySelectorAll('.animate')
        .forEach(el => animateObserver.observe(el));


    /* =============================
       WHATSAPP FORM
    ============================= */
    window.sendWA = function (e) {
        e.preventDefault();

        const nama = document.getElementById('nama')?.value.trim();
        const pesan = document.getElementById('pesan')?.value.trim();

        if (!nama) {
            alert('Nama wajib diisi');
            return;
        }

        const text = encodeURIComponent(
            `Halo YMS,\nSaya ${nama}\n${pesan || ''}`
        );

        window.open(`https://wa.me/6285694559227?text=${text}`, '_blank');
    };


    /* =============================
       ACTIVE MENU CLICK
    ============================= */
    const navLinks = document.querySelectorAll('.nav-links li a');
    const navItems = document.querySelectorAll('.nav-links li');
    const sections = document.querySelectorAll('section');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navItems.forEach(li => li.classList.remove('active-link'));
            link.parentElement.classList.add('active-link');

            // tutup menu mobile
            navLinksWrapper.classList.remove('active');
        });
    });


    /* =============================
       ACTIVE MENU ON SCROLL (SMOOTH)
    ============================= */
    const menuObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;

                    navItems.forEach(li => {
                        const a = li.querySelector('a');
                        li.classList.toggle(
                            'active-link',
                            a.getAttribute('href') === `#${id}`
                        );
                    });
                }
            });
        },
        {
            root: null,
            rootMargin: '-40% 0px -50% 0px',
            threshold: 0
        }
    );

    sections.forEach(section => menuObserver.observe(section));



    document.addEventListener('DOMContentLoaded', function () {
        /* =============================
           HERO BACKGROUND SLIDER
        ============================= */
        const heroSlides = document.querySelectorAll('.hero-slide');
        let heroIndex = 0;

        setInterval(() => {
            heroSlides[heroIndex].classList.remove('active');
            heroIndex = (heroIndex + 1) % heroSlides.length;
            heroSlides[heroIndex].classList.add('active');
        }, 5000); // 5 detik ganti setiap 5 detik

        /* =============================
           SCROLL TO TOP BUTTON
        ============================= */
        const scrollTopBtn = document.getElementById('scrollTopBtn');

        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.add('show');
            } else {
                scrollTopBtn.classList.remove('show');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });

})();