/* --------------------------------------------------
   thedesinest - WEB APP LOGIC SYSTEM
-------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    lucide.createIcons();

    // 2. Initialize Scroll Intersection Observer for Entrance Reveal
    initScrollReveals();

    // 3. Initialize Active Navigation Highlight on Scroll
    initActiveNavTracker();

    // 4. Initialize Customizer WhatsApp Inquiry Form
    initInquiryForm();

    // 5. Initialize Magical Sparkle Click Particle System
    initSparkleClickSystem();
});

// --- 1. SCROLL REVEAL OBSERVER ---
function initScrollReveals() {
    const reveals = document.querySelectorAll('.reveal-fade, .reveal-row');
    
    if (reveals.length === 0) return;
    
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -80px 0px" // triggers slightly before entering view
    };
    
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                obs.unobserve(entry.target); // trigger animation only once
            }
        });
    }, revealOptions);
    
    reveals.forEach(r => observer.observe(r));
}

// --- 2. ACTIVE NAVBAR LINK HIGHLIGHTER ON SCROLL ---
function initActiveNavTracker() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    const sectionOptions = {
        threshold: 0.3,
        rootMargin: "-20% 0px -40% 0px" // highlight when section occupies middle viewport
    };
    
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, sectionOptions);
    
    sections.forEach(s => observer.observe(s));
}

// --- 3. CUSTOMIZER FORM WHATSAPP REDIRECT ---
function initInquiryForm() {
    const form = document.getElementById('custom-inquiry-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Extract inputs
        const name = document.getElementById('user-name').value.trim();
        const phone = document.getElementById('user-phone').value.trim();
        const occasion = document.getElementById('occasion-type').value;
        const budget = document.getElementById('budget-range').value;
        const details = document.getElementById('custom-details').value.trim();
        
        // Format WhatsApp Message
        const message = `Namaste Desi Nest! 🌸\n\nI would like to inquire about customizing a gift hamper.\n\nHere are my inquiry details:\n• *Name:* ${name}\n• *Phone:* ${phone}\n• *Occasion:* ${occasion}\n• *Budget per Hamper:* ${budget}\n• *Details & Requests:* ${details}\n\nLooking forward to your response! ✨`;
        
        // Target WhatsApp number: +91 9502800611
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://api.whatsapp.com/send?phone=919502800611&text=${encodedMessage}`;
        
        // Premium feedback and redirect
        const submitBtn = form.querySelector('.submit-form-btn');
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Opening WhatsApp...</span> <i data-lucide="loader" class="loader-spin"></i>`;
        lucide.createIcons();
        
        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<span>Send Custom Inquiry</span> <i data-lucide="send"></i>`;
            lucide.createIcons();
            form.reset();
        }, 1200);
    });
}

// --- 4. MAGICAL GOLD & GREEN SPARKLE PARTICLES SYSTEM ---
function initSparkleClickSystem() {
    const canvas = document.getElementById('sparkle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();
    
    class Sparkle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 6 + 4;
            
            // Random direction velocity
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 3 + 1;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed - 0.5; // slight upward draft
            
            this.opacity = 1;
            this.fadeSpeed = Math.random() * 0.02 + 0.015;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 4 - 2;
            
            // Colors: Gold, Green, Soft Cream
            const colors = ['#E28713', '#2F6A3B', '#FBEBD3', '#FAF7EF'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.opacity -= this.fadeSpeed;
            this.rotation += this.rotationSpeed;
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.globalAlpha = this.opacity;
            
            // Draw a four-point star sparkle
            ctx.beginPath();
            ctx.moveTo(0, -this.size);
            ctx.quadraticCurveTo(0, 0, this.size, 0);
            ctx.quadraticCurveTo(0, 0, 0, this.size);
            ctx.quadraticCurveTo(0, 0, -this.size, 0);
            ctx.quadraticCurveTo(0, 0, 0, -this.size);
            ctx.closePath();
            
            ctx.fillStyle = this.color;
            ctx.fill();
            ctx.restore();
        }
    }
    
    // Spawn particles on click
    window.addEventListener('click', (e) => {
        // Only spawn if click is not on text inputs or select elements
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
            return;
        }
        
        for (let i = 0; i < 8; i++) {
            particles.push(new Sparkle(e.clientX, e.clientY));
        }
    });
    
    // Background gentle floating sparkles
    let backgroundTimer = 0;
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Spawn background sparkles occasionally
        backgroundTimer++;
        if (backgroundTimer % 15 === 0) {
            particles.push(new Sparkle(Math.random() * canvas.width, Math.random() * canvas.height));
        }
        
        particles.forEach((p, idx) => {
            p.update();
            p.draw();
            
            if (p.opacity <= 0) {
                particles.splice(idx, 1);
            }
        });
        
        requestAnimationFrame(animate);
    }
    animate();
}
