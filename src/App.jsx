import { motion } from 'framer-motion';
import { FaGithub, FaPalette, FaIdCard } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  // Box data
  const boxes = [
    { 
      id: 1, 
      text: "github", 
      icon: <FaGithub size={24} />,
      action: () => window.open('https://github.com', '_blank')
    },
    { 
      id: 2, 
      text: "design work", 
      icon: <FaPalette size={24} />,
      action: () => console.log("Design work clicked")
    },
    { 
      id: 3, 
      text: "credentials", 
      icon: <FaIdCard size={24} />,
      action: () => console.log("Credentials clicked")
    }
  ];

  // Game state
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [targetPosition, setTargetPosition] = useState({ x: 50, y: 50 });
  const [gameActive, setGameActive] = useState(false);

  // Game timer
  useEffect(() => {
    if (!gameActive || timeLeft <= 0) return;
    
    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, gameActive]);

  // Move target randomly
  const moveTarget = () => {
    if (!gameActive) return;
    
    setScore(score + 1);
    setTargetPosition({
      x: Math.random() * 80 + 10, // 10-90% range
      y: Math.random() * 50 + 25  // 25-75% range
    });
  };

  // Start game
  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameActive(true);
    setTargetPosition({
      x: Math.random() * 80 + 10,
      y: Math.random() * 50 + 25
    });
  };

  return (
    <div className="app-container">
      {/* Introduction */}
      <motion.div 
        className="intro-text"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Hi, I'm Nathan</h1>
        <p>Full Stack Developer | UI/UX Enthusiast</p>
      </motion.div>

      {/* Boxes */}
      <div className="box-container">
        {boxes.map((box) => (
          <motion.div
            key={box.id}
            className="box"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3, delay: box.id * 0.1 }}
            onClick={box.action}
          >
            <div className="box-icon">{box.icon}</div>
            <div className="box-text">{box.text}</div>
          </motion.div>
        ))}
      </div>

      {/* Game Section */}
      <div className="game-section">
        <h3>Quick Game: Click the Target!</h3>
        
        {!gameActive ? (
          <button className="game-button" onClick={startGame}>
            Start Game
          </button>
        ) : (
          <div className="game-stats">
            <p>Time: {timeLeft}s | Score: {score}</p>
            {timeLeft > 0 ? (
              <div 
                className="game-target"
                style={{
                  left: `${targetPosition.x}%`,
                  top: `${targetPosition.y}%`
                }}
                onClick={moveTarget}
              />
            ) : (
              <div className="game-over">
                <p>Game Over! Final Score: {score}</p>
                <button className="game-button" onClick={startGame}>
                  Play Again
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}