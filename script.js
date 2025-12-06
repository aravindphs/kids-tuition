// Mobile Navigation Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });
}

// Close mobile nav when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        if (mobileToggle) mobileToggle.classList.remove('active');
    });
});

// Preloader Removal (Clean up if any remnants exist)
// We already removed HTML/CSS, this is just a safety no-op or cleanup if needed.

// Intersection Observer for Scroll Animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

// Observe all elements with animation classes
document.querySelectorAll('.fade-in-up, .fade-in-on-scroll').forEach(el => {
    observer.observe(el);
});

// Add simple parallax effect to floating shapes
window.addEventListener('mousemove', (e) => {
    const shapes = document.querySelectorAll('.floating-shape');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 20;
        shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});

// Chatbot Logic
const chatToggle = document.querySelector('.chat-toggle');
const chatWindow = document.querySelector('.chat-window');
const chatClose = document.querySelector('.chat-close');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const chatBody = document.querySelector('.chat-body');

// Toggle Chat
function toggleChat() {
    chatWindow.classList.toggle('active');
}

if (chatToggle) {
    chatToggle.addEventListener('click', toggleChat);
    chatClose.addEventListener('click', toggleChat);
}

// Auto-popup after 5 seconds
// Auto-popup after 8 seconds (User Request)
setTimeout(() => {
    if (chatWindow && !chatWindow.classList.contains('active')) {
        toggleChat();
    }
}, 8000);

// Send Message Logic
function addMessage(text, isUser = false) {
    const div = document.createElement('div');
    div.classList.add('message');
    div.classList.add(isUser ? 'user-message' : 'bot-message');
    div.innerHTML = text; // innerHTML to allow breaks/links
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function handleUserMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, true);
    chatInput.value = '';

    // Bot Response Logic (Simulated Delay)
    setTimeout(() => {
        const response = getBotResponse(text);
        addMessage(response, false);
    }, 600);
}

if (sendBtn) {
    sendBtn.addEventListener('click', handleUserMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserMessage();
    });
}

// Global function for suggestions
window.sendSuggestion = function (text) {
    addMessage(text, true);
    setTimeout(() => {
        const response = getBotResponse(text);
        addMessage(response, false);
    }, 600);
};

// Knowledge Base for Proficiency & Pricing
function getBotResponse(input) {
    const lowerInput = input.toLowerCase();

    // Proficiency / Levels
    if (lowerInput.includes('level') || lowerInput.includes('beginner') || lowerInput.includes('intermediate') || lowerInput.includes('prof')) {
        return "We have 3 levels: <strong>Beginner</strong> (Foundation), <strong>Intermediate</strong> (Fluency), and <strong>Professional</strong> (Public Speaking). We assign levels after a free assessment! 📊";
    }

    // Assessment / Demo
    if (lowerInput.includes('demo') || lowerInput.includes('trial') || lowerInput.includes('assess') || lowerInput.includes('free')) {
        return "Yes! Book a <strong>FREE Demo & Assessment</strong>. We analyze your child's current English level and suggest the perfect course. 📝";
    }

    // Pricing / Fees
    // Pricing / Fees
    if (lowerInput.includes('fee') || lowerInput.includes('price') || lowerInput.includes('cost')) {
        return "Our fee structure is personalized based on your child's assessment level. Please book a <strong>FREE Demo</strong> to get a custom quote! 💰";
    }

    // Mode (Group vs 1-on-1)
    if (lowerInput.includes('group') || lowerInput.includes('one') || lowerInput.includes('1-on-1') || lowerInput.includes('1 on 1')) {
        return "<strong>Group:</strong> Fun social learning with peers.<br><strong>1-on-1:</strong> Dedicated personal attention and faster pace. ⏳";
    }

    // Syllabus / Subject
    if (lowerInput.includes('syllabus') || lowerInput.includes('what') || lowerInput.includes('subject')) {
        return "We focus purely on <strong>English Mastery</strong> via our 3-level proficiency system! 📚";
    }

    // Greeting
    if (lowerInput.includes('hi') || lowerInput.includes('hello')) {
        return "Hi there! 👋 Ask me about our <strong>Levels</strong>, <strong>Pricing</strong>, or book a <strong>Demo</strong>!";
    }


    return "That's a great question! Please book a free assessment call so we can guide you better. 📞";
}

