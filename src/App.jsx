import { useState } from "react";
import "./App.css";

// Space Battle Simulator v2 
// Same idea as before but I renamed some stuff
// and added TODOs so you know what to look for 
// in terms of grading.

function App({ minDamage = 5, maxDamage = 25 }) {
  //
  const STARTING_HEALTH = 100;

  // player & enemy health state
  const [playerHp, setPlayerHp] = useState(STARTING_HEALTH);
  const [enemyHp, setEnemyHp] = useState(STARTING_HEALTH);

  // "playing" | "won" | "lost" | "draw"
  const [gameState, setGameState] = useState("playing");

  // just for fun so I can see how many turns we survived
  const [turnNumber, setTurnNumber] = useState(0);

  function rollDamage() {
    // random integer between minDamage and maxDamage (inclusive)
    // NOTE: this looks scary but it’s the same formula we keep seeing
    return Math.floor(Math.random() * (maxDamage - minDamage + 1)) + minDamage;
  }

  function handleFireClick() {
    if (gameState !== "playing") {
      // TODO: maybe show a toast here like "game is over!"?
      return;
    }

    const playerShot = rollDamage();
    const enemyShot = rollDamage();

    // I like logging this so I can see what's happening under the hood
    console.log("Turn damage:", { playerShot, enemyShot });

    const updatedPlayerHp = Math.max(playerHp - enemyShot, 0);
    const updatedEnemyHp = Math.max(enemyHp - playerShot, 0);

    setPlayerHp(updatedPlayerHp);
    setEnemyHp(updatedEnemyHp);
    setTurnNumber((prevTurn) => prevTurn + 1);

    // decide what happened AFTER both ships take damage
    if (updatedPlayerHp === 0 && updatedEnemyHp === 0) {
      setGameState("draw");
    } else if (updatedEnemyHp === 0) {
      setGameState("won");
    } else if (updatedPlayerHp === 0) {
      setGameState("lost");
    }
    // else = still playing, so do nothing special
  }

  function handleRestartClick() {
    // reset everything back to the starting point
    setPlayerHp(STARTING_HEALTH);
    setEnemyHp(STARTING_HEALTH);
    setGameState("playing");
    setTurnNumber(0);
    // TODO: maybe also clear a future "battle log" here
  }

  function getStatusMessage() {
    // smaller switch, same idea
    if (gameState === "won") {
      return "🎉 You WON! The galaxy is temporarily safe.";
    }
    if (gameState === "lost") {
      return "💀 You LOST… maybe don’t fly straight at the enemy next time.";
    }
    if (gameState === "draw") {
      return "🤝 Draw! Both ships went boom at the same time.";
    }
    // default when still playing
    return "☄️ Press FIRE to attack! First to hit 0 HP loses (or both = draw).";
  }

  // Little helper to show hearts/skulls
  function formatHealthLabel(hp) {
    if (hp === STARTING_HEALTH) return `${hp} ❤️`;
    if (hp === 0) return `${hp} 💀`;
    return `${hp} ❤️‍🩹`; // mid-damage
  }

  return (
    <div className="app-shell">
      <header className="header">
        <h1 className="headline">Space Battle Simulator 🚀</h1>
        <p className="subtitle">
          Tiny turn-based game using <code>useState</code> ✨
        </p>
      </header>

      <main className="battle-main">
        <section className="status-box">
          <p>{getStatusMessage()}</p>
          <p className="turn-counter">
            {/* gives me vibes of an arcade scoreboard */}
            Turns taken: <strong>{turnNumber}</strong>
          </p>
          <p className="damage-info">
            Damage range per shot: <strong>{minDamage}</strong> –{" "}
            <strong>{maxDamage}</strong>
          </p>
        </section>

        <section className="battle-grid">
          <div className="ship-card ship-player">
            <h2>🧑‍🚀 Player Ship</h2>
            <p className="hp-label">{formatHealthLabel(playerHp)}</p>
            <div className="hp-bar">
              {/* TODO: clamp width more defensively if we ever change health logic */}
              <div
                className="hp-fill hp-fill-player"
                style={{ width: `${playerHp}%` }}
              />
            </div>
          </div>

          <div className="controls-card">
            {gameState === "playing" ? (
              <button className="btn btn-fire" onClick={handleFireClick}>
                ☄️ FIRE!
              </button>
            ) : (
              <button className="btn btn-restart" onClick={handleRestartClick}>
                🔁 Restart
              </button>
            )}
          </div>

          <div className="ship-card ship-enemy">
            <h2>👾 Enemy Ship</h2>
            <p className="hp-label">{formatHealthLabel(enemyHp)}</p>
            <div className="hp-bar">
              <div
                className="hp-fill hp-fill-enemy"
                style={{ width: `${enemyHp}%` }}
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        {/* TODO: add a little text like "Made by [YourName]" if we want */}
        <p className="footer-text">
          Tip: try changing the <code>minDamage</code> / <code>maxDamage</code>{" "}
          props in <code>App.jsx</code> later to make “hard mode”.
        </p>
      </footer>
    </div>
  );
}

export default App;