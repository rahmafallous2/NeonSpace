// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.8)';
    }
});

// Add hover effects to product cards
const productCards = document.querySelectorAll('.product-card');
productCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Collection list item click handlers
const collectionItems = document.querySelectorAll('.collection-list li');
collectionItems.forEach(item => {
    item.addEventListener('click', function() {
        const category = this.textContent.trim();
        console.log(`Selected category: ${category}`);
        // You can add navigation or modal functionality here
    });
});

// Button click handlers
const shopNowBtn = document.querySelector('.btn-hero');
if (shopNowBtn) {
    shopNowBtn.addEventListener('click', function() {
        console.log('Shop Now clicked');
        // Navigate to products section
        document.querySelector('#products').scrollIntoView({
            behavior: 'smooth'
        });
    });
}

const aboutBtn = document.querySelector('.btn-about');
if (aboutBtn) {
    aboutBtn.addEventListener('click', function() {
        console.log('About Us clicked');
        // You can add navigation or modal functionality here
    });
}

const customizeBtn = document.querySelector('.btn-customize');
if (customizeBtn) {
    customizeBtn.addEventListener('click', function() {
        console.log('Customize clicked');
        // You can add navigation or modal functionality here
    });
}

// Add animation to elements when they come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for fade-in animation
const sections = document.querySelectorAll('.about-section, .products-section, .collection-section, .customize-section');
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Create decorative floating dots
function createFloatingDots() {
    const sections = document.querySelectorAll('.collection-section, .customize-section');
    
    sections.forEach(section => {
        const dotsContainer = section.querySelector('.decorative-dots');
        if (!dotsContainer) return;
        
        // Create multiple decorative dots
        const dotPositions = [
            { top: '15%', left: '10%' },
            { top: '25%', right: '15%' },
            { bottom: '20%', left: '8%' },
            { bottom: '30%', right: '12%' },
            { top: '40%', left: '20%' },
            { top: '60%', right: '25%' },
            { bottom: '15%', left: '30%' },
            { top: '70%', right: '8%' }
        ];
        
        dotPositions.forEach(pos => {
            const dot = document.createElement('div');
            dot.style.position = 'absolute';
            dot.style.width = '8px';
            dot.style.height = '8px';
            dot.style.background = '#ffffff';
            dot.style.borderRadius = '50%';
            dot.style.boxShadow = '0 0 19px rgba(253, 2, 157, 1)';
            
            Object.assign(dot.style, pos);
            
            dotsContainer.appendChild(dot);
        });
    });
}

// Initialize floating dots
createFloatingDots();

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// Neon icon animation on hover
const neonIcons = document.querySelectorAll('.neon-icon');
neonIcons.forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.filter = 'drop-shadow(0 0 30px rgba(255, 255, 255, 0.9))';
    });
    
    icon.addEventListener('mouseleave', function() {
        this.style.filter = 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.6))';
    });
});

// Console welcome message
console.log('%c Welcome to Neonspace! ', 'background: #c74fff; color: #ffffff; font-size: 20px; padding: 10px;');
console.log('%c Express Your Identity in Neon ', 'color: #c74fff; font-size: 16px;');
