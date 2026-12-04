
document.addEventListener('DOMContentLoaded', () => {
    // 1. Phone Number Masking
    const phoneInput = document.getElementById('phone-number');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let input = e.target.value.replace(/\D/g, '');
            let size = input.length;
            if (size > 0) { input = "(" + input; }
            if (size > 3) { input = input.slice(0, 4) + ") " + input.slice(4); }
            if (size > 6) { input = input.slice(0, 9) + "-" + input.slice(9, 13); }
            e.target.value = input;
        });
    }

    // 2. Copyright Year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

    // 3. Mobile Menu Logic
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.page-links');
    const bars = document.querySelectorAll('.bar');
    const backdrop = document.querySelector('.menu-backdrop');
    const servicesList = document.querySelector('.services');
    const serviceBtn = document.querySelector('.service-btn');

    function closeMenu() {
        navLinks.classList.remove('active');
        if (backdrop) backdrop.classList.remove('active');
        bars.forEach(bar => {
            bar.classList.remove('rotate-down', 'fade-out', 'rotate-up');
        });
    }

    const navItems = document.querySelectorAll('.nav-link');
    navItems.forEach(link => {
        link.addEventListener('click', (e) => {
            const isServicesButton = link.classList.contains('service-btn');
            const isMobile = window.innerWidth <= 900;
            if (isMobile && isServicesButton) return;
            closeMenu();
        });
    });

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            if (backdrop) backdrop.classList.toggle('active');
            bars[0].classList.toggle('rotate-down');
            bars[1].classList.toggle('fade-out');
            bars[2].classList.toggle('rotate-up');
        });
    }

    if (backdrop) backdrop.addEventListener('click', closeMenu);

    // 4. FAQ Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            faqItems.forEach(otherItem => {
                if (otherItem !== item) otherItem.classList.remove('active');
            });
            item.classList.toggle('active');
        });
    });

    // 5. Handle Services Dropdown on Mobile
    if (serviceBtn) {
        serviceBtn.addEventListener('click', (e) => {
            if (window.innerWidth <= 900) {
                e.preventDefault();
                e.stopPropagation();
                servicesList.classList.toggle('show');
                serviceBtn.classList.toggle('arrow-rotate');
            }
        });
    }

    // --- STEP 6: Form Submission Logic ---
    const estimateForm = document.getElementById('estimate-request-form');

    if (estimateForm) {
        estimateForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = estimateForm.querySelector('.submit-btn');
            const originalBtnText = submitBtn.textContent;
            
            // UI Feedback
            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;

            const formData = new FormData(estimateForm);
            
            try {
                // REPLACE "YOUR_FORM_ID" with your actual Formspree ID
                const response = await fetch("https://formspree.io/f/moedgwrv", {
                    method: "POST",
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    // Success: Replace the form with a nice confirmation message
                    estimateForm.innerHTML = `
                        <div style="text-align: center; padding: 45px 25px; border: 1.5px solid var(--brass, #c08a3e); border-radius: 8px; background-color: var(--paper, #fafaf8);">
                            <div style="width: 48px; height: 48px; margin: 0 auto 16px auto; border-radius: 50%; background-color: rgba(192, 138, 62, 0.12); color: var(--brass, #c08a3e); display: flex; align-items: center; justify-content: center; font-size: 24px;">
                                &#10003;
                            </div>
                            <h3 style="color: var(--slate-deep, #14202a); font-family: 'Lora', serif; font-weight: 500; font-size: 28px; margin-bottom: 12px;">
                                Request Received
                            </h3>
                            <p style="color: var(--muted, #5b6670); font-family: 'Work Sans', sans-serif; font-size: 16px; line-height: 1.6; max-width: 480px; margin: 0 auto;">
                                Thank you for reaching out to Premier Home Builders. We'll review your project details and follow up with you shortly.
                            </p>
    
                        </div>
                    `;
                } else {
                    throw new Error('Submission failed');
                }
            } catch (error) {
                alert("Something went wrong. Please try calling us at (646) 200-2841.");
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
}); // This marks the end of the DOMContentLoaded listener



document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Transition
    const navbar = document.getElementById('navbar');
    
    const handleScroll = () => {
        if (window.innerWidth >= 930 && window.scrollY > 50) {
            navbar.classList.add('scrolled');

        } else {
            navbar.classList.remove('scrolled');
        }
    };

    

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once on load in case page refreshes mid-scroll

    // 2. Hero Background Slideshow
    const slides = document.querySelectorAll('.hero-slideshow .slide');
    let currentSlide = 0;
    const slideInterval = 6000; // Change photo every 6 seconds

    if (slides.length > 1) {
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, slideInterval);
    }
});