// Custom Cursor Logic
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;
    
    // Slight delay for the outline for a smooth trailing effect
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Menu Icon Toggle for Mobile
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// Scroll Sections Active Link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    const top = window.scrollY;
    const header = document.querySelector('.header');
    
    // Toggle scrolled class for header
    if (top > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    sections.forEach(sec => {
        const offset = sec.offsetTop - 150;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        }
    });

    // Remove menu toggle when scrolling
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

// Typing Effect
const roles = ["Web Developer", "App Developer", "Software Engineer", "AI Expert"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingTextElement = document.querySelector('.typing-text');

function typeEffect() {
    if (!typingTextElement) return;
    
    const currentRole = roles[roleIndex];
    
    if(isDeleting) {
        typingTextElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTextElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = 100;
    if(isDeleting) typeSpeed /= 2;
    
    if(!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if(isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }
    
    setTimeout(typeEffect, typeSpeed);
}

// Scroll Reveal Animations using IntersectionObserver
const revealElements = document.querySelectorAll('.hidden');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('show');
            // Animate internal elements if it's a section
            const innerElements = entry.target.querySelectorAll('.fade-in, .slide-up');
            innerElements.forEach(el => el.classList.add('show'));
            observer.unobserve(entry.target);
            
            // Trigger counters if this is the counters section
            if(entry.target.id === 'counters') {
                animateCounters();
            }
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

// Number Counter Animation
const counters = document.querySelectorAll('.number');
let countersAnimated = false;

function animateCounters() {
    if(countersAnimated) return;
    countersAnimated = true;
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if(current < target) {
                counter.innerText = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = target + (target > 50 ? '+' : '');
            }
        };
        updateCounter();
    });
}

// 3D Tilt Effect on Hover (Vanilla JS)
const tiltCards = document.querySelectorAll('.tilt-card');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
        const rotateY = ((x - centerX) / centerX) * 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        card.style.transition = 'none';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
        card.style.transition = 'transform 0.5s ease';
    });
});

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeEffect, 1000);
    // Force show hero section on load
    const hero = document.getElementById('home');
    if(hero) {
        hero.classList.add('show');
        hero.querySelectorAll('.fade-in, .slide-up').forEach(el => el.classList.add('show'));
    }
});

// --- Service Modal Logic --- //
const serviceData = {
    web: {
        title: "Web Development",
        icon: "bx-window-alt",
        desc: "I build blazing fast, ultra-secure, and highly scalable websites tailored for your specific business needs. From sleek corporate landing pages to complex web applications.",
        features: [
            "Custom Premium UI/UX Design",
            "SEO Optimized for Google Ranking",
            "Blazing Fast Loading Speeds",
            "Responsive across all devices",
            "High-End Security Implementation"
        ]
    },
    app: {
        title: "App Development",
        icon: "bx-mobile",
        desc: "Transform your ideas into seamless mobile experiences. I develop cross-platform mobile apps that feel 100% native on both iOS and Android platforms.",
        features: [
            "Cross-Platform (iOS & Android)",
            "Intuitive UI & Smooth Animations",
            "Push Notifications Setup",
            "Offline Mode Capabilities",
            "App Store & Play Store Deployment"
        ]
    },
    ai: {
        title: "AI Development",
        icon: "bx-brain",
        desc: "Leverage the power of Artificial Intelligence to automate your workflows, analyze data, and provide 24/7 intelligent customer support.",
        features: [
            "Custom Chatbot Development",
            "OpenAI API Integrations",
            "Predictive Data Analytics",
            "Automated Workflows",
            "Machine Learning Models"
        ]
    },
    ecommerce: {
        title: "E-Commerce",
        icon: "bx-shopping-bag",
        desc: "Launch your dream online store. I create high-converting e-commerce platforms that are easy to manage and designed to maximize your sales.",
        features: [
            "Premium Storefront Design",
            "Secure Payment Gateway Integration",
            "Advanced Inventory Management",
            "Automated Order Tracking",
            "Abandoned Cart Recovery"
        ]
    },
    software: {
        title: "Custom Software",
        icon: "bx-code-block",
        desc: "Bespoke software solutions built to streamline and automate your business. I create scalable enterprise applications tailored perfectly to your unique workflows.",
        features: [
            "Full-Stack Custom Architecture",
            "Enterprise API Development",
            "Secure Database Design",
            "Cloud Infrastructure & Deployment",
            "Continuous Support & Maintenance"
        ]
    }
};

const serviceModal = document.getElementById('serviceModal');
const modalIcon = document.getElementById('modalIcon');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalFeatures = document.getElementById('modalFeatures');

