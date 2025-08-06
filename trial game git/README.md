# Quantum Particle Collector

A unique and innovative web-based game where you control a quantum field to collect particles and build complex quantum states!

## 🎮 Game Concept

**Quantum Particle Collector** is a completely original game concept that combines physics simulation with strategic gameplay. You control a quantum field that attracts particles from the edges of the screen. Different particles represent various quantum states and have different point values.

## 🎯 How to Play

### Controls
- **Mouse/Touch**: Move your quantum field to attract particles
- **Click/Tap**: Start the game from the menu
- **Pause Button**: Pause/resume the game
- **Sound Button**: Toggle sound effects

### Particle Types
- 🟢 **Green particles**: Basic quantum states (1 point)
- 🔵 **Blue particles**: Entangled pairs (3 points)
- 🟣 **Purple particles**: Superposition states (5 points)
- 🟡 **Yellow particles**: Quantum gates (10 points)
- 🔴 **Red particles**: Avoid these - they cause decoherence! (-5 points)

### Game Mechanics
1. **Quantum Field**: Your field attracts particles within its radius
2. **Particle Physics**: Particles move with realistic physics and are affected by your field
3. **Scoring System**: Collect positive particles to increase your score
4. **Level Progression**: Every 10 particles collected increases your level
5. **Increasing Difficulty**: Higher levels spawn particles faster and increase field strength

## 🚀 Features

### Core Gameplay
- **Real-time particle physics simulation**
- **Smooth mouse/touch controls**
- **Dynamic difficulty scaling**
- **Multiple particle types with different behaviors**
- **Visual particle effects and animations**

### Audio & Visual
- **Procedural sound effects** using Web Audio API
- **Particle glow effects** and animations
- **Smooth gradient backgrounds**
- **Responsive design** for desktop and mobile
- **Modern UI** with glassmorphism effects

### Technical Features
- **Pure front-end implementation** (no external engines)
- **Canvas-based rendering** for smooth graphics
- **Touch support** for mobile devices
- **Responsive design** that works on all screen sizes
- **Optimized performance** with efficient game loop

## 🛠️ Technical Implementation

### Architecture
- **Object-oriented design** with ES6 classes
- **Modular code structure** with clear separation of concerns
- **Event-driven input handling** for cross-platform compatibility
- **RequestAnimationFrame** for smooth 60fps rendering

### Key Components
- **QuantumParticleCollector**: Main game class
- **Particle System**: Handles particle creation, physics, and rendering
- **Audio System**: Procedural sound generation
- **Input Handler**: Mouse and touch event management
- **UI Manager**: Game state and overlay management

### Performance Optimizations
- **Efficient collision detection** using distance calculations
- **Object pooling** for particles and effects
- **Canvas optimization** with proper context management
- **Memory management** with automatic cleanup

## 🎨 Visual Design

### Color Scheme
- **Primary**: Cyan (#00d4ff) - Quantum field
- **Secondary**: Magenta (#ff00ff) - UI accents
- **Success**: Green (#00ff88) - Positive particles
- **Warning**: Yellow (#ffff00) - High-value particles
- **Danger**: Red (#ff4444) - Negative particles

### Typography
- **Orbitron**: Futuristic font for headings and game elements
- **Roboto**: Clean, readable font for UI text

### Effects
- **Gradient backgrounds** with animated color shifts
- **Glow effects** on particles and UI elements
- **Pulse animations** for dynamic visual feedback
- **Glassmorphism** design with backdrop blur effects

## 📱 Responsive Design

The game is fully responsive and works on:
- **Desktop computers** (mouse controls)
- **Tablets** (touch controls)
- **Mobile phones** (touch controls)
- **Different screen sizes** (adaptive layout)

## 🎵 Audio System

### Sound Effects
- **Particle collection**: Different tones based on particle type
- **Level up**: Celebratory sound sequence
- **Negative particles**: Warning tones
- **Game start**: Confirmation sound

### Implementation
- **Web Audio API** for real-time sound generation
- **Procedural audio** - no external audio files needed
- **Configurable volume** and sound toggle
- **Cross-browser compatibility**

## 🚀 Getting Started

1. **Open `index.html`** in a modern web browser
2. **Click "Start Game"** to begin
3. **Move your mouse/finger** to control the quantum field
4. **Collect particles** to increase your score
5. **Avoid red particles** that reduce your score
6. **Level up** by collecting 10 particles

## 🔧 Browser Requirements

- **Modern browser** with ES6 support
- **Canvas API** support
- **Web Audio API** support (optional, for sound effects)
- **Touch events** support (for mobile devices)

## 🎯 Game Strategy

### Beginner Tips
- Start by collecting green particles to build your score
- Use the field's attraction radius strategically
- Watch for red particles and avoid them
- Focus on blue and purple particles for higher scores

### Advanced Strategies
- Position yourself to attract multiple particles at once
- Use the field's edge to guide particles toward you
- Time your movements to catch fast-moving particles
- Prioritize yellow particles for maximum points

## 🏆 Scoring System

- **Green particles**: +1 point
- **Blue particles**: +3 points
- **Purple particles**: +5 points
- **Yellow particles**: +10 points
- **Red particles**: -5 points

### Level Progression
- **Level 1**: Basic gameplay
- **Level 2+**: Faster particle spawning
- **Level 5+**: Increased field strength
- **Level 10+**: Maximum difficulty

## 🎨 Customization

The game is designed to be easily customizable:
- **Particle types** can be modified in the `createParticle()` method
- **Visual effects** can be adjusted in the rendering methods
- **Game balance** can be tuned by changing spawn rates and point values
- **Audio** can be customized by modifying frequency and duration values

## 🔮 Future Enhancements

Potential features for future versions:
- **Power-ups** and special abilities
- **Multiplayer mode** with particle sharing
- **Achievement system** with unlockable content
- **Particle combinations** for bonus effects
- **Advanced physics** with particle interactions
- **Save/load** functionality for high scores

## 📄 License

This game is created as a demonstration of modern web technologies and game development techniques. Feel free to use, modify, and distribute as needed.

---

**Enjoy exploring the quantum realm!** 🌌
