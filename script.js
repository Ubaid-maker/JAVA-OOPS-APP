// Modern Pro Developer Interactive Features
document.addEventListener('DOMContentLoaded', () => {
    initTypewriter();
    initMagneticButtons();
    initTiltEffect();
    initParticles();
    initScrollAnimations();
    initCodeBlocks();
    initSearch();
});

// --- Typewriter Effect for Hero Title ---
function initTypewriter() {
    const title = document.getElementById('hero-title');
    if (!title) return;
    
    const text = title.textContent;
    title.textContent = '';
    title.style.borderRight = '2px solid var(--text-accent)';
    title.style.whiteSpace = 'nowrap';
    title.style.overflow = 'hidden';
    title.style.display = 'inline-block';
    
    let i = 0;
    const typeSpeed = 50;
    
    function typeWriter() {
        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, typeSpeed);
        } else {
            // Blink cursor after typing
            setInterval(() => {
                title.style.borderRightColor = title.style.borderRightColor === 'transparent' 
                    ? 'var(--text-accent)' 
                    : 'transparent';
            }, 500);
        }
    }
    
    setTimeout(typeWriter, 500);
}

// --- Magnetic Buttons ---
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.magnetic');
    
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const position = btn.getBoundingClientRect();
            const x = e.pageX - position.left - position.width / 2;
            const y = e.pageY - position.top - position.height / 2;
            
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px) scale(1.05)`;
        });
        
        btn.addEventListener('mouseout', () => {
            btn.style.transform = 'translate(0px, 0px) scale(1)';
        });
    });
}

// --- 3D Tilt Effect for Cards ---
function initTiltEffect() {
    const cards = document.querySelectorAll('.tilt-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });
}

// --- Mouse-following Particle System ---
function initParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;
    
    let particles = [];
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        
        // Randomize initial properties
        const size = Math.random() * 5 + 2;
        p.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(56, 189, 248, 0.5);
            border-radius: 50%;
            pointer-events: none;
            transition: transform 0.1s linear;
            box-shadow: 0 0 ${size*2}px rgba(56, 189, 248, 0.8);
        `;
        
        container.appendChild(p);
        particles.push({
            el: p,
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2
        });
    }
    
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animate() {
        particles.forEach(p => {
            // Move slowly towards mouse
            const dx = mouseX - p.x;
            const dy = mouseY - p.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            
            if (dist < 300) {
                p.vx += (dx / dist) * 0.05;
                p.vy += (dy / dist) * 0.05;
            }
            
            // Add friction
            p.vx *= 0.95;
            p.vy *= 0.95;
            
            // Add random drift
            p.vx += (Math.random() - 0.5) * 0.2;
            p.vy += (Math.random() - 0.5) * 0.2;
            
            p.x += p.vx;
            p.y += p.vy;
            
            // Wrap around screen
            if (p.x < 0) p.x = window.innerWidth;
            if (p.x > window.innerWidth) p.x = 0;
            if (p.y < 0) p.y = window.innerHeight;
            if (p.y > window.innerHeight) p.y = 0;
            
            p.el.style.transform = `translate(${p.x}px, ${p.y}px)`;
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// --- Intersection Observer for Scroll Animations ---
function initScrollAnimations() {
    const elements = document.querySelectorAll('.slide-up');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once animated
                // observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    elements.forEach(el => observer.observe(el));
}

// --- Code Blocks Enhancement ---
function initCodeBlocks() {
    document.querySelectorAll('pre').forEach((block, i) => {
        // Copy Button
        const copyBtn = document.createElement('button');
        copyBtn.textContent = 'Copy';
        copyBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(255,255,255,0.1);
            border: 1px solid rgba(255,255,255,0.2);
            color: #fff;
            padding: 4px 12px;
            border-radius: 4px;
            font-size: 0.8rem;
            cursor: pointer;
            transition: all 0.3s ease;
        `;
        
        copyBtn.addEventListener('mouseenter', () => copyBtn.style.background = 'rgba(255,255,255,0.2)');
        copyBtn.addEventListener('mouseleave', () => copyBtn.style.background = 'rgba(255,255,255,0.1)');
        
        copyBtn.addEventListener('click', () => {
            const code = block.querySelector('code')?.textContent || block.textContent.replace('Copy', '');
            navigator.clipboard.writeText(code).then(() => {
                copyBtn.textContent = 'Copied!';
                copyBtn.style.background = 'var(--accent-tertiary)';
                setTimeout(() => {
                    copyBtn.textContent = 'Copy';
                    copyBtn.style.background = 'rgba(255,255,255,0.1)';
                }, 2000);
            });
        });
        
        block.appendChild(copyBtn);
        
        // Simulating Run Output if it's Java code
        if (block.textContent.includes('class') || block.textContent.includes('public')) {
            const runBtn = copyBtn.cloneNode();
            runBtn.textContent = 'Run';
            runBtn.style.right = '70px';
            
            runBtn.addEventListener('mouseenter', () => runBtn.style.background = 'rgba(255,255,255,0.2)');
            runBtn.addEventListener('mouseleave', () => runBtn.style.background = 'rgba(255,255,255,0.1)');
            
            runBtn.addEventListener('click', () => {
                let existingOutput = document.getElementById(`out-${i}`);
                if (existingOutput) existingOutput.remove();
                
                const output = document.createElement('div');
                output.id = `out-${i}`;
                output.className = 'output';
                output.innerHTML = `> Executing Java Program...<br/>> Program exited with code 0.<br/>(Simulated output for demonstration)`;
                block.parentNode.insertBefore(output, block.nextSibling);
            });
            
            block.appendChild(runBtn);
        }
    });
}

// --- Search Functionality ---
function initSearch() {
    const searchBox = document.createElement('input');
    searchBox.type = 'text';
    searchBox.id = 'searchBox';
    searchBox.placeholder = 'Search...';
    
    document.body.appendChild(searchBox);
    
    searchBox.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        document.querySelectorAll('section, .pillar').forEach(el => {
            if (el.textContent.toLowerCase().includes(query)) {
                el.style.display = '';
                el.style.opacity = '1';
            } else {
                el.style.opacity = '0.2';
            }
        });
        if (query === '') {
            document.querySelectorAll('section, .pillar').forEach(el => el.style.opacity = '1');
        }
    });
}
