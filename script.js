// ===== Quiz Fragen Datenbank (15 Fragen) =====
const quizDatabase = [
    {
        question: "In welcher Höhe liegt Machu Picchu?",
        answers: [
            "2.430 Meter über dem Meeresspiegel",
            "3.500 Meter über dem Meeresspiegel",
            "1.200 Meter über dem Meeresspiegel",
            "4.800 Meter über dem Meeresspiegel"
        ],
        correct: 0,
        explanation: "Machu Picchu liegt auf einer Höhe von 2.430 Metern über dem Meeresspiegel in den peruanischen Anden. Diese Höhe bot den Inka strategische Vorteile und ein angenehmes Klima."
    },
    {
        question: "Wann wurde Machu Picchu ungefähr erbaut?",
        answers: [
            "Um 1200 n. Chr.",
            "Um 1450 n. Chr.",
            "Um 1600 n. Chr.",
            "Um 1000 n. Chr."
        ],
        correct: 1,
        explanation: "Machu Picchu wurde um 1450 n. Chr. unter der Herrschaft des Inka-Kaisers Pachacútec erbaut. Die Stadt wurde vermutlich als königlicher Rückzugsort und heilige Stätte genutzt."
    },
    {
        question: "Was war das Mit'a-System der Inka?",
        answers: [
            "Ein religiöses Opferritual",
            "Ein System der Gemeinschaftsarbeit und Steuerpflicht",
            "Eine Art Schrift mit Knotenschnüren",
            "Ein astronomischer Kalender"
        ],
        correct: 1,
        explanation: "Das Mit'a-System war ein System der Gemeinschaftsarbeit, bei dem alle Bewohner verpflichtet waren, einen Teil ihrer Zeit für öffentliche Arbeiten wie den Bau von Terrassen, Tempeln oder Straßen zu leisten."
    },
    {
        question: "Welches Getränk war bei den Inka besonders beliebt?",
        answers: [
            "Kaffee",
            "Wein aus Trauben",
            "Chicha (fermentiertes Maisgetränk)",
            "Kakao"
        ],
        correct: 2,
        explanation: "Chicha war das traditionelle Getränk der Inka. Es wurde aus fermentiertem Mais hergestellt und spielte sowohl im Alltag als auch bei religiösen Zeremonien eine wichtige Rolle."
    },
    {
        question: "Was waren Quipus?",
        answers: [
            "Religiöse Opfergaben",
            "Knotenschnüre zur Aufzeichnung von Informationen",
            "Spezielle Terrassen für den Maisanbau",
            "Waffen der Inka-Krieger"
        ],
        correct: 1,
        explanation: "Quipus waren komplexe Knotenschnüre, die die Inka zur Aufzeichnung von Zahlen, Daten und möglicherweise sogar Geschichten verwendeten. Sie dienten als Informationssystem, da die Inka keine Schrift hatten."
    },
    {
        question: "Welcher Gott war der wichtigste im Inka-Glauben?",
        answers: [
            "Viracocha (Schöpfergott)",
            "Inti (Sonnengott)",
            "Pachamama (Erdmutter)",
            "Mama Quilla (Mondgöttin)"
        ],
        correct: 1,
        explanation: "Inti, der Sonnengott, war die zentrale Gottheit der Inka. Der Inka-Kaiser galt als direkter Nachfahre von Inti, was seine absolute Macht legitimierte."
    },
    {
        question: "Wie viele verschiedene Kartoffelsorten kannten die Inka ungefähr?",
        answers: [
            "Etwa 20 Sorten",
            "Etwa 50 Sorten",
            "Über 200 Sorten",
            "Etwa 100 Sorten"
        ],
        correct: 2,
        explanation: "Die Inka kultivierten über 200 verschiedene Kartoffelsorten! Sie passten die verschiedenen Sorten an unterschiedliche Höhenlagen und Klimabedingungen an."
    },
    {
        question: "Was war der Intihuatana-Stein?",
        answers: [
            "Ein Opferaltar",
            "Ein astronomischer Kalender und heiliger Ort",
            "Ein Grenzstein",
            "Ein Thron des Inka-Kaisers"
        ],
        correct: 1,
        explanation: "Der Intihuatana (was 'Ort, an dem die Sonne angebunden wird' bedeutet) war ein präzise geformter Stein, der als astronomische Uhr und Kalender diente."
    },
    {
        question: "Wer entdeckte Machu Picchu 1911 für die westliche Welt wieder?",
        answers: [
            "Francisco Pizarro",
            "Alexander von Humboldt",
            "Hiram Bingham",
            "Charles Darwin"
        ],
        correct: 2,
        explanation: "Der amerikanische Archäologe Hiram Bingham machte Machu Picchu 1911 der westlichen Welt bekannt. Allerdings lebten lokale Bauern schon vorher in der Nähe der Ruinen."
    },
    {
        question: "Welches Material war für die Inka wertvoller als Gold?",
        answers: [
            "Silber",
            "Edelsteine",
            "Textilien aus feiner Wolle",
            "Keramik"
        ],
        correct: 2,
        explanation: "Textilien aus feiner Alpaka- und Vikunjawolle waren für die Inka wertvoller als Gold! Feine Stoffe dienten als Währung, Geschenke und Statussymbole."
    },
    {
        question: "Wie bauten die Inka ihre Steinmauern ohne Mörtel?",
        answers: [
            "Sie nutzten eine geheime Klebepaste",
            "Sie schliffen die Steine so präzise, dass sie perfekt ineinander passten",
            "Sie verwendeten Metallklammern",
            "Sie nutzten Holzkeile"
        ],
        correct: 1,
        explanation: "Die Inka waren Meister der Steinbearbeitung. Sie schliffen massive Granitblöcke so präzise, dass keine Messerklinge zwischen die Fugen passt – ohne Mörtel!"
    },
    {
        question: "Was waren Andenes?",
        answers: [
            "Religiöse Priester",
            "Landwirtschaftliche Terrassen",
            "Inka-Krieger",
            "Zeremonielle Tänze"
        ],
        correct: 1,
        explanation: "Andenes waren die ausgeklügelten landwirtschaftlichen Terrassen der Inka. Sie verhinderten Erosion und ermöglichten den Anbau verschiedener Pflanzen auf unterschiedlichen Höhen."
    },
    {
        question: "Wie viele Menschen lebten schätzungsweise in Machu Picchu?",
        answers: [
            "50-100 Menschen",
            "300-1.000 Menschen",
            "5.000-10.000 Menschen",
            "Über 20.000 Menschen"
        ],
        correct: 1,
        explanation: "Archäologen schätzen, dass in Machu Picchu zwischen 300 und 1.000 Menschen lebten. Es war eher ein königlicher Rückzugsort als eine große Stadt."
    },
    {
        question: "Welches Tier wurde von den Inka NICHT als Nutztier gehalten?",
        answers: [
            "Lama",
            "Alpaka",
            "Meerschweinchen (Cuy)",
            "Pferd"
        ],
        correct: 3,
        explanation: "Pferde gab es in Südamerika vor der Ankunft der Spanier nicht! Die Inka nutzten Lamas als Lasttiere, Alpakas für Wolle, und Meerschweinchen als Nahrungsquelle."
    },
    {
        question: "In welchem Jahr wurde Machu Picchu zum UNESCO-Weltkulturerbe erklärt?",
        answers: [
            "1972",
            "1983",
            "1995",
            "2001"
        ],
        correct: 1,
        explanation: "Machu Picchu wurde 1983 von der UNESCO zum Weltkulturerbe erklärt. Es ist heute eine der meistbesuchten archäologischen Stätten der Welt."
    }
];

