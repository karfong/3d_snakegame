# 🐍 Snake Game (React + Vite)

A modern, premium-styled implementation of the classic Snake game built with React and Vite.

## ✨ Features

- **Classic Gameplay**: Navigate the snake to eat food and grow longer.
- **Modern UI**: Dark mode aesthetic with neon accents and glow effects.
- **Score System**: Real-time score tracking and local storage persistence for high scores.
- **Responsive Grid**: Dynamic 20x20 grid layout.
- **Smooth Controls**: Support for both Arrow keys and WASD.
- **Pause Functionality**: Toggle game state with the Spacebar.

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository** (or download source):
   ```bash
   git clone <repository-url>
   cd snake-game
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## 🎮 How to Play

- **Objective**: Eat the red food particles to grow the snake and increase your score.
- **Controls**:
  - `Arrow Up` / `W` : Move Up
  - `Arrow Down` / `S` : Move Down
  - `Arrow Left` / `A` : Move Left
  - `Arrow Right` / `D` : Move Right
  - `Space` : Pause / Resume Game
- **Game Over**: The game ends if you hit the walls or collide with your own tail.

## 🛠️ Technologies Used

- **[React](https://reactjs.org/)**: UI Library
- **[Vite](https://vitejs.dev/)**: Build tool and dev server
- **CSS3**: Custom styling with CSS Variables and Flexbox/Grid

## 📂 Project Structure

```
src/
├── components/
│   ├── GameBoard.jsx       # Renders the grid and game entities
│   ├── ScoreBoard.jsx      # Displays current and high scores
│   └── GameOverModal.jsx   # Modal overlay for game over state
├── App.jsx                 # Main game logic and state management
├── index.css               # Global styles and theme variables
└── main.jsx                # Entry point
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
