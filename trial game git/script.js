// Quantum Particle Collector Game
// A unique game where players control a quantum field to collect particles

class QuantumParticleCollector {
    constructor() {
        // Canvas setup
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.width = 800;
        this.canvas.height = 600;
        
        // Game state
        this.gameState = 'menu'; // menu, playing, paused, gameOver
        this.score = 0;
        this.level = 1;
        this.particlesCollected = 0;
        this.gameTime = 0;
        this.lastTime = 0;
        
        // Player (quantum field)
        this.player = {
            x: this.canvas.width / 2,
            y: this.canvas.height / 2,
            radius: 30,
            fieldStrength: 50,
            color: '#00d4ff',
            pulsePhase: 0
        };
        
        // Game objects
        this.particles = [];
        this.effects = [];
        this.particleSpawnTimer = 0;
        this.particleSpawnRate = 2000; // milliseconds
        
        // Audio
        this.soundEnabled = true;
        this.audioContext = null;
        this.initAudio();
        
        // Input handling
        this.mouse = { x: 0, y: 0 };
        this.touch = { x: 0, y: 0 };
        this.setupInput();
        
        // UI elements
        this.setupUI();
        
        // Start game loop
        this.gameLoop();
    }
    
    // Initialize audio system
    initAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Audio not supported');
        }
    }
    
    // Play sound effect
    playSound(frequency, duration, type = 'sine') {
        if (!this.soundEnabled || !this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }
    
    // Setup input handling
    setupInput() {
        // Mouse events
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clientY - rect.top;
        });
        
        this.canvas.addEventListener('click', (e) => {
            if (this.gameState === 'menu') {
                this.startGame();
            }
        });
        
        // Touch events for mobile
        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const rect = this.canvas.getBoundingClientRect();
            const touch = e.touches[0];
            this.touch.x = touch.clientX - rect.left;
            this.touch.y = touch.clientY - rect.top;
        });
        
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            if (this.gameState === 'menu') {
                this.startGame();
            }
        });
    }
    
    // Setup UI event listeners
    setupUI() {
        document.getElementById('startBtn').addEventListener('click', () => this.startGame());
        document.getElementById('pauseBtn').addEventListener('click', () => this.togglePause());
        document.getElementById('resumeBtn').addEventListener('click', () => this.resumeGame());
        document.getElementById('restartBtn').addEventListener('click', () => this.restartGame());
        document.getElementById('soundBtn').addEventListener('click', () => this.toggleSound());
    }
    
    // Start the game
    startGame() {
        this.gameState = 'playing';
        this.score = 0;
        this.level = 1;
        this.particlesCollected = 0;
        this.gameTime = 0;
        this.particles = [];
        this.effects = [];
        this.updateUI();
        this.hideOverlay();
        this.playSound(440, 0.1); // Start sound
    }
    
    // Toggle pause state
    togglePause() {
        if (this.gameState === 'playing') {
            this.gameState = 'paused';
            this.showPauseMenu();
        } else if (this.gameState === 'paused') {
            this.resumeGame();
        }
    }
    
    // Resume game
    resumeGame() {
        this.gameState = 'playing';
        this.hidePauseMenu();
    }
    
    // Restart game
    restartGame() {
        this.startGame();
        this.hidePauseMenu();
    }
    
    // Toggle sound
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const soundBtn = document.getElementById('soundBtn');
        soundBtn.textContent = this.soundEnabled ? '🔊 Sound' : '🔇 Sound';
    }
    
    // Show/hide overlays
    hideOverlay() {
        document.getElementById('gameOverlay').style.display = 'none';
    }
    
    showPauseMenu() {
        document.getElementById('pauseMenu').style.display = 'flex';
    }
    
    hidePauseMenu() {
        document.getElementById('pauseMenu').style.display = 'none';
    }
    
    // Update UI elements
    updateUI() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('level').textContent = this.level;
        document.getElementById('particles').textContent = this.particlesCollected;
    }
    
    // Create a new particle
    createParticle() {
        const types = [
            { color: '#00ff88', points: 1, radius: 8, speed: 2 },    // Green - Basic
            { color: '#0088ff', points: 3, radius: 10, speed: 1.5 }, // Blue - Entangled
            { color: '#ff00ff', points: 5, radius: 12, speed: 1 },   // Purple - Superposition
            { color: '#ffff00', points: 10, radius: 15, speed: 0.8 }, // Yellow - Quantum Gate
            { color: '#ff4444', points: -5, radius: 10, speed: 2.5 }  // Red - Decoherence
        ];
        
        const type = types[Math.floor(Math.random() * types.length)];
        const side = Math.floor(Math.random() * 4);
        let x, y;
        
        // Spawn from edges
        switch(side) {
            case 0: // Top
                x = Math.random() * this.canvas.width;
                y = -20;
                break;
            case 1: // Right
                x = this.canvas.width + 20;
                y = Math.random() * this.canvas.height;
                break;
            case 2: // Bottom
                x = Math.random() * this.canvas.width;
                y = this.canvas.height + 20;
                break;
            case 3: // Left
                x = -20;
                y = Math.random() * this.canvas.height;
                break;
        }
        
        this.particles.push({
            x: x,
            y: y,
            vx: 0,
            vy: 0,
            radius: type.radius,
            color: type.color,
            points: type.points,
            speed: type.speed,
            angle: Math.random() * Math.PI * 2,
            pulsePhase: Math.random() * Math.PI * 2
        });
    }
    
    // Update particle physics
    updateParticles(deltaTime) {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            
            // Calculate distance to player
            const dx = this.player.x - particle.x;
            const dy = this.player.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            // Quantum field attraction
            if (distance < this.player.fieldStrength) {
                const force = (this.player.fieldStrength - distance) / this.player.fieldStrength;
                particle.vx += (dx / distance) * force * 0.5;
                particle.vy += (dy / distance) * force * 0.5;
            }
            
            // Update position
            particle.x += particle.vx * deltaTime * 0.1;
            particle.y += particle.vy * deltaTime * 0.1;
            
            // Add some random movement
            particle.angle += 0.02;
            particle.x += Math.cos(particle.angle) * particle.speed * 0.1;
            particle.y += Math.sin(particle.angle) * particle.speed * 0.1;
            
            // Check collision with player
            if (distance < this.player.radius + particle.radius) {
                this.collectParticle(particle, i);
            }
            
            // Remove particles that are too far away
            if (particle.x < -50 || particle.x > this.canvas.width + 50 ||
                particle.y < -50 || particle.y > this.canvas.height + 50) {
                this.particles.splice(i, 1);
            }
        }
    }
    
    // Collect a particle
    collectParticle(particle, index) {
        // Add score
        this.score += particle.points;
        this.particlesCollected++;
        
        // Play sound based on particle type
        if (particle.points > 0) {
            this.playSound(440 + particle.points * 50, 0.2);
        } else {
            this.playSound(200, 0.3, 'sawtooth');
        }
        
        // Create collection effect
        this.effects.push({
            x: particle.x,
            y: particle.y,
            text: particle.points > 0 ? `+${particle.points}` : `${particle.points}`,
            color: particle.points > 0 ? '#00ff88' : '#ff4444',
            life: 1.0,
            maxLife: 1.0
        });
        
        // Remove particle
        this.particles.splice(index, 1);
        
        // Check for level up
        if (this.particlesCollected % 10 === 0) {
            this.levelUp();
        }
        
        this.updateUI();
    }
    
    // Level up
    levelUp() {
        this.level++;
        this.particleSpawnRate = Math.max(500, this.particleSpawnRate - 100);
        this.player.fieldStrength += 5;
        this.playSound(660, 0.3);
        
        // Create level up effect
        this.effects.push({
            x: this.canvas.width / 2,
            y: this.canvas.height / 2,
            text: `LEVEL ${this.level}!`,
            color: '#00d4ff',
            life: 2.0,
            maxLife: 2.0,
            size: 2.0
        });
    }
    
    // Update effects
    updateEffects(deltaTime) {
        for (let i = this.effects.length - 1; i >= 0; i--) {
            const effect = this.effects[i];
            effect.life -= deltaTime * 0.001;
            
            if (effect.life <= 0) {
                this.effects.splice(i, 1);
            }
        }
    }
    
    // Update player
    updatePlayer() {
        // Follow mouse/touch
        const targetX = this.mouse.x || this.touch.x || this.player.x;
        const targetY = this.mouse.y || this.touch.y || this.player.y;
        
        // Smooth movement
        this.player.x += (targetX - this.player.x) * 0.1;
        this.player.y += (targetY - this.player.y) * 0.1;
        
        // Update pulse animation
        this.player.pulsePhase += 0.1;
    }
    
    // Render the game
    render() {
        // Clear canvas
        this.ctx.fillStyle = 'rgba(26, 26, 46, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw background grid
        this.drawGrid();
        
        // Draw particles
        this.particles.forEach(particle => {
            this.drawParticle(particle);
        });
        
        // Draw player (quantum field)
        this.drawPlayer();
        
        // Draw effects
        this.effects.forEach(effect => {
            this.drawEffect(effect);
        });
    }
    
    // Draw background grid
    drawGrid() {
        this.ctx.strokeStyle = 'rgba(0, 212, 255, 0.1)';
        this.ctx.lineWidth = 1;
        
        const gridSize = 50;
        for (let x = 0; x < this.canvas.width; x += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }
        
        for (let y = 0; y < this.canvas.height; y += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }
    }
    
    // Draw a particle
    drawParticle(particle) {
        this.ctx.save();
        
        // Pulse animation
        const pulse = 1 + Math.sin(particle.pulsePhase) * 0.2;
        const radius = particle.radius * pulse;
        
        // Draw glow
        const gradient = this.ctx.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, radius * 2
        );
        gradient.addColorStop(0, particle.color);
        gradient.addColorStop(1, 'transparent');
        
        this.ctx.fillStyle = gradient;
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, radius * 2, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Draw core
        this.ctx.fillStyle = particle.color;
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.restore();
    }
    
    // Draw player (quantum field)
    drawPlayer() {
        this.ctx.save();
        
        // Draw field strength indicator
        const pulse = 1 + Math.sin(this.player.pulsePhase) * 0.3;
        
        // Outer field
        const gradient = this.ctx.createRadialGradient(
            this.player.x, this.player.y, 0,
            this.player.x, this.player.y, this.player.fieldStrength * pulse
        );
        gradient.addColorStop(0, 'rgba(0, 212, 255, 0.3)');
        gradient.addColorStop(1, 'transparent');
        
        this.ctx.fillStyle = gradient;
        this.ctx.beginPath();
        this.ctx.arc(this.player.x, this.player.y, this.player.fieldStrength * pulse, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Core
        this.ctx.fillStyle = this.player.color;
        this.ctx.beginPath();
        this.ctx.arc(this.player.x, this.player.y, this.player.radius * pulse, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Inner glow
        const innerGradient = this.ctx.createRadialGradient(
            this.player.x, this.player.y, 0,
            this.player.x, this.player.y, this.player.radius * pulse
        );
        innerGradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        innerGradient.addColorStop(1, 'transparent');
        
        this.ctx.fillStyle = innerGradient;
        this.ctx.beginPath();
        this.ctx.arc(this.player.x, this.player.y, this.player.radius * pulse * 0.5, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.restore();
    }
    
    // Draw effect
    drawEffect(effect) {
        this.ctx.save();
        
        const alpha = effect.life / effect.maxLife;
        const size = effect.size || 1.0;
        
        this.ctx.fillStyle = effect.color;
        this.ctx.globalAlpha = alpha;
        this.ctx.font = `${24 * size}px Orbitron`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        
        // Draw text shadow
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        this.ctx.fillText(effect.text, effect.x + 2, effect.y + 2);
        
        // Draw text
        this.ctx.fillStyle = effect.color;
        this.ctx.fillText(effect.text, effect.x, effect.y);
        
        this.ctx.restore();
    }
    
    // Main game loop
    gameLoop(currentTime = 0) {
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        
        if (this.gameState === 'playing') {
            // Update game time
            this.gameTime += deltaTime;
            
            // Spawn particles
            this.particleSpawnTimer += deltaTime;
            if (this.particleSpawnTimer > this.particleSpawnRate) {
                this.createParticle();
                this.particleSpawnTimer = 0;
            }
            
            // Update game objects
            this.updatePlayer();
            this.updateParticles(deltaTime);
            this.updateEffects(deltaTime);
        }
        
        // Always render
        this.render();
        
        // Continue loop
        requestAnimationFrame((time) => this.gameLoop(time));
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuantumParticleCollector();
});