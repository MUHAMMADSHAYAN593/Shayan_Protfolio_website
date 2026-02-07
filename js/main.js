document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. Navigation & Mobile Menu
    // ==========================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
    const sections = document.querySelectorAll('section');

    // Sticky Navbar on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });

        // Show/Hide Back to Top Button
        const backToTopBtn = document.getElementById('back-to-top');
        if (backToTopBtn) {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
    });

    // Mobile Menu Toggle
    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        // Animate hamburger lines
        const spans = hamburger.querySelectorAll('span');
        if (mobileMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    // Back to Top functionality
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================
    // 2. Typing Effect
    // ==========================================
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const text = typingText.textContent;
        typingText.textContent = '';
        typingText.classList.add('typing-cursor');

        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                typingText.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50); // Typing speed
            } else {
                setTimeout(() => {
                    typingText.classList.remove('typing-cursor'); // Remove cursor after finishing
                }, 1000);
            }
        }
        // Start typing after a delay
        setTimeout(typeWriter, 1000);
    }

    // ==========================================
    // 3. Dynamic Data Rendering
    // ==========================================

    // Render Projects
    const projectsGrid = document.getElementById('projects-grid');
    if (projectsGrid && typeof projects !== 'undefined') {
        const renderProjects = (filter = 'all') => {
            projectsGrid.innerHTML = '';

            const filteredProjects = filter === 'all'
                ? projects
                : projects.filter(p => {
                    const tagline = p.tags.join(' ').toLowerCase();
                    const title = p.title.toLowerCase();
                    // Simple logic to map filter categories to tags/titles
                    if (filter === 'web') return tagline.includes('react') || tagline.includes('html') || tagline.includes('next');
                    if (filter === 'ai') return tagline.includes('ai') || title.includes('ai') || title.includes('chat') || title.includes('map');
                    if (filter === 'design') return tagline.includes('css') || tagline.includes('gsap') || title.includes('clone') || title.includes('edit');
                    return true;
                });

            filteredProjects.forEach((project, index) => {
                const card = document.createElement('div');
                card.className = 'project-card animate fade-up';
                card.style.animationDelay = `${index * 0.1}s`;

                card.innerHTML = `
                    <div class="project-image">
                        <img src="${project.image}" alt="${project.title}" loading="lazy">
                    </div>
                    <div class="project-content">
                        <div class="project-tags">
                            ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                        </div>
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-desc">${project.description}</p>
                        <div class="project-links">
                            <a href="${project.liveLink}" class="link-btn" target="_blank">
                                Live Preview
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                            </a>
                        </div>
                    </div>
                `;
                projectsGrid.appendChild(card);
            });

            // Re-trigger animations for new elements
            observeAnimations();
        };

        // Initial Render
        renderProjects();

        // Project Filtering
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderProjects(btn.dataset.filter);
            });
        });
    }

    // Render Blogs
    const blogGrid = document.getElementById('blog-grid');
    if (blogGrid && typeof blogs !== 'undefined') {
        blogs.forEach((blog, index) => {
            const card = document.createElement('div');
            card.className = 'blog-card animate fade-up';
            card.style.animationDelay = `${index * 0.1}s`;

            card.innerHTML = `
                <div class="blog-card-inner">
                    <div class="blog-image">
                         <img src="${blog.thumbnail || 'https://placehold.co/600x400/1a1a1a/00ff00?text=Blog'}" alt="${blog.title}">
                    </div>
                    <div class="blog-content-preview">
                        <div class="blog-meta">
                            <span class="blog-category">${blog.tags[0]}</span>
                            <span>${blog.readTime}</span>
                        </div>
                        <h3 class="blog-title">${blog.title}</h3>
                        <p class="blog-excerpt">${blog.excerpt}</p>
                        <span class="hover-hint">Hover to read</span>
                    </div>
                    
                    <!-- Full Content Overlay -->
                    <div class="blog-full-overlay">
                        <div class="blog-full-content">
                            <h3>${blog.title}</h3>
                            <div class="blog-body">${blog.content}</div>
                        </div>
                    </div>
                </div>
            `;
            blogGrid.appendChild(card);
        });
    }

    // ==========================================
    // 4. Scroll Animations (Intersection Observer)
    // ==========================================
    function observeAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Only animate once
                }
            });
        }, observerOptions);

        document.querySelectorAll('.animate').forEach(el => {
            observer.observe(el);
        });
    }

    // Initial call
    observeAnimations();


    // ==========================================
    // 5. Contact Form Validation
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');

            // Simple validation
            if (name.value.trim() === '') {
                showError(name, 'Name is required');
                isValid = false;
            } else {
                clearError(name);
            }

            if (email.value.trim() === '' || !email.value.includes('@')) {
                showError(email, 'Valid email is required');
                isValid = false;
            } else {
                clearError(email);
            }

            if (message.value.trim() === '') {
                showError(message, 'Message is required');
                isValid = false;
            } else {
                clearError(message);
            }

            if (isValid) {
                const btn = contactForm.querySelector('button');
                const originalText = btn.innerHTML;
                btn.innerHTML = 'Sending...';
                btn.disabled = true;

                // Simulate sending
                setTimeout(() => {
                    btn.innerHTML = 'Message Sent!';
                    contactForm.reset();

                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.disabled = false;
                    }, 3000);
                }, 1500);
            }
        });
    }

    function showError(input, message) {
        const formGroup = input.parentElement;
        const errorSpan = formGroup.querySelector('.error-msg');
        if (errorSpan) errorSpan.textContent = message;
        input.style.borderColor = '#ff4444';
    }

    function clearError(input) {
        const formGroup = input.parentElement;
        const errorSpan = formGroup.querySelector('.error-msg');
        if (errorSpan) errorSpan.textContent = '';
        input.style.borderColor = 'rgba(255, 255, 255, 0.1)';
    }
});

// Helper to handle Blog Modal (simplified for now)
function openBlogModal(id) {
    console.log("Open blog:", id);
    // Future implementation: Logic to open a modal with full blog content
    if (typeof blogs !== 'undefined') {
        const blog = blogs.find(b => b.id === id);
        if (blog) {
            alert(`Read full article: ${blog.title}\n\n(This would open a modal with the full content in the final version)`);
        }
    }
}