// ===== Quiz Variablen =====
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answered = false;

// ===== DOM Elemente =====
const quizStartScreen = document.getElementById('quiz-start');
const quizGameScreen = document.getElementById('quiz-game');
const quizResultScreen = document.getElementById('quiz-result');
const startQuizBtn = document.getElementById('start-quiz-btn');
const nextQuestionBtn = document.getElementById('next-question-btn');
const retryQuizBtn = document.getElementById('retry-quiz-btn');
const backToStartBtn = document.getElementById('back-to-start-btn');

// ===== Navigation =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open
            const navMenu = document.getElementById('nav-menu');
            if (navMenu) {
                navMenu.classList.remove('active');
            }
        }
    });
});

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const navMenu = document.getElementById('nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// ===== Navbar Scroll Effect =====
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.background = 'rgba(92, 74, 51, 0.98)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.background = 'rgba(92, 74, 51, 0.95)';
    }
    
    lastScroll = currentScroll;
});

// ===== Counter Animation for Stats =====
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Animate stats when they come into view
const observerOptions = {
    threshold: 0.5
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ===== Interaktive Karte =====
const mapHotspots = document.querySelectorAll('.map-hotspot');
const locationInfos = document.querySelectorAll('.location-info');

mapHotspots.forEach(hotspot => {
    hotspot.addEventListener('click', () => {
        const location = hotspot.getAttribute('data-location');
        
        // Alle Infos ausblenden
        locationInfos.forEach(info => info.classList.remove('active'));
        
        // Gewählte Info anzeigen
        const targetInfo = document.getElementById(`info-${location}`);
        if (targetInfo) {
            targetInfo.classList.add('active');
        }
        
        // Visuelles Feedback
        mapHotspots.forEach(h => {
            const marker = h.querySelector('.hotspot-marker');
            if (marker) marker.style.transform = '';
        });
        const marker = hotspot.querySelector('.hotspot-marker');
        if (marker) marker.style.transform = 'scale(1.3)';
    });
});

// ===== Quiz Funktionen =====

function selectRandomQuestions() {
    const shuffled = [...quizDatabase].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 7);
}

