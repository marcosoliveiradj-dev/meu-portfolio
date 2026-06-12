document.addEventListener('DOMContentLoaded', function() {
    // Parallax scroll effect
    const parallaxLayers = document.querySelectorAll('.parallax-layer');
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        
        parallaxLayers.forEach(layer => {
            const speed = layer.classList.contains('parallax-layer-deep') ? 0.3 :
                         layer.classList.contains('parallax-layer-mid') ? 0.2 : 0.1;
            
            const yPos = -(scrolled * speed);
            layer.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
    }

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        navbar.classList.toggle('scrolled', window.pageYOffset > 50);
        updateParallax();
    });

    // Mobile menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            const isOpen = navLinks.style.display === 'flex';
            navLinks.style.display = isOpen ? 'none' : 'flex';
            navLinks.style.cssText = isOpen ? '' : `
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: rgba(3, 7, 18, 0.98);
                flex-direction: column;
                padding: 20px;
                gap: 20px;
                border-top: 1px solid rgba(255,255,255,0.1);
            `;
        });
    }

    // Portfolio filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            
            portfolioItems.forEach(item => {
                const category = item.dataset.category;
                const shouldShow = filter === 'all' || category === filter;
                
                item.style.opacity = shouldShow ? '1' : '0.3';
                item.style.transform = shouldShow ? 'scale(1)' : 'scale(0.95)';
                item.style.pointerEvents = shouldShow ? 'auto' : 'none';
            });
        });
    });

    // Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = lightbox.querySelector('.lightbox-image');
    const lightboxCategory = lightbox.querySelector('.lightbox-category');
    const lightboxTitle = lightbox.querySelector('.lightbox-title');
    const lightboxDesc = lightbox.querySelector('.lightbox-desc');
    const lightboxClose = lightbox.querySelector('.lightbox-close');

    document.querySelectorAll('.portfolio-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const item = this.closest('.portfolio-item');
            const overlay = item.querySelector('.portfolio-overlay');
            const img = item.querySelector('.portfolio-image img');
            
            if (img) {
                lightboxImage.style.backgroundImage = `url(${img.src})`;
            }
            lightboxCategory.textContent = overlay.querySelector('.portfolio-category').textContent;
            lightboxTitle.textContent = overlay.querySelector('h3').textContent;
            lightboxDesc.textContent = overlay.querySelector('p').textContent;
            
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    lightboxClose.addEventListener('click', function() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    });

    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // FAQ accordion
    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });

    // Button ripple effect
    document.querySelectorAll('.cta-button, .secondary-button, .portfolio-btn, .template-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.portfolio-item, .template-card, .service-card, .stat-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
        observer.observe(el);
    });

    // Add visible class styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            from { transform: scale(0); opacity: 1; }
            to { transform: scale(4); opacity: 0; }
        }
        
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .portfolio-item:nth-child(2) { transition-delay: 0.1s; }
        .portfolio-item:nth-child(3) { transition-delay: 0.2s; }
        .portfolio-item:nth-child(4) { transition-delay: 0.1s; }
        .portfolio-item:nth-child(5) { transition-delay: 0.2s; }
        .portfolio-item:nth-child(6) { transition-delay: 0.3s; }
        
        .template-card:nth-child(2) { transition-delay: 0.15s; }
        .template-card:nth-child(3) { transition-delay: 0.3s; }
        .template-card:nth-child(4) { transition-delay: 0.1s; }
        .template-card:nth-child(5) { transition-delay: 0.2s; }
        .template-card:nth-child(6) { transition-delay: 0.3s; }
        
        .service-card:nth-child(2) { transition-delay: 0.1s; }
        .service-card:nth-child(3) { transition-delay: 0.2s; }
        .service-card:nth-child(4) { transition-delay: 0.1s; }
        .service-card:nth-child(5) { transition-delay: 0.2s; }
        .service-card:nth-child(6) { transition-delay: 0.3s; }
        
        .stat-item:nth-child(2) { transition-delay: 0.1s; }
        .stat-item:nth-child(3) { transition-delay: 0.2s; }
        .stat-item:nth-child(4) { transition-delay: 0.3s; }
    `;
    document.head.appendChild(style);

    // Counter animation
    function animateCounter(element, target, suffix = '') {
        let current = 0;
        const increment = target / 60;
        const stepTime = 2000 / 60;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + suffix;
            }
        }, stepTime);
    }

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const text = entry.target.textContent;
                
                if (text.includes('150+')) {
                    animateCounter(entry.target, 150, '+');
                } else if (text.includes('80+')) {
                    animateCounter(entry.target, 80, '+');
                } else if (text === '5') {
                    animateCounter(entry.target, 5, '');
                } else if (text === '12') {
                    animateCounter(entry.target, 12, '');
                }
                
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number').forEach(stat => statsObserver.observe(stat));

    // Mouse parallax on hero
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { width, height } = hero.getBoundingClientRect();
            const x = (clientX / width - 0.5) * 20;
            const y = (clientY / height - 0.5) * 20;
            
            document.querySelectorAll('.parallax-layer-front').forEach(layer => {
                layer.style.transform = `translate(${x}px, ${y}px)`;
            });
        });
    }

    // Form submission
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const btn = this.querySelector('button');
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> Mensagem Enviada!';
            btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            
            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
                this.reset();
            }, 2500);
        });
    }

    updateParallax();
});
