// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
    });
});

// Header scroll effect
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 20) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply fade-in animation to cards and sections
document.querySelectorAll('.card, .portfolio-item, .section-header').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add active state to navigation links based on scroll position
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink.style.color = 'var(--primary)';
        } else if (navLink) {
            navLink.style.color = '';
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// Add hover effect to cards
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.borderColor = 'var(--primary)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.borderColor = 'var(--border)';
    });
});

// Animate stats numbers on scroll
const animateValue = (element, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + (element.dataset.suffix || '');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const target = entry.target;
            const endValue = parseInt(target.textContent);
            target.dataset.animated = 'true';
            
            if (target.textContent.includes('+')) {
                target.dataset.suffix = '+';
                animateValue(target, 0, endValue, 2000);
            } else if (target.textContent.includes('%')) {
                target.dataset.suffix = '%';
                animateValue(target, 0, endValue, 2000);
            } else {
                animateValue(target, 0, endValue, 2000);
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number, .stats-number').forEach(stat => {
    statsObserver.observe(stat);
});

// Add parallax effect to hero decorations
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const decorations = document.querySelectorAll('.hero-decoration');
    
    decorations.forEach((decoration, index) => {
        const speed = (index + 1) * 0.5;
        decoration.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Portfolio Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
            if (filterValue === 'todos') {
                item.classList.remove('hidden');
                // Trigger animation
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 10);
            } else {
                const itemCategory = item.getAttribute('data-category');
                if (itemCategory === filterValue) {
                    item.classList.remove('hidden');
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.classList.add('hidden');
                    }, 300);
                }
            }
        });
    });
});

// Budget Simulator
let currentStep = 1;
const simulatorData = {
    furnitureType: '',
    furnitureLabel: '',
    name: '',
    phone: '',
    quantity: '1',
    hasAssembly: 'sim',
    complexity: 'media',
    address: '',
    additionalInfo: ''
};

const furnitureTypes = {
    'guarda-roupa': 'Guarda-roupa',
    'cama': 'Cama',
    'estante': 'Estante',
    'rack': 'Rack para TV',
    'mesa': 'Mesa',
    'cadeiras': 'Cadeiras',
    'armario-cozinha': 'Armário de Cozinha',
    'escrivaninha': 'Escrivaninha',
    'comoda': 'Cômoda',
    'outro': 'Outro'
};

// Furniture selection
document.querySelectorAll('.furniture-option').forEach(button => {
    button.addEventListener('click', function() {
        document.querySelectorAll('.furniture-option').forEach(btn => btn.classList.remove('selected'));
        this.classList.add('selected');
        simulatorData.furnitureType = this.getAttribute('data-value');
        simulatorData.furnitureLabel = furnitureTypes[simulatorData.furnitureType];
    });
});

function nextSimulatorStep() {
    // Validation
    if (currentStep === 1 && !simulatorData.furnitureType) {
        alert('Por favor, selecione o tipo de móvel');
        return;
    }
    
    if (currentStep === 2) {
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        
        if (!name || !phone) {
            alert('Por favor, preencha nome e telefone');
            return;
        }
        
        // Update simulator data
        simulatorData.name = name;
        simulatorData.phone = phone;
        simulatorData.quantity = document.getElementById('quantity').value;
        simulatorData.hasAssembly = document.getElementById('hasAssembly').value;
        simulatorData.complexity = document.getElementById('complexity').value;
        simulatorData.address = document.getElementById('address').value;
        simulatorData.additionalInfo = document.getElementById('additionalInfo').value;
        
        // Update review
        updateReview();
    }
    
    if (currentStep < 3) {
        currentStep++;
        updateSimulatorStep();
    }
}

function prevSimulatorStep() {
    if (currentStep > 1) {
        currentStep--;
        updateSimulatorStep();
    }
}