function startQuiz() {
    currentQuestions = selectRandomQuestions();
    currentQuestionIndex = 0;
    score = 0;
    answered = false;
    
    quizStartScreen.style.display = 'none';
    quizGameScreen.style.display = 'block';
    quizResultScreen.style.display = 'none';
    
    showQuestion();
}

function showQuestion() {
    answered = false;
    const question = currentQuestions[currentQuestionIndex];
    
    // Progress aktualisieren
    document.getElementById('current-question').textContent = currentQuestionIndex + 1;
    document.getElementById('total-questions').textContent = currentQuestions.length;
    const progressPercent = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = progressPercent + '%';
    
    // Frage anzeigen
    document.getElementById('question-text').textContent = question.question;
    
    // Antworten anzeigen
    const answersContainer = document.getElementById('answers-container');
    answersContainer.innerHTML = '';
    
    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.addEventListener('click', () => selectAnswer(index));
        answersContainer.appendChild(button);
    });
    
    // Feedback verstecken
    document.getElementById('feedback-container').style.display = 'none';
}

function selectAnswer(selectedIndex) {
    if (answered) return;
    
    answered = true;
    const question = currentQuestions[currentQuestionIndex];
    const answerButtons = document.querySelectorAll('.answer-btn');
    
    // Buttons deaktivieren
    answerButtons.forEach(btn => btn.classList.add('disabled'));
    
    // Richtige und falsche Antwort markieren
    answerButtons[question.correct].classList.add('correct');
    
    if (selectedIndex === question.correct) {
        score++;
        showFeedback(true, question.explanation);
    } else {
        answerButtons[selectedIndex].classList.add('incorrect');
        showFeedback(false, question.explanation);
    }
}

