let currentQuestionIndex = 0;
let userAnswers = [];
let isAnimating = false;

const quizData = [
    {
        question: "Qual é a sua abordagem preferida para resolver problemas?",
        options: [
            "Através da observação científica e experimentação",
            "Com criatividade e expressão artística",
            "Usando conhecimento clássico e filosofia",
            "Através de invenções e inovações técnicas"
        ]
    },
    {
        question: "O que mais te inspira no mundo?",
        options: [
            "A beleza da natureza e da forma humana",
            "Os mistérios do universo e das estrelas",
            "A harmonia e perfeição matemática",
            "A capacidade humana de criar e transformar"
        ]
    },
    {
        question: "Como você prefere passar seu tempo livre?",
        options: [
            "Estudando anatomia e dissecando",
            "Pintando ou esculpindo",
            "Lendo textos clássicos",
            "Inventando máquinas e mecanismos"
        ]
    },
    {
        question: "Qual seria seu projeto dos sonhos?",
        options: [
            "Mapear o corpo humano completamente",
            "Criar a obra de arte mais bela do mundo",
            "Escrever um tratado filosófico definitivo",
            "Construir uma máquina voadora"
        ]
    },
    {
        question: "Como você vê o papel do artista na sociedade?",
        options: [
            "Como um cientista que revela verdades",
            "Como um criador de beleza eterna",
            "Como um educador da humanidade",
            "Como um inovador que muda o mundo"
        ]
    }
];

const quizResults = {
    leonardo: {
        title: "Leonardo da Vinci",
        description: "Você é um gênio universal! Como Leonardo, você combina arte, ciência e invenção de forma única. Sua curiosidade insaciável e capacidade de ver conexões entre diferentes áreas do conhecimento fazem de você um verdadeiro renascentista.",
        traits: ["Curioso", "Inventivo", "Científico", "Artístico", "Visionário"],
        image: "upload/search_images/fynoJ7Avmkpe.jpg"
    },
    michelangelo: {
        title: "Michelangelo Buonarroti",
        description: "Você possui a paixão e intensidade de Michelangelo! Sua dedicação à perfeição artística e sua capacidade de transformar pedra em vida fazem de você um mestre da criação.",
        traits: ["Perfeccionista", "Apaixonado", "Determinado", "Poderoso", "Inspirador"],
        image: "upload/search_images/97bA7V07fMj7.jpg"
    },
    rafael: {
        title: "Rafael Sanzio",
        description: "Você tem a harmonia e elegância de Rafael! Sua busca pela beleza ideal e sua capacidade de criar obras equilibradas e serenas refletem sua natureza harmoniosa.",
        traits: ["Harmonioso", "Elegante", "Equilibrado", "Gracioso", "Refinado"],
        image: "upload/search_images/0Uddpaax0xPU.jpg"
    },
    galileu: {
        title: "Galileu Galilei",
        description: "Você possui o espírito científico de Galileu! Sua busca pela verdade através da observação e experimentação, mesmo contra a opinião estabelecida, mostra sua coragem intelectual.",
        traits: ["Observador", "Corajoso", "Lógico", "Revolucionário", "Questionador"],
        image: "upload/search_images/6uPMRwYktkU7.jpg"
    }
};

document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    setupNavigation();
    setupScrollAnimations();
    setupGalleryFilters();
    setupModals();
    setupQuiz();
    setupScienceCards();
    setupCounterAnimations();
    setupParticleAnimation();
    setupScrollEffects();
    setupFormValidation();
}

function setupNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const header = document.querySelector('.header');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                if (entry.target.classList.contains('timeline-event')) {
                    setTimeout(() => {
                        entry.target.style.transform = 'translateY(0) scale(1.02)';
                        setTimeout(() => {
                            entry.target.style.transform = 'translateY(0) scale(1)';
                        }, 200);
                    }, 100);
                }
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .timeline-event, .gallery-item, .comparison-card, .science-card, .legacy-item');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

function setupGalleryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {

            filterButtons.forEach(btn => btn.classList.remove('active'));

            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.classList.add('visible');
                    }, 100);
                } else {
                    item.classList.remove('visible');
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

function setupModals() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close');

    closeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            closeModal(modal.id);
        });
    });

    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                closeModal(activeModal.id);
            }
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function setupQuiz() {
    const quizStart = document.getElementById('quiz-start');
    const quizQuestions = document.getElementById('quiz-questions');
    const quizResult = document.getElementById('quiz-result');

    if (quizStart) {
        quizStart.classList.add('active');
    }
}

function startQuiz() {
    currentQuestionIndex = 0;
    userAnswers = [];
    
    const quizStart = document.getElementById('quiz-start');
    const quizQuestions = document.getElementById('quiz-questions');
    
    quizStart.classList.remove('active');
    quizQuestions.classList.add('active');
    
    showQuestion();
}

function showQuestion() {
    const questionData = quizData[currentQuestionIndex];
    const questionText = document.getElementById('question-text');
    const questionOptions = document.getElementById('question-options');
    const currentQuestionSpan = document.getElementById('current-question');
    const totalQuestionsSpan = document.getElementById('total-questions');
    const progressFill = document.querySelector('.progress-fill');
    const nextBtn = document.getElementById('next-btn');

    questionText.textContent = questionData.question;
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    totalQuestionsSpan.textContent = quizData.length;

    const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
    progressFill.style.width = progress + '%';

    questionOptions.innerHTML = '';

    questionData.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.addEventListener('click', () => selectOption(index, button));
        questionOptions.appendChild(button);
    });

    nextBtn.style.display = 'none';
}

function selectOption(optionIndex, buttonElement) {

    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });

    buttonElement.classList.add('selected');
    userAnswers[currentQuestionIndex] = optionIndex;

    const nextBtn = document.getElementById('next-btn');
    nextBtn.style.display = 'flex';
}

function nextQuestion() {
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const quizQuestions = document.getElementById('quiz-questions');
    const quizResult = document.getElementById('quiz-result');

    quizQuestions.classList.remove('active');
    quizResult.classList.add('active');

    const resultKey = calculateResult();
    const result = quizResults[resultKey];

    document.getElementById('result-img').src = result.image;
    document.getElementById('result-title').textContent = result.title;
    document.getElementById('result-description').textContent = result.description;

    const traitsContainer = document.getElementById('result-traits-list');
    traitsContainer.innerHTML = '';
    result.traits.forEach(trait => {
        const span = document.createElement('span');
        span.className = 'trait-tag';
        span.textContent = trait;
        traitsContainer.appendChild(span);
    });
}

function calculateResult() {

    const scores = {
        leonardo: 0,
        michelangelo: 0,
        rafael: 0,
        galileu: 0
    };

    userAnswers.forEach((answer, questionIndex) => {
        switch (questionIndex) {
            case 0: 
                if (answer === 0) scores.galileu++;
                else if (answer === 1) scores.michelangelo++;
                else if (answer === 2) scores.rafael++;
                else scores.leonardo++;
                break;
            case 1: 
                if (answer === 0) scores.michelangelo++;
                else if (answer === 1) scores.galileu++;
                else if (answer === 2) scores.rafael++;
                else scores.leonardo++;
                break;
            case 2: 
                if (answer === 0) scores.leonardo++;
                else if (answer === 1) scores.michelangelo++;
                else if (answer === 2) scores.rafael++;
                else scores.leonardo++;
                break;
            case 3: 
                if (answer === 0) scores.leonardo++;
                else if (answer === 1) scores.michelangelo++;
                else if (answer === 2) scores.rafael++;
                else scores.leonardo++;
                break;
            case 4: 
                if (answer === 0) scores.galileu++;
                else if (answer === 1) scores.michelangelo++;
                else if (answer === 2) scores.rafael++;
                else scores.leonardo++;
                break;
        }
    });

    return Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
}

