// ====================================
// BOT IA DISCORD - WEBSITE JAVASCRIPT
// ====================================

document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    // Initialiser toutes les fonctionnalités
    initCursor();
    initNavigation();
    initTabsSystem();
    initScrollEffects();
    initInviteButtons();
    initAnimations();
    
    console.log('🤖 Site web Bot IA Discord initialisé avec succès !');
}

// ====================================
// CURSEUR PERSONNALISÉ
// ====================================

function initCursor() {
    const cursor = document.getElementById('cursor-follower');
    if (!cursor) return;
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    // Suivre le mouvement de la souris
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Animation fluide du curseur
    function updateCursor() {
        const deltaX = mouseX - cursorX;
        const deltaY = mouseY - cursorY;
        
        cursorX += deltaX * 0.1;
        cursorY += deltaY * 0.1;
        
        cursor.style.transform = `translate(${cursorX - 10}px, ${cursorY - 10}px)`;
        requestAnimationFrame(updateCursor);
    }
    
    updateCursor();
    
    // Effets au hover sur les éléments interactifs
    const interactiveElements = document.querySelectorAll('a, button, .btn, .tab-btn, .model-card, .feature-card');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform += ' scale(1.5)';
            cursor.style.background = 'var(--gradient-secondary)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = cursor.style.transform.replace(' scale(1.5)', '');
            cursor.style.background = 'var(--gradient-primary)';
        });
    });
}

// ====================================
// NAVIGATION
// ====================================

function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    // Menu burger
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('nav-open');
        });
        
        // Fermer le menu au clic sur un lien
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('nav-open');
            });
        });
    }
    
    // Navigation fluide
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Hauteur de la navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Navbar au scroll
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            navbar.style.background = 'rgba(30, 31, 34, 0.98)';
            navbar.style.backdropFilter = 'blur(20px)';
        } else {
            navbar.style.background = 'rgba(30, 31, 34, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
        
        // Masquer/afficher la navbar
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
}

// ====================================
// SYSTÈME D'ONGLETS
// ====================================

function initTabsSystem() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Retirer les classes actives
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Ajouter la classe active
            btn.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
                
                // Animation d'apparition
                targetContent.style.opacity = '0';
                targetContent.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    targetContent.style.transition = 'all 0.5s ease';
                    targetContent.style.opacity = '1';
                    targetContent.style.transform = 'translateY(0)';
                }, 10);
            }
        });
    });
}

// ====================================
// EFFETS DE SCROLL
// ====================================

function initScrollEffects() {
    // Observer pour les animations au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const elementsToObserve = document.querySelectorAll(
        '.feature-card, .model-card, .command-category, .stat-card, .contact-card, .section-header'
    );
    
    elementsToObserve.forEach(el => {
        observer.observe(el);
    });
    
    // Parallaxe pour le hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
}

// ====================================
// BOUTONS D'INVITATION
// ====================================

function initInviteButtons() {
    // URL d'invitation Discord (à configurer avec votre vrai lien)
    const DISCORD_INVITE_URL = 'https://discord.com/api/oauth2/authorize?client_id=YOUR_BOT_ID&permissions=8&scope=bot%20applications.commands';
    
    const inviteButtons = document.querySelectorAll('#invite-bot, #invite-btn');
    
    inviteButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Animation de clic
            btn.style.transform = 'scale(0.95)';
            btn.classList.add('loading');
            
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
                btn.classList.remove('loading');
                
                // Ouvrir le lien d'invitation
                window.open(DISCORD_INVITE_URL, '_blank');
                
                // Notification
                showNotification('🚀 Merci ! Ajoutez le bot à votre serveur Discord', 'success');
            }, 200);
        });
    });
}

// ====================================
// ANIMATIONS AVANCÉES
// ====================================

function initAnimations() {
    // Animation des nombres dans les stats
    animateNumbers();
    
    // Effet de tape pour le hero
    typewriterEffect();
    
    // Animation des cartes au hover
    initCardHoverEffects();
}

function animateNumbers() {
    const numberElements = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const targetText = element.textContent;
                const isInfinite = targetText.includes('∞');
                
                if (isInfinite) {
                    element.style.animation = 'pulse 2s ease-in-out infinite';
                    return;
                }
                
                const targetNumber = parseInt(targetText.replace(/[^0-9]/g, ''));
                if (!isNaN(targetNumber)) {
                    animateNumber(element, 0, targetNumber, 2000);
                }
                
                observer.unobserve(element);
            }
        });
    }, { threshold: 0.5 });
    
    numberElements.forEach(el => observer.observe(el));
}

