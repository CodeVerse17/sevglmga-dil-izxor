// Premium Cinematic Experience
class RomanticApology {
    constructor() {
        this.initElements();
        this.initParticles();
        this.initGlowingOrbs();
        this.initEventListeners();
        this.initMusic();
        this.initScrollEffects();
        this.startCinematicEffects();
    }

    initElements() {
        this.forgiveButton = document.getElementById('forgiveButton');
        this.loveOverlay = document.getElementById('loveOverlay');
        this.youtubeMusic = document.getElementById('youtubeMusic');
        this.musicToggle = document.getElementById('musicToggle');
        this.musicIcon = document.getElementById('musicIcon');
        this.musicText = document.getElementById('musicText');
        this.musicInfo = document.getElementById('musicInfo');
        this.heartbeatIndicator = document.getElementById('heartbeatIndicator');
        this.particlesContainer = document.querySelector('.particles-container');
        this.glowingOrbs = document.querySelector('.glowing-orbs');
        this.memoryLines = document.querySelectorAll('.memory-line');
        this.apologyTexts = document.querySelectorAll('.apology-text');
        this.videoCards = document.querySelectorAll('.video-card');
    }

    // Create floating particles
    initParticles() {
        const createParticle = () => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const size = Math.random() * 4 + 1;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
            
            this.particlesContainer.appendChild(particle);
            
            setTimeout(() => particle.remove(), 25000);
        };

        // Create initial particles
        for (let i = 0; i < 30; i++) {
            setTimeout(createParticle, i * 200);
        }

