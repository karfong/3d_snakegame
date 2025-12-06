import React from 'react';
import './GameOverModal.css';

const GameOverModal = ({ score, onRestart }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>GAME OVER</h2>
        <p>Final Score: <span className="highlight">{score}</span></p>
        <button onClick={onRestart} className="restart-btn">
          Play Again
        </button>
      </div>
    </div>
  );
};

export default GameOverModal;
