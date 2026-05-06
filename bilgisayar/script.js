document.addEventListener('DOMContentLoaded', function() {
    // Sidebar toggle functionality
    const menuToggle = document.getElementById('menuToggle');
    const closeButtons = document.querySelectorAll('.close-btn');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    document.body.appendChild(overlay);

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.add('active');
            overlay.classList.add('active');
            menuToggle.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    function closeSidebar() {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        if (menuToggle) {
            menuToggle.classList.remove('active');
        }
        document.body.style.overflow = '';
    }

    closeButtons.forEach(button => {
        button.addEventListener('click', closeSidebar);
    });
    
    overlay.addEventListener('click', closeSidebar);

    // Submenu toggle functionality
    const submenuItems = document.querySelectorAll('.has-submenu');
    
    submenuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (e.target === this.querySelector('a') || e.target === this) {
                e.preventDefault();
                this.classList.toggle('active');
                
                // Close other open submenus
                submenuItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
            }
        });
    });

    // Video slider functionality
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevSlide = document.querySelector('.prev-slide');
    const nextSlide = document.querySelector('.next-slide');
    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds
    let slideTimer;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Handle circular navigation
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }
        
        slides[currentSlide].classList.add('active');
        if (dots.length) {
            dots[currentSlide].classList.add('active');
        }
    }

    function nextSlideHandler() {
        showSlide(currentSlide + 1);
        resetSlideTimer();
    }

    function prevSlideHandler() {
        showSlide(currentSlide - 1);
        resetSlideTimer();
    }

    function resetSlideTimer() {
        clearInterval(slideTimer);
        slideTimer = setInterval(nextSlideHandler, slideInterval);
    }

    // Initialize slider if slides exist
    if (slides.length) {
        resetSlideTimer();
        
        // Add event listeners for manual navigation
        if (prevSlide && nextSlide) {
            nextSlide.addEventListener('click', nextSlideHandler);
            prevSlide.addEventListener('click', prevSlideHandler);
        }
        
        // Add event listeners for dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                resetSlideTimer();
            });
        });
    }

    // Animation for feature cards
    const animateElements = document.querySelectorAll('.animate');
    
    function checkIfInView() {
        const windowHeight = window.innerHeight;
        const windowTopPosition = window.scrollY;
        const windowBottomPosition = windowTopPosition + windowHeight;
        
        animateElements.forEach(element => {
            const elementHeight = element.offsetHeight;
            const elementTopPosition = element.offsetTop;
            const elementBottomPosition = elementTopPosition + elementHeight;
            
            // Check if element is in viewport
            if (
                (elementBottomPosition >= windowTopPosition && elementTopPosition <= windowBottomPosition) ||
                (elementTopPosition <= windowBottomPosition && elementBottomPosition >= windowTopPosition)
            ) {
                element.classList.add('show');
            }
        });
    }
    
    // Run on page load
    checkIfInView();
    
    // Run on scroll
    window.addEventListener('scroll', checkIfInView);

    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersStarted = false;
    
    function startCounters() {
        if (countersStarted) return;
        
        const statsSection = document.querySelector('.stats');
        if (!statsSection) return;
        
        const statsSectionTop = statsSection.offsetTop;
        const statsSectionHeight = statsSection.offsetHeight;
        const windowHeight = window.innerHeight;
        const scrollY = window.scrollY;
        
        // Check if stats section is in view
        if (scrollY > statsSectionTop - windowHeight + statsSectionHeight / 2) {
            countersStarted = true;
            
            statNumbers.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000; // 2 seconds
                const step = Math.ceil(target / (duration / 20)); // Update every 20ms
                
                let current = 0;
                const counterInterval = setInterval(() => {
                    current += step;
                    if (current > target) {
                        current = target;
                        clearInterval(counterInterval);
                    }
                    counter.textContent = current;
                }, 20);
                
                counter.style.animation = 'countUp 0.5s forwards';
            });
        }
    }
    
    // Check counters on scroll
    window.addEventListener('scroll', startCounters);
    // Also check on page load in case stats section is already in view
    startCounters();

    // Tab functionality for news filtering
    const tabButtons = document.querySelectorAll('.tab-button');
    const newsCards = document.querySelectorAll('.news-card');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.textContent.trim();
            
            // Show/hide cards based on selected category
            newsCards.forEach(card => {
                const newsCategory = card.querySelector('.news-category');
                if (newsCategory) {
                    const cardCategory = newsCategory.textContent.trim();
                    if (category === 'Tümü' || category === cardCategory) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });

    // Language switch functionality
    const langSwitches = document.querySelectorAll('.lang-switch a');
    langSwitches.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // Remove active class from all links
            langSwitches.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
            
            const lang = this.textContent.trim();
            
            // Handle language switch
            if (lang === 'TR') {
                window.location.href = 'index.html';
            } else if (lang === 'EN') {
                window.location.href = 'index_en.html';
            } else if (lang === 'AR') {
                window.location.href = 'index_ar.html';
            }
        });
    });

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or submenu toggle
            if (href === '#' || this.parentNode.classList.contains('has-submenu')) {
                return;
            }
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                // Close sidebar if open
                closeSidebar();
                
                // Scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 100, // Offset for header
                    behavior: 'smooth'
                });
            }
        });
    });
});