function updateSimulatorStep() {
    // Update step visibility
    document.querySelectorAll('.simulator-step').forEach(step => {
        step.classList.remove('active');
    });
    document.querySelector(`.simulator-step[data-step="${currentStep}"]`).classList.add('active');
    
    // Update progress
    document.querySelectorAll('.progress-step').forEach((step, index) => {
        if (index < currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
    
    // Update progress lines
    document.querySelectorAll('.progress-line').forEach((line, index) => {
        if (index < currentStep - 1) {
            line.style.background = 'var(--primary)';
        } else {
            line.style.background = 'var(--muted)';
        }
    });
}

function updateReview() {
    document.getElementById('review-name').textContent = simulatorData.name;
    document.getElementById('review-phone').textContent = simulatorData.phone;
    document.getElementById('review-furniture').textContent = simulatorData.furnitureLabel;
    document.getElementById('review-quantity').textContent = simulatorData.quantity;
    
    const complexityMap = {
        'baixa': 'Baixa',
        'media': 'Média',
        'alta': 'Alta'
    };
    document.getElementById('review-complexity').textContent = complexityMap[simulatorData.complexity];
    
    if (simulatorData.address) {
        document.getElementById('review-address-container').style.display = 'flex';
        document.getElementById('review-address').textContent = simulatorData.address;
    } else {
        document.getElementById('review-address-container').style.display = 'none';
    }
}

function sendToWhatsApp() {
    let message = `╔═══════════════════════════╗\n`;
    message += `   🛠️ *ORÇAMENTO DE MONTAGEM*   \n`;
    message += `╚═══════════════════════════╝\n\n`;
    
    message += `┌─────────────────────────┐\n`;
    message += `│  📦 *INFORMAÇÕES DO MÓVEL*  │\n`;
    message += `└─────────────────────────┘\n`;
    message += `🔹 *Tipo:* ${simulatorData.furnitureType}\n`;
    message += `🔹 *Quantidade:* ${simulatorData.quantity} ${simulatorData.quantity === 1 ? 'móvel' : 'móveis'}\n\n`;
    
    message += `┌─────────────────────────┐\n`;
    message += `│  ⚙️ *DETALHES DO SERVIÇO*  │\n`;
    message += `└─────────────────────────┘\n`;
    message += `✓ *Tipo de montagem:* ${simulatorData.assemblyType}\n`;
    message += `✓ *Desmontagem:* ${simulatorData.disassembly}\n`;
    message += `✓ *Transporte:* ${simulatorData.transport}\n\n`;
    
    message += `┌─────────────────────────┐\n`;
    message += `│  📅 *AGENDAMENTO*  │\n`;
    message += `└─────────────────────────┘\n`;
    message += `📆 *Data:* ${simulatorData.preferredDate}\n`;
    message += `🕐 *Período:* ${simulatorData.period}\n`;
    
    if (simulatorData.address) {
        message += `📍 *Endereço:* ${simulatorData.address}\n`;
    }
    
    if (simulatorData.additionalInfo) {
        message += `\n┌─────────────────────────┐\n`;
        message += `│  📝 *OBSERVAÇÕES*  │\n`;
        message += `└─────────────────────────┘\n`;
        message += `${simulatorData.additionalInfo}\n`;
    }
    
    message += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
    message += `✨ *Aguardo seu retorno!* ✨\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = '5561981270788';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

// Social Share Functions
function shareOnWhatsApp() {
    const text = '🛠️ Confira este excelente serviço de montagem de móveis! Profissional, rápido e com ótimos preços! 👉';
    const url = window.location.href;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`;
    window.open(whatsappUrl, '_blank');
}

function shareOnFacebook() {
    const url = window.location.href;
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    window.open(facebookUrl, '_blank', 'width=600,height=400');
}

function shareOnTwitter() {
    const text = '🛠️ Excelente serviço de montagem de móveis! Profissional e com ótimos preços!';
    const url = window.location.href;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(twitterUrl, '_blank', 'width=600,height=400');
}

function copyLink() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        // Show feedback
        const btn = event.target.closest('.share-copy');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Copiado!';
        btn.style.background = '#10B981';
        btn.style.color = 'white';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.style.color = '';
        }, 2000);
    }).catch(err => {
        alert('Erro ao copiar link. Por favor, copie manualmente: ' + url);
    });
}

// FAQ Side Panel
const faqSideButton = document.getElementById('faqSideButton');
const faqPanel = document.getElementById('faqPanel');
const faqPanelClose = document.getElementById('faqPanelClose');
const faqPanelOverlay = document.getElementById('faqPanelOverlay');

function openFaqPanel() {
    faqPanel.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeFaqPanel() {
    faqPanel.classList.remove('active');
    document.body.style.overflow = '';
}

faqSideButton.addEventListener('click', openFaqPanel);
faqPanelClose.addEventListener('click', closeFaqPanel);
faqPanelOverlay.addEventListener('click', closeFaqPanel);

// Close on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && faqPanel.classList.contains('active')) {
        closeFaqPanel();
    }
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all items
        faqItems.forEach(faqItem => {
            faqItem.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Floating Action Button
const fabButton = document.getElementById('fabButton');
const fabMenu = document.getElementById('fabMenu');
const themeToggle = document.getElementById('themeToggle');
const scrollTopBtn = document.getElementById('scrollTop');

// Toggle FAB menu
fabButton.addEventListener('click', () => {
    fabButton.classList.toggle('active');
    fabMenu.classList.toggle('active');
});

// Close FAB menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.fab-container')) {
        fabButton.classList.remove('active');
        fabMenu.classList.remove('active');
    }
});

// Theme toggle
let isDarkMode = true; // Site começa em modo escuro

themeToggle.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('light-mode');
    
    // Save preference
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    isDarkMode = false;
    document.body.classList.add('light-mode');
}

// Scroll to top
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    
    // Close menu after action
    fabButton.classList.remove('active');
    fabMenu.classList.remove('active');
});

// Show/hide FAB based on scroll
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 300) {
        document.querySelector('.fab-container').style.opacity = '1';
        document.querySelector('.fab-container').style.pointerEvents = 'all';
    } else {
        document.querySelector('.fab-container').style.opacity = '0';
        document.querySelector('.fab-container').style.pointerEvents = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// Console log for debugging
console.log('MontagemPro website loaded successfully!');
console.log('Mobile menu, smooth scroll, animations, portfolio filters, budget simulator, and FAB menu are active.');