function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    const suffix = element.textContent.replace(/[0-9]/g, '');
    
    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentNumber = Math.round(start + (end - start) * easeOutQuart);
        
        element.textContent = currentNumber + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
}

function typewriterEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;
    
    const originalText = heroTitle.innerHTML;
    const gradientText = heroTitle.querySelector('.gradient-text');
    
    if (!gradientText) return;
    
    const beforeGradient = 'Bot Discord avec ';
    const gradientContent = gradientText.textContent;
    const afterGradient = ' Gratuits';
    
    heroTitle.innerHTML = beforeGradient + '<span class="gradient-text"></span>' + afterGradient;
    const newGradientSpan = heroTitle.querySelector('.gradient-text');
    
    let i = 0;
    const speed = 100;
    
    function typeWriter() {
        if (i < gradientContent.length) {
            newGradientSpan.textContent += gradientContent.charAt(i);
            i++;
            setTimeout(typeWriter, speed);
        } else {
            newGradientSpan.style.borderRight = 'none';
        }
    }
    
    newGradientSpan.style.borderRight = '2px solid var(--primary-color)';
    newGradientSpan.style.animation = 'blink 1s infinite';
    
    setTimeout(() => {
        typeWriter();
    }, 1000);
}

function initCardHoverEffects() {
    const cards = document.querySelectorAll('.model-card, .feature-card, .command-category');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Effet de particules
            createParticleEffect(card);
        });
    });
}

function createParticleEffect(element) {
    const rect = element.getBoundingClientRect();
    const particles = 5;
    
    for (let i = 0; i < particles; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: var(--gradient-primary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + Math.random() * rect.height}px;
            animation: particleFloat 2s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 2000);
    }
}

// ====================================
// SYSTÈME DE NOTIFICATIONS
// ====================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--background-light);
        border: 1px solid var(--border-color);
        border-left: 4px solid var(--${type === 'success' ? 'success' : type === 'error' ? 'error' : 'primary'}-color);
        border-radius: var(--border-radius);
        padding: 1rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    // Animer l'entrée
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Fermeture automatique
    const autoClose = setTimeout(() => {
        closeNotification(notification);
    }, 5000);
    
    // Bouton de fermeture
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        clearTimeout(autoClose);
        closeNotification(notification);
    });
    
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: var(--text-secondary);
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        margin-left: 1rem;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: var(--text-primary);
    `;
}

function closeNotification(notification) {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => {
        notification.remove();
    }, 300);
}

// ====================================
// EASTER EGGS & INTERACTIONS SPÉCIALES
// ====================================

// Konami Code Easter Egg
let konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.keyCode === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateEasterEgg() {
    showNotification('🎉 Code secret activé ! Vous avez débloqué le mode développeur !', 'success');
    
    // Effet visuel
    document.body.style.animation = 'rainbow 3s ease-in-out';
    
    // Particules sur toute la page
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createGlobalParticle();
        }, i * 50);
    }
}

function createGlobalParticle() {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: fixed;
        width: 6px;
        height: 6px;
        background: var(--gradient-secondary);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${Math.random() * window.innerWidth}px;
        top: ${Math.random() * window.innerHeight}px;
        animation: globalParticle 3s ease-out forwards;
    `;
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 3000);
}

// ====================================
// GESTION DES ERREURS
// ====================================

window.addEventListener('error', (e) => {
    console.error('Erreur JavaScript:', e.error);
    showNotification('⚠️ Une erreur s\'est produite. Rechargez la page si nécessaire.', 'error');
});

// ====================================
// ANIMATIONS CSS SUPPLÉMENTAIRES
// ====================================

const additionalStyles = `
    @keyframes particleFloat {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-50px) scale(0);
        }
    }
    
    @keyframes globalParticle {
        0% {
            opacity: 1;
            transform: translateY(0) rotate(0deg) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-200px) rotate(360deg) scale(0);
        }
    }
    
    @keyframes rainbow {
        0%, 100% { filter: hue-rotate(0deg); }
        25% { filter: hue-rotate(90deg); }
        50% { filter: hue-rotate(180deg); }
        75% { filter: hue-rotate(270deg); }
    }
    
    @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }
`;

// Injecter les styles supplémentaires
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// ====================================
// INITIALISATION FINALE
// ====================================

console.log(`
🤖 ================================
   BOT IA DISCORD - WEBSITE v2.0
   ================================
   ✅ Navigation initialisée
   ✅ Animations activées
   ✅ Effets de scroll configurés
   ✅ Système d'onglets fonctionnel
   ✅ Curseur personnalisé actif
   ✅ Easter eggs cachés 👀
   ================================
   Développé avec ❤️ pour la communauté
   ================================
`);
