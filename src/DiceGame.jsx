import React, { useState } from "react";
import dice1 from "./assets/dice1.jpg";
import dice2 from "./assets/dice2.jpg";
import dice3 from "./assets/dice3.jpg";
import dice4 from "./assets/dice4.jpg";
import dice5 from "./assets/dice5.png";
import dice6 from "./assets/dice6.jpg";
import "./DiceGame.css";

const diceImages = { 1: dice1, 2: dice2, 3: dice3, 4: dice4, 5: dice5, 6: dice6 };

export default function DiceGame() {
  const totalRounds = 3;

  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [turn, setTurn] = useState("player");
  const [currentDice, setCurrentDice] = useState(null);
  const [dicePosition, setDicePosition] = useState("center");
  const [winner, setWinner] = useState("");
  const [rolling, setRolling] = useState(false);

  const rollDice = () => Math.floor(Math.random() * 6) + 1;

  // 🧠 PLAYER ROLL
  const handlePlayerRoll = () => {
    if (turn !== "player" || rolling) return;
    setRolling(true);

    const result = rollDice();
    setDicePosition("left");
    setCurrentDice(result);

    setTimeout(() => {
      const newPlayerScore = playerScore + result;
      setPlayerScore(newPlayerScore);
      setRolling(false);
      setCurrentDice(null);
      setTurn("computer");

      // 👇 computer rolls after player (delay)
      setTimeout(() => handleComputerRoll(newPlayerScore, computerScore, currentRound), 1000);
    }, 1000);
  };

  // 🧠 COMPUTER ROLL
  const handleComputerRoll = (latestPlayerScore, latestComputerScore, round) => {
    setRolling(true);
    const result = rollDice();
    setDicePosition("right");
    setCurrentDice(result);

    setTimeout(() => {
      const newComputerScore = latestComputerScore + result;
      setComputerScore(newComputerScore);
      setCurrentDice(null);
      setRolling(false);

      // ✅ Calculate winner only after last round
      if (round === totalRounds) {
        let resultText = "";
        if (latestPlayerScore > newComputerScore) resultText = "🎉 You Win!";
        else if (newComputerScore > latestPlayerScore) resultText = "🤖 Computer Wins!";
        else resultText = "🤝 It's a Draw!";
        setWinner(resultText);
        setTurn("done");
      } else {
        // Move to next round safely
        setCurrentRound(round + 1);
        setTurn("player");
      }
    }, 1000);
  };

  const resetGame = () => {
    setPlayerScore(0);
    setComputerScore(0);
    setCurrentRound(1);
    setTurn("player");
    setWinner("");
    setCurrentDice(null);
    setDicePosition("center");
    setRolling(false);
  };

  return (
    <div className="game-container">
      <h1>🎲 Dice Battle</h1>
      <h3>
        Round {currentRound} / {totalRounds}
      </h3>

      <div className="score-section">
        <div className="player-side">
          <h2>You</h2>
          <p>Score: {playerScore}</p>
          {turn === "player" && !rolling && (
            <button className="btn" onClick={handlePlayerRoll}>
              Roll 🎲
            </button>
          )}
        </div>

        <div className="computer-side">
          <h2>Computer 🤖</h2>
          <p>Score: {computerScore}</p>
          {turn === "computer" && rolling && <p>Rolling...</p>}
        </div>
      </div>

      {currentDice && (
        <img
          src={diceImages[currentDice]}
          alt="dice"
          className={`dice-img ${dicePosition}`}
        />
      )}

      {winner && <h2 className="winner">{winner}</h2>}

      {winner && (
        <button className="btn restart-btn" onClick={resetGame}>
          Restart 🔁
        </button>
      )}
    </div>
  );
}
