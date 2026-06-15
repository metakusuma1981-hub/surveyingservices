/* ============================================
   META KUSUMA - SURVEYING SERVICES
   JavaScript File
   ============================================ */

// ============================================
// MOBILE MENU TOGGLE
// ============================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ============================================
// SMOOTH SCROLL FOR NAVIGATION
// ============================================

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

// ============================================
// CTA BUTTON FUNCTIONALITY
// ============================================

const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        const contactSection = document.querySelector('#contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// ============================================
// CONTACT FORM HANDLING
// ============================================

const contactForm = document.querySelector('#contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const subject = this.querySelectorAll('input[type="text"]')[1].value;
        const message = this.querySelector('textarea').value;
        
        // Create mailto link
        const mailtoLink = `mailto:muhtar.kusuma@protonmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Show success message
        showNotification('Message prepared! Your email client will open.', 'success');
        
        // Reset form
        this.reset();
    });
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#4caf50' : '#2196f3'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// IMAGE UPLOAD AND MANAGEMENT
// ============================================

// Function to add image upload capability to service cards
function enableImageUpload() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach((card, index) => {
        const icon = card.querySelector('.service-icon');
        
        // Add right-click context menu for image upload
        icon.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            openImageUploadDialog(icon);
        });
        
        // Add visual indicator that images can be uploaded
        icon.style.cursor = 'pointer';
        icon.title = 'Right-click to upload image';
    });
}

// Function to open image upload dialog
function openImageUploadDialog(element) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const img = document.createElement('img');
                img.src = event.target.result;
                img.style.cssText = `
                    width: 100%;
                    height: auto;
                    border-radius: 5px;
                    margin-bottom: 1rem;
                `;
                
                // Replace or add image in the card
                const existingImg = element.parentElement.querySelector('img');
                if (existingImg) {
                    existingImg.replaceWith(img);
                } else {
                    element.parentElement.insertBefore(img, element.nextSibling);
                }
                
                showNotification('Image uploaded successfully!', 'success');
            };
            reader.readAsDataURL(file);
        }
    });
    
    input.click();
}

// ============================================
// EDIT CONTENT FUNCTIONALITY
// ============================================

// Enable content editing on double-click
function enableContentEditing() {
    const editableElements = document.querySelectorAll('h3, p, h2');
    
    editableElements.forEach(element => {
        if (element.closest('.service-card') || element.closest('.about-text')) {
            element.addEventListener('dblclick', function() {
                if (this.contentEditable !== 'true') {
                    this.contentEditable = 'true';
                    this.style.backgroundColor = 'rgba(201, 169, 97, 0.1)';
                    this.style.padding = '5px';
                    this.style.borderRadius = '3px';
                    this.focus();
                    
                    // Select all text
                    const range = document.createRange();
                    range.selectNodeContents(this);
                    const sel = window.getSelection();
                    sel.removeAllRanges();
                    sel.addRange(range);
                } else {
                    this.contentEditable = 'false';
                    this.style.backgroundColor = 'transparent';
                }
            });
        }
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    const elements = document.querySelectorAll('.service-card, .info-item, .about-content');
    elements.forEach(el => observer.observe(el));
}

// Add fade-in animation
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(animationStyle);

// ============================================
// INITIALIZE ALL FEATURES
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    enableImageUpload();
    enableContentEditing();
    observeElements();
    
    console.log('META KUSUMA Website Initialized');
    console.log('Features:');
    console.log('- Double-click text to edit content');
    console.log('- Right-click service icons to upload images');
    console.log('- Smooth scrolling navigation');
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Function to save content to localStorage
function saveContent() {
    const content = {
        timestamp: new Date().toISOString(),
        html: document.body.innerHTML
    };
    localStorage.setItem('metaKusumaContent', JSON.stringify(content));
    showNotification('Content saved!', 'success');
}

// Function to restore content from localStorage
function restoreContent() {
    const saved = localStorage.getItem('metaKusumaContent');
    if (saved) {
        const data = JSON.parse(saved);
        console.log('Last saved:', data.timestamp);
        showNotification('Content can be restored from localStorage', 'info');
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl+S to save content
    if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        saveContent();
    }
});

// ============================================
// EXPORT FUNCTIONS FOR FUTURE USE
// ============================================

window.MetaKusuma = {
    showNotification,
    enableImageUpload,
    enableContentEditing,
    saveContent,
    restoreContent
};
