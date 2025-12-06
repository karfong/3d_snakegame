import React from 'react';
import './ScoreBoard.css';

const ScoreBoard = ({ score, highScore }) => {
  return (
    <div className="score-board">
      <div className="score-item">
        <span className="label">SCORE</span>
        <span className="value">{score}</span>
      </div>
      <div className="score-item">
        <span className="label">HIGH SCORE</span>
        <span className="value">{highScore}</span>
      </div>
    </div>
  );
};

export default ScoreBoard;
