import React from 'react';
import './ControlPanel.css';

/**
 * Composant ControlPanel - Panneau de contrôle latéral
 * Contient tous les sliders et boutons pour contrôler la simulation
 */
const ControlPanel = ({
  boidCount,
  setBoidCount,
  separationWeight,
  setSeparationWeight,
  alignmentWeight,
  setAlignmentWeight,
  cohesionWeight,
  setCohesionWeight,
  maxSpeed,
  setMaxSpeed,
  perceptionRadius,
  setPerceptionRadius,
  isRunning,
  onToggleSimulation,
  onReset,
  onApplyPattern,
  fps,
  visible
}) => {
  if (!visible) return null;

  return (
    <div className="control-panel">
      <div className="panel-header">
        <h2>Contrôles de Simulation</h2>
      </div>

      <div className="panel-section">
        <h3>Paramètres Principaux</h3>

        <div className="control-group">
          <label>
            Nombre d'oiseaux: <span className="value">{boidCount}</span>
          </label>
          <input
            type="range"
            min="50"
            max="10000"
            step="50"
            value={boidCount}
            onChange={(e) => setBoidCount(parseInt(e.target.value))}
            className="slider"
          />
        </div>

        <div className="control-group">
          <label>
            Vitesse de déplacement: <span className="value">{maxSpeed.toFixed(1)}</span>
          </label>
          <input
            type="range"
            min="0.5"
            max="5.0"
            step="0.1"
            value={maxSpeed}
            onChange={(e) => setMaxSpeed(parseFloat(e.target.value))}
            className="slider"
          />
        </div>

        <div className="control-group">
          <label>
            Rayon de perception: <span className="value">{Math.round(perceptionRadius)}</span>
          </label>
          <input
            type="range"
            min="20"
            max="150"
            step="5"
            value={perceptionRadius}
            onChange={(e) => setPerceptionRadius(parseFloat(e.target.value))}
            className="slider"
          />
        </div>
      </div>

      <div className="panel-section">
        <h3>Poids des Comportements</h3>

        <div className="control-group">
          <label>
            Séparation: <span className="value">{separationWeight.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0"
            max="3"
            step="0.1"
            value={separationWeight}
            onChange={(e) => setSeparationWeight(parseFloat(e.target.value))}
            className="slider separation"
          />
          <p className="help-text">Éviter les collisions</p>
        </div>

        <div className="control-group">
          <label>
            Alignement: <span className="value">{alignmentWeight.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0"
            max="3"
            step="0.1"
            value={alignmentWeight}
            onChange={(e) => setAlignmentWeight(parseFloat(e.target.value))}
            className="slider alignment"
          />
          <p className="help-text">S'aligner avec les voisins</p>
        </div>

        <div className="control-group">
          <label>
            Cohésion: <span className="value">{cohesionWeight.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0"
            max="3"
            step="0.1"
            value={cohesionWeight}
            onChange={(e) => setCohesionWeight(parseFloat(e.target.value))}
            className="slider cohesion"
          />
          <p className="help-text">Rester groupés</p>
        </div>
      </div>

      <div className="panel-section">
        <h3>Contrôles</h3>

        <div className="button-group">
          <button
            className={`control-button ${isRunning ? 'pause' : 'play'}`}
            onClick={onToggleSimulation}
          >
            {isRunning ? '⏸ Pause' : '▶ Démarrer'}
          </button>
          <button className="control-button reset" onClick={onReset}>
            🔄 Réinitialiser
          </button>
        </div>
      </div>

      <div className="panel-section">
        <h3>Motifs Prédéfinis</h3>

        <div className="pattern-grid">
          <button
            className="pattern-button"
            onClick={() => onApplyPattern('random')}
            title="Distribution aléatoire"
          >
            Aléatoire
          </button>
          <button
            className="pattern-button"
            onClick={() => onApplyPattern('sphere')}
            title="Distribution sphérique"
          >
            Sphère
          </button>
          <button
            className="pattern-button"
            onClick={() => onApplyPattern('spiral')}
            title="Formation en spirale"
          >
            Spirale
          </button>
          <button
            className="pattern-button"
            onClick={() => onApplyPattern('wave')}
            title="Formation en vague"
          >
            Vague
          </button>
          <button
            className="pattern-button"
            onClick={() => onApplyPattern('tornado')}
            title="Formation tornade"
          >
            Tornade
          </button>
        </div>
      </div>

      <div className="panel-section stats">
        <h3>Statistiques</h3>
        <div className="stat-item">
          <span className="stat-label">FPS:</span>
          <span className={`stat-value ${fps > 50 ? 'good' : fps > 30 ? 'medium' : 'bad'}`}>
            {fps}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Oiseaux:</span>
          <span className="stat-value">{boidCount}</span>
        </div>
      </div>

      <div className="panel-footer">
        <p className="shortcuts-hint">
          Raccourcis: Espace (pause) • R (reset) • F11 (plein écran)
        </p>
      </div>
    </div>
  );
};

export default ControlPanel;
