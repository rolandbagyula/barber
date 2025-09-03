document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Sticky header on scroll
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Gallery data with before/after pairs - Professional barber transformations
    const galleryImages = [
        {
            before: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            after: 'https://images.unsplash.com/photo-1599351430140-c70f0250bd70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Classic Cut & Style'
        },
        {
            before: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            after: 'https://images.unsplash.com/photo-1599351430140-c70f0250bd70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Beard Trim & Shape'
        },
        {
            before: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            after: 'https://images.unsplash.com/photo-1599351430140-c70f0250bd70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Hot Towel Shave'
        },
        {
            before: 'https://images.unsplash.com/photo-1605980776566-0486c3ac7617?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            after: 'https://images.unsplash.com/photo-1599351430140-c70f0250bd70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Deluxe Grooming'
        },
        {
            before: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            after: 'https://images.unsplash.com/photo-1599351430140-c70f0250bd70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Signature Style'
        },
        {
            before: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            after: 'https://images.unsplash.com/photo-1599351430140-c70f0250bd70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            title: 'Complete Makeover'
        }
    ];

    // Populate gallery with before/after comparison
    const galleryGrid = document.querySelector('.gallery-grid');
    if (galleryGrid) {
        galleryImages.forEach((item, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.setAttribute('data-index', index);
            galleryItem.innerHTML = `
                <div class="before-after-container">
                    <div class="before">
                        <img src="${item.before}" alt="Before ${item.title}">
                        <span>Before</span>
                    </div>
                    <div class="after">
                        <img src="${item.after}" alt="After ${item.title}">
                        <span>After</span>
                    </div>
                    <div class="slider">
                        <div class="slider-button"></div>
                    </div>
                </div>
                <div class="gallery-overlay">
                    <h4>${item.title}</h4>
                    <p>Click and drag to see the transformation</p>
                </div>
            `;
            galleryGrid.appendChild(galleryItem);
        });

        // Initialize before/after sliders
        document.querySelectorAll('.before-after-container').forEach(container => {
            const slider = container.querySelector('.slider');
            const before = container.querySelector('.before');
            let isDragging = false;

            const moveSlider = (e) => {
                if (!isDragging) return;
                
                const containerRect = container.getBoundingClientRect();
                const x = e.pageX - containerRect.left;
                let position = (x / containerRect.width) * 100;
                
                // Keep position within bounds
                position = Math.max(0, Math.min(100, position));
                
                before.style.width = `${position}%`;
                slider.style.left = `calc(${position}% - 15px)`;
            };

            slider.addEventListener('mousedown', () => {
                isDragging = true;
                document.body.style.cursor = 'col-resize';
            });

            document.addEventListener('mouseup', () => {
                isDragging = false;
                document.body.style.cursor = '';
            });

            document.addEventListener('mousemove', moveSlider);

            // Touch support
            slider.addEventListener('touchstart', () => {
                isDragging = true;
            });

            document.addEventListener('touchend', () => {
                isDragging = false;
            });

            container.addEventListener('touchmove', (e) => {
                if (!isDragging) return;
                e.preventDefault();
                const touch = e.touches[0];
                const containerRect = container.getBoundingClientRect();
                const x = touch.clientX - containerRect.left;
                let position = (x / containerRect.width) * 100;
                
                // Keep position within bounds
                position = Math.max(0, Math.min(100, position));
                
                before.style.width = `${position}%`;
                slider.style.left = `calc(${position}% - 15px)`;
            });
        });
    }

    // Enhanced Testimonials data with professional barber shop clients
    const testimonials = [
        {
            name: 'Robert T.',
            role: 'Regular Client',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            rating: 5,
            text: "The precision and care taken with every cut is exceptional. My go-to spot for maintaining a sharp, professional look.",
            date: '1 week ago'
        },
        {
            name: 'Marcus J.',
            role: 'First Time Client',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            rating: 5,
            text: "Incredible attention to detail! The barber took the time to understand exactly what I wanted and delivered beyond my expectations.",
            date: '2 days ago'
        },
        {
            name: 'Sarah C.',
            role: 'New Client',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            rating: 5,
            text: 'Took my husband here for his birthday. The staff was incredibly friendly and the service was top-notch. He loved his new look!',
            date: '5 days ago'
        },
        {
            name: 'James G.',
            role: 'Monthly Client',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            rating: 5,
            text: 'The best fade in the city! I\'ve tried many places but none compare to the precision and care I get here. Worth every penny.',
            date: '1 day ago'
        },
        {
            name: 'Daniel K.',
            role: 'Business Professional',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
            rating: 5,
            text: 'Consistently perfect fades and clean lines. The atmosphere is welcoming and the service is always top-notch.',
            date: '3 days ago'
        }
    ];

    // Populate testimonials with enhanced layout
    const testimonialsSlider = document.querySelector('.testimonials-slider');
    if (testimonialsSlider) {
        // Clear any existing content
        testimonialsSlider.innerHTML = '';
        
        // Create testimonial container with navigation
        const testimonialContainer = document.createElement('div');
        testimonialContainer.className = 'testimonial-container';
        
        // Add testimonial cards
        testimonials.forEach(testimonial => {
            const ratingStars = '★'.repeat(testimonial.rating);
            const testimonialElement = document.createElement('div');
            testimonialElement.className = 'testimonial-card';
            testimonialElement.innerHTML = `
                <div class="testimonial-content">
                    <div class="quote-icon">"</div>
                    <p>${testimonial.content}</p>
                    <div class="testimonial-rating">
                        ${ratingStars}
                    </div>
                </div>
                <div class="testimonial-author">
                    <div class="author-image">
                        <img src="${testimonial.image}" alt="${testimonial.name}">
                    </div>
                    <div class="author-info">
                        <h4>${testimonial.name}</h4>
                        <p class="role">${testimonial.role}</p>
                        <p class="date">${testimonial.date}</p>
                    </div>
                </div>
            `;
            testimonialContainer.appendChild(testimonialElement);
        });
        
        // Add navigation arrows with proper structure
        const prevArrow = document.createElement('button');
        prevArrow.className = 'testimonial-nav prev';
        prevArrow.setAttribute('aria-label', 'Previous testimonial');
        prevArrow.innerHTML = '<i class="fas fa-chevron-left"></i>';
        
        const nextArrow = document.createElement('button');
        nextArrow.className = 'testimonial-nav next';
        nextArrow.setAttribute('aria-label', 'Next testimonial');
        nextArrow.innerHTML = '<i class="fas fa-chevron-right"></i>';
        
        // Add dots navigation
        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'testimonial-dots';
        dotsContainer.setAttribute('role', 'tablist');
        
        // Add everything to the slider
        testimonialsSlider.appendChild(prevArrow);
        testimonialsSlider.appendChild(testimonialContainer);
        testimonialsSlider.appendChild(nextArrow);
        testimonialsSlider.appendChild(dotsContainer);
        
        // Initialize testimonial slider
        const cards = document.querySelectorAll('.testimonial-card');
        const dots = [];
        let currentTestimonial = 0;
        
        // Create dots with proper ARIA attributes
        cards.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = 'dot' + (index === 0 ? ' active' : '');
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-label', `Go to testimonial ${index + 1}`);
            dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
            dot.addEventListener('click', () => goToTestimonial(index));
            dotsContainer.appendChild(dot);
            dots.push(dot);
        });
        
        // Show initial testimonial
        showTestimonial(0);
        
        // Navigation functions
        function showTestimonial(index) {
            cards.forEach((card, i) => {
                card.style.display = i === index ? 'block' : 'none';
                card.style.animation = index > currentTestimonial ? 'slideInRight 0.5s ease' : 'slideInLeft 0.5s ease';
            });
            
            // Update active dot
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
            
            currentTestimonial = index;
        }
        
        function nextTestimonial() {
            let newIndex = (currentTestimonial + 1) % cards.length;
            showTestimonial(newIndex);
        }
        
        function prevTestimonial() {
            let newIndex = (currentTestimonial - 1 + cards.length) % cards.length;
            showTestimonial(newIndex);
        }
        
        function goToTestimonial(index) {
            showTestimonial(index);
        }
        
        // Event listeners
        nextArrow.addEventListener('click', nextTestimonial);
        prevArrow.addEventListener('click', prevTestimonial);
        
        // Auto-rotate testimonials
        let slideInterval = setInterval(nextTestimonial, 5000);
        
        // Pause on hover
        testimonialContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        testimonialContainer.addEventListener('mouseleave', () => {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextTestimonial, 5000);
        });
        
        // Touch support for mobile
        let touchStartX = 0;
        let touchEndX = 0;
        
        testimonialContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, false);
        
        testimonialContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, false);
        
        function handleSwipe() {
            const difference = touchStartX - touchEndX;
            if (Math.abs(difference) > 50) { // Minimum swipe distance
                if (difference > 0) {
                    nextTestimonial();
                } else {
                    prevTestimonial();
                }
            }
        }
    }

    // Form submission
    const bookingForm = document.getElementById('bookingForm');
    const formMessage = document.getElementById('form-message');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const service = document.getElementById('service').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            
            if (!name || !email || !phone || !service || !date || !time) {
                showFormMessage('Please fill in all required fields.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showFormMessage('Please enter a valid email address.', 'error');
                return;
            }
            
            // In a real application, you would send this data to a server here
            // For this example, we'll just show a success message
            showFormMessage('Your appointment has been booked successfully! We\'ll contact you shortly to confirm.', 'success');
            
            // Reset form
            bookingForm.reset();
            
            // Clear success message after 5 seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        });
    }
    
    function showFormMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
        formMessage.style.display = 'block';
    }
    
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Set minimum date for booking (today)
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    // Set working hours for time input (9 AM - 8 PM)
    const timeInput = document.getElementById('time');
    if (timeInput) {
        timeInput.addEventListener('focus', function() {
            this.setAttribute('min', '09:00');
            this.setAttribute('max', '20:00');
        });
    }

    // Add animation on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.service-card, .gallery-item, .testimonial-card, .contact-item, .map');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animation
    document.addEventListener('DOMContentLoaded', () => {
        const elements = document.querySelectorAll('.service-card, .gallery-item, .testimonial-card, .contact-item, .map');
        elements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
        
        // Trigger initial animation
        setTimeout(animateOnScroll, 300);
    });
    
    // Listen for scroll events
    window.addEventListener('scroll', animateOnScroll);

    // Add active class to current section in navigation
    const sections = document.querySelectorAll('section');
    const navLinkItems = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinkItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});
