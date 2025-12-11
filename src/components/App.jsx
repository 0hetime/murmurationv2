import React, { useEffect, useRef, useState } from 'react';
import { ThreeScene } from '../renderer/ThreeScene';
import ControlPanel from './ControlPanel';
import './App.css';

const { ipcRenderer } = window.require ? window.require('electron') : { ipcRenderer: null };

/**
 * Composant principal de l'application
 */
const App = () => {
  const sceneContainerRef = useRef(null);
  const threeSceneRef = useRef(null);

  // États pour les contrôles
  const [boidCount, setBoidCount] = useState(1000);
  const [separationWeight, setSeparationWeight] = useState(1.5);
  const [alignmentWeight, setAlignmentWeight] = useState(1.0);
  const [cohesionWeight, setCohesionWeight] = useState(1.0);
  const [maxSpeed, setMaxSpeed] = useState(2.0);
  const [perceptionRadius, setPerceptionRadius] = useState(50);
  const [isRunning, setIsRunning] = useState(true);
  const [fps, setFps] = useState(0);
  const [controlPanelVisible, setControlPanelVisible] = useState(true);

  // Initialiser la scène Three.js
  useEffect(() => {
    if (sceneContainerRef.current && !threeSceneRef.current) {
      threeSceneRef.current = new ThreeScene(sceneContainerRef.current);
    }

    return () => {
      if (threeSceneRef.current) {
        threeSceneRef.current.dispose();
      }
    };
  }, []);

  // Mettre à jour le FPS
  useEffect(() => {
    const interval = setInterval(() => {
      if (threeSceneRef.current) {
        setFps(threeSceneRef.current.getFPS());
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  // Appliquer les changements de nombre d'oiseaux
  useEffect(() => {
    if (threeSceneRef.current) {
      threeSceneRef.current.resetSimulation(boidCount, 'random');
    }
  }, [boidCount]);

  // Appliquer les changements de poids
  useEffect(() => {
    if (threeSceneRef.current && threeSceneRef.current.flock) {
      threeSceneRef.current.flock.setWeights(separationWeight, alignmentWeight, cohesionWeight);
    }
  }, [separationWeight, alignmentWeight, cohesionWeight]);

  // Appliquer les changements de vitesse
  useEffect(() => {
    if (threeSceneRef.current && threeSceneRef.current.flock) {
      threeSceneRef.current.flock.setMaxSpeed(maxSpeed);
    }
  }, [maxSpeed]);

  // Appliquer les changements de rayon de perception
  useEffect(() => {
    if (threeSceneRef.current && threeSceneRef.current.flock) {
      threeSceneRef.current.flock.setPerceptionRadius(perceptionRadius);
    }
  }, [perceptionRadius]);

  // Gestionnaires d'événements IPC (communication avec le processus principal)
  useEffect(() => {
    if (!ipcRenderer) return;

    // Réinitialiser la simulation
    const handleReset = () => {
      handleReset();
    };

    // Basculer la simulation
    const handleToggle = () => {
      handleToggleSimulation();
    };

    // Appliquer un motif
    const handlePattern = (event, pattern) => {
      handleApplyPattern(pattern);
    };

    // Basculer le panneau de contrôle
    const handleTogglePanel = (event, visible) => {
      setControlPanelVisible(visible);
    };

    // Demande de sauvegarde de configuration
    const handleSaveRequest = () => {
      const config = {
        boidCount,
        separationWeight,
        alignmentWeight,
        cohesionWeight,
        maxSpeed,
        perceptionRadius
      };
      ipcRenderer.send('save-configuration', config);
    };

    // Charger une configuration
    const handleLoadConfig = (event, config) => {
      setBoidCount(config.boidCount || 1000);
      setSeparationWeight(config.separationWeight || 1.5);
      setAlignmentWeight(config.alignmentWeight || 1.0);
      setCohesionWeight(config.cohesionWeight || 1.0);
      setMaxSpeed(config.maxSpeed || 2.0);
      setPerceptionRadius(config.perceptionRadius || 50);
    };

    // Exporter un screenshot
    const handleExportScreenshot = () => {
      if (threeSceneRef.current) {
        const dataUrl = threeSceneRef.current.exportScreenshot();
        ipcRenderer.send('export-screenshot-data', dataUrl);
      }
    };

    ipcRenderer.on('reset-simulation', handleReset);
    ipcRenderer.on('toggle-simulation', handleToggle);
    ipcRenderer.on('apply-pattern', handlePattern);
    ipcRenderer.on('toggle-control-panel', handleTogglePanel);
    ipcRenderer.on('save-configuration-request', handleSaveRequest);
    ipcRenderer.on('load-configuration', handleLoadConfig);
    ipcRenderer.on('export-screenshot', handleExportScreenshot);

    return () => {
      ipcRenderer.removeListener('reset-simulation', handleReset);
      ipcRenderer.removeListener('toggle-simulation', handleToggle);
      ipcRenderer.removeListener('apply-pattern', handlePattern);
      ipcRenderer.removeListener('toggle-control-panel', handleTogglePanel);
      ipcRenderer.removeListener('save-configuration-request', handleSaveRequest);
      ipcRenderer.removeListener('load-configuration', handleLoadConfig);
      ipcRenderer.removeListener('export-screenshot', handleExportScreenshot);
    };
  }, [boidCount, separationWeight, alignmentWeight, cohesionWeight, maxSpeed, perceptionRadius]);

  // Raccourcis clavier
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case ' ':
          e.preventDefault();
          handleToggleSimulation();
          break;
        case 'r':
        case 'R':
          e.preventDefault();
          handleReset();
          break;
        case 'F11':
          e.preventDefault();
          // Le plein écran est géré par Electron
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Fonctions de contrôle
  const handleToggleSimulation = () => {
    if (threeSceneRef.current) {
      const running = threeSceneRef.current.toggleSimulation();
      setIsRunning(running);
    }
  };

  const handleReset = () => {
    if (threeSceneRef.current) {
      threeSceneRef.current.resetSimulation(boidCount, 'random');
    }
  };

  const handleApplyPattern = (pattern) => {
    if (threeSceneRef.current) {
      threeSceneRef.current.resetSimulation(boidCount, pattern);
    }
  };

  return (
    <div className="app">
      <div
        ref={sceneContainerRef}
        className="scene-container"
        style={{ width: controlPanelVisible ? 'calc(100vw - 320px)' : '100vw' }}
      />

      <ControlPanel
        boidCount={boidCount}
        setBoidCount={setBoidCount}
        separationWeight={separationWeight}
        setSeparationWeight={setSeparationWeight}
        alignmentWeight={alignmentWeight}
        setAlignmentWeight={setAlignmentWeight}
        cohesionWeight={cohesionWeight}
        setCohesionWeight={setCohesionWeight}
        maxSpeed={maxSpeed}
        setMaxSpeed={setMaxSpeed}
        perceptionRadius={perceptionRadius}
        setPerceptionRadius={setPerceptionRadius}
        isRunning={isRunning}
        onToggleSimulation={handleToggleSimulation}
        onReset={handleReset}
        onApplyPattern={handleApplyPattern}
        fps={fps}
        visible={controlPanelVisible}
      />

      <div className="loading-overlay" id="loading-overlay">
        <div className="loading-spinner"></div>
        <p>Initialisation de la simulation...</p>
      </div>
    </div>
  );
};

export default App;
