# Whack-A-Mole Game

A fun and interactive whack-a-mole game built with HTML, CSS, and JavaScript featuring smooth animations and an elite modern design.

## Features
- 🎨 Modern gradient design with glassmorphism effects
- 🎮 Smooth animations and transitions
- 📊 Real-time score tracking
- ⏱️ 10-second game rounds
- 📱 Fully responsive design
- 🎯 Anti-cheat system (isTrusted event validation)

## Technologies Used
- HTML5
- CSS3 (Gradients, Animations, Backdrop Filters)
- Vanilla JavaScript

## How to Play
1. Click the **Start** button to begin the game
2. Moles will randomly pop up from holes
3. Click on the moles quickly to score points
4. Each successful hit adds 1 point to your score
5. Game lasts for 10 seconds
6. Try to get the highest score possible!

## Installation & Setup

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Steps to Run
1. Clone the repository:
   ```bash
   git clone git@github.com:Aman-Rautela/whack-a-mole-game.git
   ```

2. Navigate to the project directory:
   ```bash
   cd whack-a-mole-game
   ```

3. Open `index.html` in your browser:
   - Double-click the file, OR
   - Right-click and select 'Open with Browser', OR
   - Use a local server (optional):
     ```bash
     npx serve
     ```

## Project Structure
```
whack-a-mole-game/
│
├── index.html          # Main HTML structure
├── wackAmole.css       # Styles and animations
├── wackAmole.js        # Game logic and functionality
└── README.md           # Project documentation
```

## Game Mechanics
- **Random Timing**: Moles appear at random intervals (200-1000ms)
- **Random Position**: Each mole pops up from a random hole
- **Anti-Repeat**: Same hole won't be selected twice in a row
- **Duration**: 10-second gameplay sessions

## Author
**Aman Rautela**
- GitHub: [@Aman-Rautela](https://github.com/Aman-Rautela)

## License
This project is open source and available under the MIT License.

## Contributing
Contributions, issues, and feature requests are welcome!

## Acknowledgments
- Inspired by the classic arcade game Whack-A-Mole
- SVG graphics embedded for seamless experience
