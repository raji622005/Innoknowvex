document.addEventListener('DOMContentLoaded', function() {
    // --- 1. Smooth Scrolling and Active Link Highlight ---
    const navLinks = document.querySelectorAll('.nav-link.smooth-scroll, a.smooth-scroll');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const hash = this.getAttribute('href');
            if (hash.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(hash);
                if (targetElement) {
                    // Smooth scroll to the target element
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                    
                    // Manually collapse the navbar on mobile after clicking a link
                    const navbarCollapse = document.getElementById('navbarNav');
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) {
                        bsCollapse.hide();
                    }
                }
            }
        });
    });

    // The Bootstrap Scrollspy handles the active link highlighting.
    // Ensure the `body` tag has `data-bs-spy="scroll"` and `data-bs-target="#main-navbar"`.


    // --- 2. Lightbox (Gallery Modal) Functionality ---
    const imageModal = document.getElementById('imageModal');
    if (imageModal) {
        imageModal.addEventListener('show.bs.modal', function (event) {
            // Button that triggered the modal
            const button = event.relatedTarget;
            // Extract info from data-bs-* attributes
            const imageSrc = button.getAttribute('data-img-src');
            const imageAlt = button.getAttribute('data-img-alt');

            // Update the modal's content.
            const lightboxImage = imageModal.querySelector('#lightbox-image');
            const lightboxCaption = imageModal.querySelector('#lightbox-caption');
            
            lightboxImage.src = imageSrc;
            lightboxImage.alt = imageAlt;
            lightboxCaption.textContent = imageAlt;
        });
    }

    // --- 3. Contact/Booking Form Validation (JS) ---
    const form = document.getElementById('booking-form');
    const formMessage = document.getElementById('form-message');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        event.stopPropagation();
        
        // Custom validation check
        let isValid = true;

        // Check all required and custom-validated fields
        const requiredFields = form.querySelectorAll('[required], [minlength], [maxlength], [type="email"], [type="number"]');

        requiredFields.forEach(input => {
            if (!input.checkValidity()) {
                input.classList.add('is-invalid');
                isValid = false;
            } else {
                input.classList.remove('is-invalid');
            }
        });

        // Specific email format validation (optional, as pattern in HTML handles this)
        const emailInput = document.getElementById('bookingEmail');
        const emailRegex = /^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/i;
        if (emailInput && !emailRegex.test(emailInput.value)) {
            emailInput.classList.add('is-invalid');
            isValid = false;
        }

        if (isValid) {
            // Form is valid, handle submission (e.g., via AJAX, or show success message)
            form.classList.remove('was-validated'); // Reset for visual feedback
            form.reset();
            formMessage.textContent = 'Thank you! Your reservation request has been sent. We will confirm shortly.';
            formMessage.className = 'mt-3 text-center alert alert-success d-block';
            
            // Hide message after a few seconds
            setTimeout(() => {
                formMessage.classList.add('d-none');
                formMessage.classList.remove('alert-success');
            }, 5000);

        } else {
            // Show all invalid fields (already done by the loop above)
            formMessage.textContent = 'Please correct the highlighted errors and try again.';
            formMessage.className = 'mt-3 text-center alert alert-danger d-block';
        }
    }, false);


    // --- 4. Optional Stretch Goal: "Today's Special" Badge (JS) ---
    const specialBadge = document.getElementById('special-badge-1');
    const date = new Date();
    const dayOfWeek = date.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday

    // Let's make the special run every Monday and Wednesday (1 and 3)
    if (specialBadge) {
        if (dayOfWeek === 1 || dayOfWeek === 3) {
            specialBadge.style.display = 'block'; // Show the badge
        } else {
            specialBadge.style.display = 'none'; // Hide the badge
        }
    }


    // --- 5. Optional Stretch Goal: Dark Mode Toggle ---
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;
    const icon = darkModeToggle.querySelector('i');
    const darkTheme = 'dark-mode';

    // Function to set the mode
    function setDarkMode(isDark) {
        if (isDark) {
            body.classList.add(darkTheme);
            icon.classList.remove('bi-moon-fill');
            icon.classList.add('bi-sun-fill');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove(darkTheme);
            icon.classList.remove('bi-sun-fill');
            icon.classList.add('bi-moon-fill');
            localStorage.setItem('theme', 'light');
        }
    }

    // Check localStorage on load (Persists theme)
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark') {
        setDarkMode(true);
    } else {
        setDarkMode(false); // Default to light mode if nothing is set or set to 'light'
    }

    // Toggle event listener
    darkModeToggle.addEventListener('click', () => {
        const isDark = body.classList.contains(darkTheme);
        setDarkMode(!isDark);
    });

});