window.openModal = function(serviceKey) {
    const data = serviceData[serviceKey];
    if(!data) return;
    
    // Populate data
    modalIcon.className = `bx ${data.icon}`;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    
    modalFeatures.innerHTML = '';
    data.features.forEach(feature => {
        modalFeatures.innerHTML += `<li><i class='bx bx-check-circle'></i> ${feature}</li>`;
    });
    
    // Show Modal
    serviceModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
};

window.closeModal = function() {
    serviceModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
};

// Close modal when clicking outside of the content
window.addEventListener('click', (e) => {
    if (e.target === serviceModal) {
        closeModal();
    }
});

// --- Chat UI Animation (Mobile Mockup) --- //
const chatBody = document.getElementById('chatBody');
const chatSequence = [
    { sender: 'user', text: 'Hey Mozzam! What kind of services do you offer? 🚀' },
    { sender: 'bot', text: 'Hi! 👋 I offer a full range of premium digital services to help your business grow.' },
    { sender: 'user', text: 'That sounds great! Can you design and build my website?' },
    { sender: 'bot', text: 'Absolutely! I specialize in stunning Web Design, Web Development, and engaging UI/UX. 💻' },
    { sender: 'user', text: 'Do you also build mobile apps?' },
    { sender: 'bot', text: 'Yes! I build powerful mobile apps and integrate cutting-edge AI features into them. 🤖' },
    { sender: 'user', text: 'What about marketing and graphics?' },
    { sender: 'bot', text: 'I have you covered! I provide expert SEO, Digital Marketing, and high-end Graphics Design. 🎨' },
    { sender: 'user', text: 'Awesome! Let’s build something together.' },
    { sender: 'bot', text: 'I am ready when you are! Let’s create next-gen solutions. ✨' }
];

let currentChatIndex = 0;
let isChatAnimated = false;

function addTypingIndicator() {
    const div = document.createElement('div');
    div.className = 'chat-bubble bot typing';
    div.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
    return div;
}

function playChatSequence() {
    if (currentChatIndex >= chatSequence.length || !chatBody) return;

    const message = chatSequence[currentChatIndex];
    
    if (message.sender === 'user') {
        setTimeout(() => {
            const div = document.createElement('div');
            div.className = `chat-bubble user`;
            div.textContent = message.text;
            chatBody.appendChild(div);
            chatBody.scrollTop = chatBody.scrollHeight;
            
            currentChatIndex++;
            playChatSequence();
        }, 800);
    } else {
        setTimeout(() => {
            const typingIndicator = addTypingIndicator();
            
            setTimeout(() => {
                typingIndicator.remove();
                const div = document.createElement('div');
                div.className = `chat-bubble bot`;
                div.textContent = message.text;
                chatBody.appendChild(div);
                chatBody.scrollTop = chatBody.scrollHeight;
                
                currentChatIndex++;
                playChatSequence();
            }, 1200); // simulated typing time
        }, 500);
    }
}

// Start chat animation when About section is visible
const aboutSection = document.getElementById('about');
if(aboutSection && chatBody) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting && !isChatAnimated) {
                isChatAnimated = true;
                setTimeout(playChatSequence, 1000);
            }
        });
    }, { threshold: 0.5 });
    observer.observe(aboutSection);
}

// --- Glowing Timeline Scroll Animation --- //
const timelineSection = document.querySelector('.timeline');
const timelineProgress = document.getElementById('timelineProgress');

if (timelineSection && timelineProgress) {
    window.addEventListener('scroll', () => {
        // Calculate how far the user has scrolled into the timeline section
        const scrollPosition = window.scrollY;
        const timelineTop = timelineSection.offsetTop - 300; // offset to start animation early
        const timelineHeight = timelineSection.offsetHeight;
        
        if (scrollPosition > timelineTop) {
            let progress = ((scrollPosition - timelineTop) / timelineHeight) * 100;
            // Cap progress between 0 and 100
            progress = Math.max(0, Math.min(progress, 100));
            timelineProgress.style.height = `${progress}%`;
        } else {
            timelineProgress.style.height = '0%';
        }
    });
}

// --- Particle Background Animation --- //
const canvas = document.getElementById('bg-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray;

    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
        update() {
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }
            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    function init() {
        particlesArray = [];
        let numberOfParticles = (canvas.height * canvas.width) / 12000;
        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 2) + 0.5;
            let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
            let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
            let directionX = (Math.random() * 0.4) - 0.2;
            let directionY = (Math.random() * 0.4) - 0.2;
            let color = 'rgba(0, 230, 255, 0.4)';
            
            particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
        }
    }

    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
    }

    window.addEventListener('resize', () => {
        canvas.width = innerWidth;
        canvas.height = innerHeight;
        init();
    });

    init();
    animate();
}