function restartQuiz() {
    const quizResult = document.getElementById('quiz-result');
    const quizStart = document.getElementById('quiz-start');

    quizResult.classList.remove('active');
    quizStart.classList.add('active');

    currentQuestionIndex = 0;
    userAnswers = [];
}

function shareResult() {
    const resultTitle = document.getElementById('result-title').textContent;
    const text = `Descobri que sou como ${resultTitle} no Quiz do Renascimento! Faça o seu teste também.`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Quiz do Renascimento',
            text: text,
            url: window.location.href
        });
    } else {

        navigator.clipboard.writeText(text + ' ' + window.location.href).then(() => {
            alert('Resultado copiado para a área de transferência!');
        });
    }
}

function setupScienceCards() {
    const scienceCards = document.querySelectorAll('.science-card');

    scienceCards.forEach(card => {
        card.addEventListener('click', () => {

            scienceCards.forEach(otherCard => {
                if (otherCard !== card) {
                    otherCard.classList.remove('expanded');
                }
            });

            card.classList.toggle('expanded');
        });
    });
}

function expandCard(cardElement) {
    const scienceCards = document.querySelectorAll('.science-card');
    
    scienceCards.forEach(card => {
        if (card !== cardElement) {
            card.classList.remove('expanded');
        }
    });

    cardElement.classList.toggle('expanded');
}

function setupCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000; 
                const step = target / (duration / 16); 
                let current = 0;

                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current) + '+';
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + '+';
                    }
                };

                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function setupParticleAnimation() {
    const particles = document.querySelectorAll('.particle');
    
    particles.forEach((particle, index) => {

        particle.style.left = Math.random() * 100 + '%';
        
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        particle.style.animationDelay = Math.random() * 10 + 's';
        
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
    });
}


function setupScrollEffects() {
    let ticking = false;

    function updateScrollEffects() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-bg-image');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });

        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick);
}

function setupFormValidation() {
    const form = document.querySelector('.contact-form form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const inputs = form.querySelectorAll('input, textarea');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#dc3545';
                    input.style.animation = 'shake 0.5s ease-in-out';
                } else {
                    input.style.borderColor = '#d4af37';
                    input.style.animation = '';
                }
            });

            if (isValid) {

                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Enviado!';
                    submitBtn.style.background = '#28a745';
                    
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.background = '';
                        form.reset();
                    }, 2000);
                }, 1500);
            }
        });

        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim()) {
                    input.style.borderColor = '#d4af37';
                    input.style.animation = '';
                }
            });
        });
    }
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    const header = document.querySelector('.header');
    
    if (section) {
        const headerHeight = header.offsetHeight;
        const targetPosition = section.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}


const shakeKeyframes = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;


const style = document.createElement('style');
style.textContent = shakeKeyframes;
document.head.appendChild(style);


function respectsReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

if (respectsReducedMotion()) {
    document.documentElement.style.setProperty('--transition', 'none');
    document.documentElement.style.setProperty('--transition-slow', 'none');
    
    const particles = document.querySelector('.particles-container');
    if (particles) {
        particles.style.display = 'none';
    }
}

function optimizeForMobile() {
    if (window.innerWidth <= 768) {

        const animatedElements = document.querySelectorAll('.particle');
        animatedElements.forEach(el => {
            el.style.animationDuration = '10s';
        });
    }
}

window.addEventListener('load', optimizeForMobile);
window.addEventListener('resize', optimizeForMobile);

function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

document.addEventListener('DOMContentLoaded', setupLazyLoading);

function preloadCriticalResources() {
    const criticalImages = [
        'upload/search_images/yYBvoinJ5jUI.jpg',
        'upload/search_images/fynoJ7Avmkpe.jpg'
    ];

    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

preloadCriticalResources();

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registrado com sucesso:', registration);
            })
            .catch(registrationError => {
                console.log('Falha no registro do SW:', registrationError);
            });
    });
}

