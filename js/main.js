// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    // Initialize GSAP and ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);
    
    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100,
            disable: 'mobile'
        });
    }

    // Mobile Menu with Slide Animation
    const menuBtn = document.getElementById("menu-btn");
    const closeMenu = document.getElementById("close-menu");
    const mobileMenu = document.getElementById("mobile-menu");
    const menuOverlay = document.getElementById("menu-overlay");

    if (menuBtn && mobileMenu && menuOverlay) {
        // Open menu
        menuBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            mobileMenu.classList.add("open");
            menuOverlay.classList.add("show");
            document.body.style.overflow = "hidden";
        });

        // Close menu function
        const closeMenuFunction = () => {
            mobileMenu.classList.remove("open");
            menuOverlay.classList.remove("show");
            document.body.style.overflow = "";
        };

        // Close with close button
        if (closeMenu) {
            closeMenu.addEventListener("click", (e) => {
                e.preventDefault();
                closeMenuFunction();
            });
        }

        // Close with overlay click
        menuOverlay.addEventListener("click", (e) => {
            e.preventDefault();
            closeMenuFunction();
        });

        // Close with ESC key
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
                closeMenuFunction();
            }
        });

        // Close when clicking on a menu link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                closeMenuFunction();
            });
        });
    }

    // Floating Cup Animation (only on pages where it exists)
    const floatingCup = document.getElementById("floating-cup");
    
    if (floatingCup && window.innerWidth >= 768) {
        gsap.set(floatingCup, { y: 80, rotation: 0, scale: 1 });

        gsap.to(floatingCup, {
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 1.5,
            },
            y: () => window.innerHeight - 200,
            rotation: 360,
            scale: 1.1,
            ease: "none",
        });

        // Section-based movements
        const sections = ['about', 'menu', 'gallery', 'contact'];
        sections.forEach(section => {
            const element = document.getElementById(section);
            if (element) {
                ScrollTrigger.create({
                    trigger: element,
                    start: "top center",
                    end: "bottom center",
                    onEnter: () => {
                        gsap.to(floatingCup, { 
                            filter: 'drop-shadow(0 0 20px rgba(166, 93, 44, 0.5))',
                            duration: 0.5 
                        });
                    },
                    onLeave: () => {
                        gsap.to(floatingCup, { 
                            filter: 'drop-shadow(0 20px 13px rgba(0, 0, 0, 0.1))',
                            duration: 0.5 
                        });
                    },
                    onEnterBack: () => {
                        gsap.to(floatingCup, { 
                            filter: 'drop-shadow(0 0 20px rgba(166, 93, 44, 0.5))',
                            duration: 0.5 
                        });
                    },
                    onLeaveBack: () => {
                        gsap.to(floatingCup, { 
                            filter: 'drop-shadow(0 20px 13px rgba(0, 0, 0, 0.1))',
                            duration: 0.5 
                        });
                    }
                });
            }
        });
    }

    // Active navigation highlight
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === 'index.html' && linkHref === 'index.html') ||
            (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Also highlight mobile menu links
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === 'index.html' && linkHref === 'index.html') ||
            (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    // Responsive handling
    function handleResize() {
        if (floatingCup) {
            if (window.innerWidth >= 768) {
                floatingCup.classList.remove("hidden");
            } else {
                floatingCup.classList.add("hidden");
            }
        }
        
        // Close mobile menu on resize if open
        if (window.innerWidth >= 768 && mobileMenu && mobileMenu.classList.contains('open')) {
            mobileMenu.classList.remove('open');
            if (menuOverlay) menuOverlay.classList.remove('show');
            document.body.style.overflow = "";
        }
        
        ScrollTrigger.refresh();
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    // Initial ScrollTrigger refresh
    ScrollTrigger.refresh();
});