// Testimonials Carousel
const track = document.querySelector('.testimonial-track');
if (track) {
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.next-btn');
    const prevButton = document.querySelector('.prev-btn');
    const dotsNav = document.querySelector('.carousel-nav');
    const dots = Array.from(dotsNav.children);

    const slideWidth = slides[0].getBoundingClientRect().width;

    // Arrange slides next to one another
    const setSlidePosition = (slide, index) => {
        slide.style.left = slideWidth * index + 'px';
    };
    // Note: We are using flexbox so 'left' isn't determining position, 'transform' on track does.
    // However, for a simple flex slider, we just need to translate the track.

    const moveToSlide = (track, currentSlide, targetSlide) => {
        // Find index of target slide
        const targetIndex = slides.findIndex(slide => slide === targetSlide);
        track.style.transform = 'translateX(-' + (targetIndex * 100) + '%)';

        currentSlide.classList.remove('current-slide');
        targetSlide.classList.add('current-slide');
    };

    const updateDots = (currentDot, targetDot) => {
        currentDot.classList.remove('current-slide');
        targetDot.classList.add('current-slide');
    }

    // Next Button
    nextButton.addEventListener('click', e => {
        const currentSlide = track.querySelector('.current-slide');
        const nextSlide = currentSlide.nextElementSibling || slides[0]; // Loop back
        const currentDot = dotsNav.querySelector('.current-slide');
        const nextDot = currentDot.nextElementSibling || dots[0];

        moveToSlide(track, currentSlide, nextSlide);
        updateDots(currentDot, nextDot);
    });

    // Prev Button
    prevButton.addEventListener('click', e => {
        const currentSlide = track.querySelector('.current-slide');
        const prevSlide = currentSlide.previousElementSibling || slides[slides.length - 1]; // Loop to end
        const currentDot = dotsNav.querySelector('.current-slide');
        const prevDot = currentDot.previousElementSibling || dots[dots.length - 1];

        moveToSlide(track, currentSlide, prevSlide);
        updateDots(currentDot, prevDot);
    });

    // Dots
    dotsNav.addEventListener('click', e => {
        const targetDot = e.target.closest('button');
        if (!targetDot) return;

        const currentSlide = track.querySelector('.current-slide');
        const currentDot = dotsNav.querySelector('.current-slide');
        const targetIndex = dots.findIndex(dot => dot === targetDot);
        const targetSlide = slides[targetIndex];

        moveToSlide(track, currentSlide, targetSlide);
        updateDots(currentDot, targetDot);
    });

    // Auto-play
    setInterval(() => {
        const currentSlide = track.querySelector('.current-slide');
        const nextSlide = currentSlide.nextElementSibling || slides[0];
        const currentDot = dotsNav.querySelector('.current-slide');
        const nextDot = currentDot.nextElementSibling || dots[0];
        moveToSlide(track, currentSlide, nextSlide);
        updateDots(currentDot, nextDot);
    }, 5000);
}

// FAQ Accordion
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        question.classList.toggle('active');
        const answer = question.nextElementSibling;

        if (question.classList.contains('active')) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
        } else {
            answer.style.maxHeight = 0;
        }
    });
});

