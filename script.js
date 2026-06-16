document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Preloader Execution ---
    const preloader = document.getElementById("preloader");
    window.addEventListener("load", () => {
        preloader.style.opacity = "0";
        setTimeout(() => preloader.style.display = "none", 500);
    });

    // --- 2. Mobile Hamburger Toggle ---
    const hamburger = document.querySelector(".hamburger");
    const navLinksContainer = document.querySelector(".nav-links");
    const links = document.querySelectorAll(".nav-link");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navLinksContainer.classList.toggle("active");
    });

    links.forEach(link => link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinksContainer.classList.remove("active");
    }));

    // --- 3. Light/Dark Mode Engine ---
    const themeToggle = document.getElementById("theme-toggle");
    const currentTheme = localStorage.getItem("theme") || "dark";
    
    document.documentElement.setAttribute("data-theme", currentTheme);
    updateThemeIcon(currentTheme);

    themeToggle.addEventListener("click", () => {
        let theme = document.documentElement.getAttribute("data-theme");
        let newTheme = theme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector("i");
        if (theme === "light") {
            icon.className = "fas fa-sun";
        } else {
            icon.className = "fas fa-moon";
        }
    }

    // --- 4. Auto-Typing Animation text ---
    const words = ["Web Developer.", "Software Engineer.", "UI/UX Enthusiast."];
    let wordIdx = 0, charIdx = 0, isDeleting = false;
    const typingTarget = document.getElementById("typing-text");

    function typeEffect() {
        const currentWord = words[wordIdx];
        if (isDeleting) {
            typingTarget.textContent = currentWord.substring(0, charIdx - 1);
            charIdx--;
        } else {
            typingTarget.textContent = currentWord.substring(0, charIdx + 1);
            charIdx++;
        }

        let speed = isDeleting ? 50 : 120;

        if (!isDeleting && charIdx === currentWord.length) {
            speed = 2000; // Look at complete word for 2s
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % words.length;
            speed = 300;
        }
        setTimeout(typeEffect, speed);
    }
    if(typingTarget) typeEffect();

    // --- 5. Scroll Animations (Reveal Sections & Active Tabs) ---
    const sections = document.querySelectorAll("section, header");
    const backToTopBtn = document.getElementById("back-to-top");

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Scroll Reveal implementation
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                
                // Specifically animate progress bars if skills section hits screen
                if(entry.target.id === 'skills') {
                    const progressBars = entry.target.querySelectorAll('.progress');
                    progressBars.forEach(bar => {
                        bar.style.width = bar.style.getPropertyValue('--width');
                    });
                }
            }

            // Sync active navigation link state
            if (entry.isIntersecting && entry.boundingClientRect.top <= 100) {
                links.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${entry.target.id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }, { threshold: 0.25, rootMargin: "0px 0px -10% 0px" });

    sections.forEach(sec => scrollObserver.observe(sec));

    // Monitor scroll loop for tracking back-to-top dynamic display
    window.addEventListener("scroll", () => {
        if (window.scrollY > 500) {
            backToTopBtn.style.display = "flex";
        } else {
            backToTopBtn.style.display = "none";
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // --- 6. Robust Contact Form Validation Architecture ---
    const form = document.getElementById("contact-form");
    
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValid = true;

        const inputs = [
            { id: "name", errorId: "name-error", validator: val => val.trim() !== "" },
            { id: "email", errorId: "email-error", validator: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) },
            { id: "subject", errorId: "subject-error", validator: val => val.trim() !== "" },
            { id: "message", errorId: "message-error", validator: val => val.trim() !== "" }
        ];

        inputs.forEach(inputObj => {
            const el = document.getElementById(inputObj.id);
            const errEl = document.getElementById(inputObj.errorId);
            
            if (!inputObj.validator(el.value)) {
                errEl.style.display = "block";
                el.style.borderColor = "var(--accent)";
                isValid = false;
            } else {
                errEl.style.display = "none";
                el.style.borderColor = "var(--glass-border)";
            }
        });

        if (isValid) {
            alert("✨ Success! Your message has been sent cleanly.");
            form.reset();
            // Reset fields style structures
            document.querySelectorAll(".form-group input, .form-group textarea").forEach(el => {
                el.style.borderColor = "var(--glass-border)";
            });
        }
    });
});