function showFeedback(isCorrect, explanation) {
    const feedbackContainer = document.getElementById('feedback-container');
    const feedbackIcon = document.getElementById('feedback-icon');
    const feedbackText = document.getElementById('feedback-text');
    const feedbackExplanation = document.getElementById('feedback-explanation');
    
    if (isCorrect) {
        feedbackIcon.textContent = '✅';
        feedbackText.textContent = 'Richtig!';
        feedbackText.style.color = 'var(--success-green)';
    } else {
        feedbackIcon.textContent = '❌';
        feedbackText.textContent = 'Leider falsch';
        feedbackText.style.color = 'var(--error-red)';
    }
    
    feedbackExplanation.textContent = explanation;
    feedbackContainer.style.display = 'block';
    
    // Button Text anpassen
    if (currentQuestionIndex < currentQuestions.length - 1) {
        nextQuestionBtn.textContent = 'Nächste Frage →';
    } else {
        nextQuestionBtn.textContent = 'Ergebnis anzeigen 🏆';
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizGameScreen.style.display = 'none';
    quizResultScreen.style.display = 'block';
    
    const resultIcon = document.getElementById('result-icon');
    const resultTitle = document.getElementById('result-title');
    const resultScore = document.getElementById('result-score');
    const resultMessage = document.getElementById('result-message');
    const resultBadge = document.getElementById('result-badge');
    
    resultScore.textContent = score;
    
    // Bewertung basierend auf Punktzahl
    const percentage = (score / currentQuestions.length) * 100;
    
    if (percentage === 100) {
        resultIcon.textContent = '🏆';
        resultTitle.textContent = 'Perfekt!';
        resultBadge.textContent = '🥇';
        resultMessage.textContent = 'Unglaublich! Du hast alle Fragen richtig beantwortet. Du bist ein wahrer Inka-Experte! Die Menschen in Machu Picchu wären stolz auf dein Wissen über ihre Kultur und ihren Alltag.';
    } else if (percentage >= 85) {
        resultIcon.textContent = '🌟';
        resultTitle.textContent = 'Hervorragend!';
        resultBadge.textContent = '🥈';
        resultMessage.textContent = 'Fantastisch! Du kennst dich sehr gut mit dem Leben in Machu Picchu aus. Dein Wissen über die Inka-Kultur ist beeindruckend. Nur noch ein paar Details, und du bist ein echter Experte!';
    } else if (percentage >= 70) {
        resultIcon.textContent = '👍';
        resultTitle.textContent = 'Sehr gut!';
        resultBadge.textContent = '🥉';
        resultMessage.textContent = 'Gut gemacht! Du hast ein solides Verständnis vom Alltag in Machu Picchu. Mit etwas mehr Vertiefung wirst du bald alle Geheimnisse der Inka kennen.';
    } else if (percentage >= 50) {
        resultIcon.textContent = '📚';
        resultTitle.textContent = 'Guter Start!';
        resultBadge.textContent = '⭐';
        resultMessage.textContent = 'Nicht schlecht! Du hast schon einiges über Machu Picchu gelernt. Lies dir die Informationen noch einmal durch und versuche es erneut – du wirst dich sicher verbessern!';
    } else {
        resultIcon.textContent = '🏔️';
        resultTitle.textContent = 'Noch viel zu entdecken!';
        resultBadge.textContent = '🌱';
        resultMessage.textContent = 'Der Weg zum Inka-Experten ist noch weit, aber jede Reise beginnt mit dem ersten Schritt! Nimm dir Zeit, die Webseite zu erkunden, und versuche das Quiz dann noch einmal. Die Geheimnisse von Machu Picchu warten auf dich!';
    }
}

function resetQuiz() {
    quizStartScreen.style.display = 'block';
    quizGameScreen.style.display = 'none';
    quizResultScreen.style.display = 'none';
}

// ===== Event Listeners =====
if (startQuizBtn) startQuizBtn.addEventListener('click', startQuiz);
if (nextQuestionBtn) nextQuestionBtn.addEventListener('click', nextQuestion);
if (retryQuizBtn) retryQuizBtn.addEventListener('click', startQuiz);
if (backToStartBtn) backToStartBtn.addEventListener('click', resetQuiz);

// ===== Scroll Animationen =====
const scrollObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, scrollObserverOptions);

// Elemente für Animation vorbereiten
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.alltag-card-enhanced, .gallery-item-enhanced, .fact-card, .knowledge-card, .history-item, .timeline-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        scrollObserver.observe(el);
    });
});

// ===== Parallax Effect für Hero =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.5;
        hero.style.transform = `translateY(${parallax}px)`;
    }
});

// ===== Card Hover Effects =====
document.querySelectorAll('.card-interactive').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// ===== Console Log =====
console.log('%c🏛️ Machu Picchu - Interaktive Webseite geladen! ', 'background: #c9a961; color: #5c4a33; font-size: 20px; padding: 10px;');
console.log(`✅ Quiz-Datenbank: ${quizDatabase.length} Fragen`);
console.log('✅ Alle Funktionen sind bereit.');
console.log('✅ Erstellt von: Edwin Alexander Paucar');
console.log('✅ IDAF-Projekt 2025');