// Confetti Logic
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Assuming successful submission for demo
        // Send Email via EmailJS
        // Replace SERVICE_ID and TEMPLATE_ID with actual values from EmailJS dashboard
        const serviceID = "service_bv4etv6";
        const templateID = "template_925bfq4";

        // Collect form data
        const params = {
            parent_name: contactForm.querySelector('input[type="text"]').value,
            phone_number: contactForm.querySelector('input[type="tel"]').value,
            mode: contactForm.querySelectorAll('select')[0].value,
            level: contactForm.querySelectorAll('select')[1].value
        };

        emailjs.send(serviceID, templateID, params)
            .then(res => {
                console.log("Email sent successfully!", res.status, res.text);
                // Trigger Confetti and success UI only after successful send (or simulating it)
                confetti();
                const btn = contactForm.querySelector('button');
                const originalText = btn.textContent;
                btn.textContent = "Booked! 🎉";
                btn.style.backgroundColor = "var(--accent-green)";

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = "";
                    contactForm.reset();
                }, 3000);
            })
            .catch(err => {
                console.error("Failed to send email:", err);
                alert("Failed to allow email. Please check console or try again.");
            });


    });
}

function confetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    // Create canvas
    const canvas = document.createElement('canvas');
    canvas.id = 'confetti-canvas';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#FFD23F', '#54DEFD', '#FF6B6B', '#6BCB77'];
    const particles = [];

    for (let i = 0; i < 200; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 10 + 5,
            speed: Math.random() * 5 + 2,
            angle: Math.random() * 360,
            spin: Math.random() < 0.5 ? 1 : -1
        });
    }

    function animate() {
        if (Date.now() > end) {
            canvas.remove();
            return;
        }

        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.y += p.speed;
            p.angle += p.spin;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();

            if (p.y > canvas.height) {
                p.y = -20;
                p.x = Math.random() * canvas.width;
            }
        });
    }

    animate();


    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Sticky Header & Back to Top Logic
const header = document.querySelector('header');
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    // Header
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Back to Top
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 3D Tilt Effect for Cards
const cards = document.querySelectorAll('.class-card, .feature-item, .timeline-item');