        // Continue creating particles
        setInterval(createParticle, 2000);
    }

    // Create glowing orbs
    initGlowingOrbs() {
        const createOrb = () => {
            const orb = document.createElement('div');
            orb.className = 'glow-orb';
            
            const size = Math.random() * 200 + 100;
            orb.style.width = size + 'px';
            orb.style.height = size + 'px';
            orb.style.left = Math.random() * 100 + '%';
            orb.style.top = Math.random() * 100 + '%';
            orb.style.animationDelay = Math.random() * 20 + 's';
            orb.style.animationDuration = (Math.random() * 15 + 20) + 's';
            
            this.glowingOrbs.appendChild(orb);
            
            setTimeout(() => orb.remove(), 35000);
        };

        // Create initial orbs
        for (let i = 0; i < 5; i++) {
            setTimeout(createOrb, i * 1000);
        }

        // Continue creating orbs
        setInterval(createOrb, 8000);
    }

    // Initialize event listeners
    initEventListeners() {
        // Forgiveness button
        this.forgiveButton.addEventListener('click', () => this.handleForgiveness());
        
        // Music control
        this.musicToggle.addEventListener('click', () => this.toggleMusic());
        this.musicToggle.addEventListener('mouseenter', () => this.showMusicInfo());
        this.musicToggle.addEventListener('mouseleave', () => this.hideMusicInfo());
        
        // Close love overlay
        this.loveOverlay.addEventListener('click', (e) => {
            if (e.target === this.loveOverlay) {
                this.closeLoveOverlay();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if ((e.key === 'Enter' || e.key === ' ') && 
                document.activeElement === this.forgiveButton && 
                !this.forgiveButton.disabled) {
                e.preventDefault();
                this.handleForgiveness();
            }
            
            if (e.key === 'Escape' && this.loveOverlay.classList.contains('show')) {
                this.closeLoveOverlay();
            }
        });

        // Parallax mouse movement
        document.addEventListener('mousemove', (e) => this.handleParallax(e));
        
        // Scroll effects
        window.addEventListener('scroll', () => this.handleScroll());

        // Touch effects for mobile
        document.addEventListener('touchmove', (e) => this.handleTouch(e));
    }

    // Handle forgiveness button click
    handleForgiveness() {
        // Show love overlay
        this.loveOverlay.classList.add('show');
        
        // Change button
        this.forgiveButton.innerHTML = '<span class="button-text">Rahmat! ❤️</span><div class="button-glow"></div>';
        this.forgiveButton.style.background = 'linear-gradient(45deg, #28a745, #20c997, #10b981)';
        this.forgiveButton.disabled = true;
        
        // Trigger heartbeat indicator
        this.triggerHeartbeat();
        
        // Create celebration particles
        this.createCelebrationParticles();
        
        // Play heartbeat sound
        this.playHeartbeatSound();
        
        // Auto-close overlay after 5 seconds
        setTimeout(() => this.closeLoveOverlay(), 5000);
    }

    // Close love overlay
    closeLoveOverlay() {
        this.loveOverlay.classList.remove('show');
    }

    // Enhanced Music System
    initMusic() {
        this.musicPlaying = false;
        this.musicStarted = false;
        this.musicVolume = 50;
        this.musicProgress = 0;
        this.musicDuration = 0;
        
        // Try to start music after user interaction (browser requirement)
        document.addEventListener('click', () => this.startMusic(), { once: true });
        document.addEventListener('touchstart', () => this.startMusic(), { once: true });
        
        // Add keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' && e.target === document.body) {
                e.preventDefault();
                this.toggleMusic();
            }
            if (e.code === 'ArrowUp' && e.altKey) {
                e.preventDefault();
                this.increaseVolume();
            }
            if (e.code === 'ArrowDown' && e.altKey) {
                e.preventDefault();
                this.decreaseVolume();
            }
        });
        
        console.log('Enhanced music system initialized');
    }

    startMusic() {
        if (!this.musicStarted) {
            // YouTube video should start automatically with autoplay=1
            this.musicStarted = true;
            this.musicPlaying = true;
            this.updateMusicButton();
            this.showMusicInfo();
            this.startMusicVisualization();
            setTimeout(() => this.hideMusicInfo(), 3000);
            console.log('Music started successfully');
        }
    }

    toggleMusic() {
        const currentSrc = this.youtubeMusic.src;
        
        if (this.musicPlaying) {
            // Pause music
            const pausedSrc = currentSrc.includes('autoplay=1') ? 
                currentSrc.replace('autoplay=1', 'autoplay=0') : 
                currentSrc + '&autoplay=0';
            this.youtubeMusic.src = pausedSrc;
            this.musicPlaying = false;
            this.stopMusicVisualization();
        } else {
            // Play music
            const playingSrc = currentSrc.includes('autoplay=0') ? 
                currentSrc.replace('autoplay=0', 'autoplay=1') : 
                currentSrc.includes('autoplay=1') ? currentSrc : 
                currentSrc + '&autoplay=1';
            this.youtubeMusic.src = playingSrc;
            this.musicPlaying = true;
            this.startMusicVisualization();
        }
        
        this.updateMusicButton();
        this.createMusicEffect();
        this.showMusicStatus();
    }

    updateMusicButton() {
        if (this.musicPlaying) {
            this.musicIcon.textContent = '🔊';
            this.musicText.textContent = 'Musiqani to\'xtatish';
            this.musicToggle.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
            this.musicToggle.style.animation = 'musicPulse 2s ease-in-out infinite';
        } else {
            this.musicIcon.textContent = '🎵';
            this.musicText.textContent = 'Musiqani yoqing';
            this.musicToggle.style.background = 'linear-gradient(135deg, #ff6b9d, #c77dff)';
            this.musicToggle.style.animation = 'none';
        }
    }

    showMusicInfo() {
        this.musicInfo.style.opacity = '1';
    }

    hideMusicInfo() {
        this.musicInfo.style.opacity = '0';
    }

    showMusicStatus() {
        const status = this.musicPlaying ? '🎵 Musiqa o\'ynayapti' : '⏸️ Musiqa to\'xtatilgan';
        this.musicInfo.textContent = status;
        this.musicInfo.style.opacity = '1';
        setTimeout(() => {
            this.musicInfo.textContent = '🎹 Romantik musiqa ijro etilmoqda...';
            this.hideMusicInfo();
        }, 2000);
    }

    createMusicEffect() {
        // Create enhanced musical notes animation
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const note = document.createElement('div');
                const noteTypes = ['🎵', '🎶', '🎼', '🎹', '🎤', '🎺', '🎻', '🎸'];
                note.innerHTML = noteTypes[Math.floor(Math.random() * noteTypes.length)];
                note.style.cssText = `
                    position: fixed;
                    bottom: ${20 + Math.random() * 30}px;
                    left: ${20 + Math.random() * 50}px;
                    font-size: ${Math.random() * 20 + 12}px;
                    pointer-events: none;
                    z-index: 1001;
                    animation: floatNote ${2 + Math.random() * 2}s ease-out forwards;
                    filter: hue-rotate(${Math.random() * 360}deg);
                `;
                document.body.appendChild(note);
                setTimeout(() => note.remove(), 4000);
            }, i * 100);
        }
    }

    startMusicVisualization() {
        // Create visual music bars
        this.createMusicBars();
        if (this.musicInterval) clearInterval(this.musicInterval);
        
        this.musicInterval = setInterval(() => {
            if (this.musicPlaying) {
                this.animateMusicBars();
            }
        }, 200);
    }

    stopMusicVisualization() {
        if (this.musicInterval) {
            clearInterval(this.musicInterval);
            this.musicInterval = null;
        }
        this.removeMusicBars();
    }

    createMusicBars() {
        // Remove existing bars
        this.removeMusicBars();
        
        // Create new visualization bars
        const container = document.createElement('div');
        container.id = 'musicBars';
        container.style.cssText = `
            position: fixed;
            bottom: 80px;
            left: 20px;
            display: flex;
            gap: 3px;
            align-items: flex-end;
            z-index: 999;
        `;
        
        for (let i = 0; i < 5; i++) {
            const bar = document.createElement('div');
            bar.style.cssText = `
                width: 4px;
                background: linear-gradient(to top, #ff6b9d, #c77dff);
                border-radius: 2px;
                transition: height 0.2s ease;
                height: 5px;
            `;
            container.appendChild(bar);
        }
        
        document.body.appendChild(container);
    }

    animateMusicBars() {
        const bars = document.querySelectorAll('#musicBars div');
        bars.forEach(bar => {
            const height = Math.random() * 25 + 5;
            bar.style.height = height + 'px';
        });
    }

    removeMusicBars() {
        const existingBars = document.getElementById('musicBars');
        if (existingBars) {
            existingBars.remove();
        }
    }

    increaseVolume() {
        this.musicVolume = Math.min(100, this.musicVolume + 10);
        this.showVolumeNotification();
    }

    decreaseVolume() {
        this.musicVolume = Math.max(0, this.musicVolume - 10);
        this.showVolumeNotification();
    }

    showVolumeNotification() {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 15px 25px;
            border-radius: 25px;
            font-size: 16px;
            z-index: 10000;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        `;
        notification.textContent = `🔊 Ovoz: ${this.musicVolume}%`;
        document.body.appendChild(notification);
        
        setTimeout(() => notification.remove(), 1500);
    }

    // Scroll effects
    initScrollEffects() {
        // Intersection Observer for scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    entry.target.classList.add('fade-scroll');
                }
            });
        }, { threshold: 0.1 });

        this.memoryLines.forEach(line => observer.observe(line));
    }

    handleScroll() {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.5;
        
        // Parallax effect for background
        document.querySelector('.background-layer').style.transform = 
            `translateY(${parallax}px)`;
        
        // Trigger heartbeat on scroll
        if (scrolled > 100 && scrolled < 200) {
            this.triggerHeartbeat();
        }
    }

    // Parallax mouse movement
    handleParallax(e) {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        
        // Move orbs based on mouse position
        const orbs = document.querySelectorAll('.glow-orb');
        orbs.forEach((orb, index) => {
            const speed = (index + 1) * 10;
            orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
        
        // Move particles
        const particles = document.querySelectorAll('.particle');
        particles.forEach((particle, index) => {
            const speed = (index + 1) * 5;
            particle.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    }

    // Touch effects for mobile
    handleTouch(e) {
        if (e.touches.length > 0) {
            const touch = e.touches[0];
            this.handleParallax({
                clientX: touch.clientX,
                clientY: touch.clientY
            });
        }
    }

    // Heartbeat effects
    triggerHeartbeat() {
        this.heartbeatIndicator.classList.add('active');
        
        setTimeout(() => {
            this.heartbeatIndicator.classList.remove('active');
        }, 1500);
    }

    playHeartbeatSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 200;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (e) {
            console.log('Audio not supported:', e);
        }
    }

    // Celebration particles
    createCelebrationParticles() {
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.innerHTML = ['❤️', '💝', '✨', '💕', '💖'][Math.floor(Math.random() * 5)];
                particle.style.position = 'fixed';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = '50%';
                particle.style.fontSize = (Math.random() * 20 + 15) + 'px';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '1001';
                particle.style.animation = 'celebrate 2s ease-out forwards';
                
                document.body.appendChild(particle);
                
                setTimeout(() => particle.remove(), 2000);
            }, i * 50);
        }
    }

    // Start cinematic effects
    startCinematicEffects() {
        // Add celebration animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes celebrate {
                0% {
                    transform: translateY(0) scale(0) rotate(0deg);
                    opacity: 0;
                }
                50% {
                    opacity: 1;
                    transform: translateY(-100px) scale(1) rotate(180deg);
                }
                100% {
                    transform: translateY(-200px) scale(0.5) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Entrance animation for typewriter texts
        this.apologyTexts.forEach((text, index) => {
            setTimeout(() => {
                text.style.opacity = '1';
                text.style.transform = 'translateY(0)';
            }, 2000 + (index * 1500));
        });

        // Loading screen
        this.showLoadingScreen();
    }

    // Loading screen
    showLoadingScreen() {
        const loader = document.createElement('div');
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #1a0033 0%, #2d1b69 50%, #0f0620 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            color: white;
            font-size: 2rem;
            font-family: 'Playfair Display', serif;
            animation: fadeOut 1s ease-out 2s forwards;
        `;
        loader.innerHTML = '💝';
        document.body.appendChild(loader);
        
        setTimeout(() => loader.remove(), 3000);
    }
}

// Add animations
const animationsStyle = document.createElement('style');
animationsStyle.textContent = `
    @keyframes fadeOut {
        0% { opacity: 1; }
        100% { opacity: 0; visibility: hidden; }
    }
    
    @keyframes floatHeart {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) scale(0.5);
        }
    }
    
    @keyframes floatNote {
        0% {
            opacity: 1;
            transform: translateY(0) rotate(0deg) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-80px) rotate(360deg) scale(0.5);
        }
    }
`;
document.head.appendChild(animationsStyle);

// Initialize the experience
document.addEventListener('DOMContentLoaded', () => {
    new RomanticApology();
    
    // Add smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Make button focusable
    document.getElementById('forgiveButton').setAttribute('tabindex', '0');
});
