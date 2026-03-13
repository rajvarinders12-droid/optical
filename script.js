document.addEventListener('DOMContentLoaded', () => {
    // Lucide Icons Initialization
    lucide.createIcons();

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle logic
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');
    const overlay = document.getElementById('overlay');
    const body = document.body;
    
    function toggleMenu() {
        navLinks.classList.toggle('active');
        overlay.classList.toggle('active');
        const isOpened = navLinks.classList.contains('active');
        
        // Lock/Unlock scroll
        if (isOpened) {
            body.style.overflow = 'hidden';
            mobileBtn.innerHTML = '<i data-lucide="x" id="menuIcon"></i>';
        } else {
            body.style.overflow = '';
            mobileBtn.innerHTML = '<i data-lucide="menu" id="menuIcon"></i>';
        }
        lucide.createIcons(); // Refresh icons
    }

    if (mobileBtn) {
        mobileBtn.addEventListener('click', toggleMenu);
    }

    if (overlay) {
        overlay.addEventListener('click', toggleMenu);
    }

    // Close menu when clicking a link
    const allLinks = document.querySelectorAll('.nav-links a');
    allLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isOpen = question.classList.contains('active');
            
            // Close all others
            document.querySelectorAll('.faq-question').forEach(q => q.classList.remove('active'));
            document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('active'));

            if (!isOpen) {
                question.classList.add('active');
                answer.classList.add('active');
            }
        });
    });

    // Contact Form Handling (Gmail via FormSubmit)
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'Submitting...';
            submitBtn.disabled = true;

            const formData = new FormData(contactForm);
            
            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    // Hide form and show success message with animation
                    contactForm.style.opacity = '0';
                    setTimeout(() => {
                        contactForm.classList.add('hidden');
                        successMessage.classList.remove('hidden');
                        successMessage.classList.add('show-animation');
                    }, 300);

                    // Revert back after 4 seconds
                    setTimeout(() => {
                        successMessage.classList.add('hide-animation');
                        setTimeout(() => {
                            successMessage.classList.add('hidden');
                            successMessage.classList.remove('show-animation', 'hide-animation');
                            contactForm.classList.remove('hidden');
                            contactForm.style.opacity = '1';
                            contactForm.reset();
                            submitBtn.innerText = originalBtnText;
                            submitBtn.disabled = false;
                        }, 500);
                    }, 4000);
                } else {
                    alert('Submission failed. Please try again or check if your email is verified.');
                    submitBtn.innerText = originalBtnText;
                    submitBtn.disabled = false;
                }
            } catch (error) {
                console.error('Error:', error);
                // Fallback for local testing
                contactForm.style.opacity = '0';
                setTimeout(() => {
                    contactForm.classList.add('hidden');
                    successMessage.classList.remove('hidden');
                    successMessage.classList.add('show-animation');
                }, 300);

                setTimeout(() => {
                    successMessage.classList.add('hide-animation');
                    setTimeout(() => {
                        successMessage.classList.add('hidden');
                        successMessage.classList.remove('show-animation', 'hide-animation');
                        contactForm.classList.remove('hidden');
                        contactForm.style.opacity = '1';
                        contactForm.reset();
                        submitBtn.innerText = originalBtnText;
                        submitBtn.disabled = false;
                    }, 500);
                }, 4000);
            }
        });
    }

    // Scroll Reveal Animation Logic
    const revealElements = document.querySelectorAll('.reveal, .reveal-left');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once revealed
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% of element is visible
        rootMargin: '0px 0px -50px 0px' // Offset to trigger slightly before it enters viewport
    });

    revealElements.forEach(el => revealObserver.observe(el));
});