cards.forEach(card => {
    card.classList.add('tilt-card'); // Add CSS class for transition

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg rotation
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// Playful Tangles Background
const bgCanvas = document.getElementById('background-canvas');
if (bgCanvas) {
    const ctx = bgCanvas.getContext('2d');
    let width, height;
    let particles = [];

    // Configuration
    const particleCount = 40;
    const connectionDistance = 200;

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        bgCanvas.width = width;
        bgCanvas.height = height;
    }

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.5; // Slow drift
            this.vy = (Math.random() - 0.5) * 0.5;
            this.size = Math.random() * 3 + 2;
            this.color = this.getRandomColor();
        }

        getRandomColor() {
            const colors = ['rgba(255, 210, 63, 0.5)', 'rgba(84, 222, 253, 0.5)', 'rgba(255, 107, 107, 0.5)', 'rgba(107, 203, 119, 0.5)'];
            return colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Bounce off edges
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }

    function init() {
        resize();
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Draw connections
        particles.forEach((a, index) => {
            for (let i = index + 1; i < particles.length; i++) {
                const b = particles[i];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(200, 200, 200, ${1 - distance / connectionDistance})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }
        });

        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', init);
    init();
    animate();
}

// ---------------------------------------------------------
// Interactive Level Quiz Logic
// ---------------------------------------------------------
const quizQuestions = [
    {
        question: "1. Which one is a Noun (Name of a thing)?",
        options: ["Run 🏃", "Happy 😊", "Apple 🍎", "Quickly ⚡"],
        correct: 2 // Index
    },
    {
        question: "2. Fill in the blank: She ____ playing football.",
        options: ["is", "are", "am", "be"],
        correct: 0
    },
    {
        question: "3. Choose the opposite of 'Big':",
        options: ["Huge", "Small", "Tall", "Giant"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;

window.startQuiz = function () {
    document.getElementById('quiz-start').classList.remove('active');
    loadQuestion();
    document.getElementById('quiz-question').classList.add('active');
};

function loadQuestion() {
    const qContainer = document.getElementById('quiz-question');
    const q = quizQuestions[currentQuestion];

    let html = `
        <div class="quiz-question-text">${q.question}</div>
        <div class="quiz-options">
    `;

    q.options.forEach((opt, index) => {
        html += `<button class="quiz-btn" onclick="checkAnswer(${index})">${opt}</button>`;
    });

    html += `</div>`;
    qContainer.innerHTML = html;
}

window.checkAnswer = function (selectedIndex) {
    if (selectedIndex === quizQuestions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        // Feedback animation could go here
        loadQuestion();
    } else {
        showResult();
    }
};

function showResult() {
    document.getElementById('quiz-question').classList.remove('active');
    const rContainer = document.getElementById('quiz-result');
    rContainer.classList.add('active');

    let level = "";
    let message = "";
    let tag = "";

    if (score === 3) {
        level = "Professional";
        message = "Wow! You are an English Wizard! 🧙‍♂️";
        tag = "professional";
    } else if (score === 2) {
        level = "Intermediate";
        message = "Great job! You are getting really good! 🌟";
        tag = "intermediate";
    } else {
        level = "Beginner";
        message = "Good start! Let's learn more together! 🌱";
        tag = "beginner";
    }

    rContainer.innerHTML = `
        <div class="quiz-icon">🏆</div>
        <div class="quiz-result-score">${score}/3</div>
        <h3>${message}</h3>
        <p>We recommend the <strong>${level}</strong> Level for you.</p>
        <button class="btn-primary" onclick="bookLevel('${tag}')">Book ${level} Class</button>
        <button class="btn-secondary" onclick="restartQuiz()" style="margin-top:10px;">Play Again</button>
    `;
}

window.bookLevel = function (levelValue) {
    // Scroll to contact form
    const contactSection = document.getElementById('contact');
    contactSection.scrollIntoView({ behavior: 'smooth' });

    // Select the level in the dropdown (assuming it's the second select)
    const levelSelect = document.querySelectorAll('select')[1];
    levelSelect.value = levelValue;

    // Optional: Highlight the form
    contactSection.classList.add('highlight-form');
    setTimeout(() => contactSection.classList.remove('highlight-form'), 2000);
};

window.restartQuiz = function () {
    currentQuestion = 0;
    score = 0;
    document.getElementById('quiz-result').classList.remove('active');
    document.getElementById('quiz-start').classList.add('active');
};

// ---------------------------------------------------------
// Social Proof Toasts (TN & Kerala Focused)
// ---------------------------------------------------------
const toastNames = ["Aditi", "Vihaan", "Arjun", "Riya", "Karthik", "Lakshmi", "Rahul", "Ananya", "Aarav", "Meera"];
const toastCities = ["Chennai", "Coimbatore", "Madurai", "Trichy", "Salem", "Kochi", "Trivandrum", "Kozhikode", "Thrissur", "Tirunelveli"];
const toastActions = ["booked a Free Demo", "enrolled in Grade 4", "joined the Beginner Class", "started their journey"];

function showToast() {
    const container = document.getElementById('toast-container');

    // Random Data
    const name = toastNames[Math.floor(Math.random() * toastNames.length)];
    const city = toastCities[Math.floor(Math.random() * toastCities.length)];
    const action = toastActions[Math.floor(Math.random() * toastActions.length)];

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <div class="toast-avatar">🎓</div>
        <div class="toast-content">
            <p><strong>${name}</strong> from <strong>${city}</strong></p>
            <p>just ${action}!</p>
            <span>Just now</span>
        </div>
    `;

    container.appendChild(toast);

    // Remove after 5 seconds
    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 500); // Wait for slideOut animation
    }, 5000);
}

// Start Toast Loop (First one after 10s, then random intervals)
setTimeout(showToast, 10000); // Initial delay
setInterval(() => {
    // Random interval between 20-40 seconds
    const randomDelay = Math.random() * 20000;
    setTimeout(showToast, randomDelay);
}, 25000); // Base interval

