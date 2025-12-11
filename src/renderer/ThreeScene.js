import * as THREE from 'three';
import { Flock } from '../engine/Flock';

/**
 * Classe ThreeScene - Gère le rendu 3D avec Three.js
 * Crée la scène, la caméra, les lumières et le rendu des boids
 */
export class ThreeScene {
  constructor(container) {
    this.container = container;
    this.isRunning = true;
    this.flock = new Flock();

    // Statistiques de performance
    this.frameCount = 0;
    this.fps = 0;
    this.lastTime = performance.now();

    // Initialiser Three.js
    this.initScene();
    this.initCamera();
    this.initLights();
    this.initRenderer();
    this.initControls();
    this.initBoids();

    // Démarrer la boucle d'animation
    this.animate();

    // Gérer le redimensionnement
    window.addEventListener('resize', () => this.onWindowResize());
  }

  /**
   * Initialiser la scène
   */
  initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a0a0a);
    this.scene.fog = new THREE.Fog(0x0a0a0a, 400, 1000);

    // Ajouter une grille de référence
    const gridHelper = new THREE.GridHelper(800, 40, 0x444444, 0x222222);
    gridHelper.position.y = -300;
    this.scene.add(gridHelper);

    // Ajouter des axes de référence (optionnel, pour le debug)
    // const axesHelper = new THREE.AxesHelper(500);
    // this.scene.add(axesHelper);
  }

  /**
   * Initialiser la caméra
   */
  initCamera() {
    this.camera = new THREE.PerspectiveCamera(
      75,
      this.container.clientWidth / this.container.clientHeight,
      1,
      2000
    );
    this.camera.position.set(0, 0, 600);
    this.camera.lookAt(0, 0, 0);
  }

  /**
   * Initialiser les lumières
   */
  initLights() {
    // Lumière ambiante
    const ambientLight = new THREE.AmbientLight(0x404040, 1.5);
    this.scene.add(ambientLight);

    // Lumière directionnelle
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0);
    directionalLight.position.set(100, 100, 100);
    this.scene.add(directionalLight);

    // Lumière directionnelle 2 (contre-jour)
    const directionalLight2 = new THREE.DirectionalLight(0x6666ff, 0.5);
    directionalLight2.position.set(-100, -100, -100);
    this.scene.add(directionalLight2);

    // Lumière ponctuelle pour ajouter de la profondeur
    const pointLight = new THREE.PointLight(0xffffff, 0.8, 800);
    pointLight.position.set(0, 200, 0);
    this.scene.add(pointLight);
  }

  /**
   * Initialiser le renderer
   */
  initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });

    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.shadowMap.enabled = false; // Désactivé pour les performances
    this.container.appendChild(this.renderer.domElement);
  }

  /**
   * Initialiser les contrôles de la caméra (rotation, zoom, pan)
   */
  initControls() {
    this.controls = {
      isMouseDown: false,
      mouseButton: null,
      previousMousePosition: { x: 0, y: 0 },
      rotation: { x: 0, y: 0 },
      distance: 600,
      pan: { x: 0, y: 0 }
    };

    const canvas = this.renderer.domElement;

    // Mouse down
    canvas.addEventListener('mousedown', (e) => {
      this.controls.isMouseDown = true;
      this.controls.mouseButton = e.button;
      this.controls.previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    // Mouse up
    canvas.addEventListener('mouseup', () => {
      this.controls.isMouseDown = false;
      this.controls.mouseButton = null;
    });

    // Mouse move
    canvas.addEventListener('mousemove', (e) => {
      if (!this.controls.isMouseDown) return;

      const deltaX = e.clientX - this.controls.previousMousePosition.x;
      const deltaY = e.clientY - this.controls.previousMousePosition.y;

      if (this.controls.mouseButton === 0) {
        // Bouton gauche : rotation
        this.controls.rotation.y += deltaX * 0.005;
        this.controls.rotation.x += deltaY * 0.005;

        // Limiter la rotation verticale
        this.controls.rotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.controls.rotation.x));
      } else if (this.controls.mouseButton === 2) {
        // Bouton droit : panoramique
        this.controls.pan.x -= deltaX * 0.5;
        this.controls.pan.y += deltaY * 0.5;
      }

      this.controls.previousMousePosition = { x: e.clientX, y: e.clientY };
      this.updateCameraPosition();
    });

    // Mouse wheel : zoom
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.controls.distance += e.deltaY * 0.5;
      this.controls.distance = Math.max(100, Math.min(1500, this.controls.distance));
      this.updateCameraPosition();
    });

    // Désactiver le menu contextuel
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  /**
   * Mettre à jour la position de la caméra basée sur les contrôles
   */
  updateCameraPosition() {
    const x = this.controls.distance * Math.sin(this.controls.rotation.y) * Math.cos(this.controls.rotation.x);
    const y = this.controls.distance * Math.sin(this.controls.rotation.x);
    const z = this.controls.distance * Math.cos(this.controls.rotation.y) * Math.cos(this.controls.rotation.x);

    this.camera.position.set(
      x + this.controls.pan.x,
      y + this.controls.pan.y,
      z
    );
    this.camera.lookAt(this.controls.pan.x, this.controls.pan.y, 0);
  }

  /**
   * Initialiser les boids avec leurs mesh 3D
   */
  initBoids(count = 1000) {
    // Supprimer les anciens boids s'ils existent
    if (this.boidMeshes) {
      this.boidMeshes.forEach(mesh => this.scene.remove(mesh));
    }

    this.boidMeshes = [];

    // Initialiser la nuée
    this.flock.initialize(count, 'random');

    // Créer une géométrie d'oiseau (cône pointant vers l'avant)
    const geometry = new THREE.ConeGeometry(2, 8, 4);
    geometry.rotateX(Math.PI / 2);

    // Créer un mesh pour chaque boid
    for (const boid of this.flock.boids) {
      const material = new THREE.MeshPhongMaterial({
        color: new THREE.Color().setHSL(Math.random(), 0.7, 0.6),
        shininess: 30,
        flatShading: true
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.userData.boid = boid;

      this.scene.add(mesh);
      this.boidMeshes.push(mesh);
    }
  }

  /**
   * Boucle d'animation
   */
  animate() {
    requestAnimationFrame(() => this.animate());

    if (this.isRunning) {
      // Mettre à jour la simulation
      this.flock.update();

      // Mettre à jour les mesh des boids
      this.boidMeshes.forEach(mesh => {
        const boid = mesh.userData.boid;

        // Mettre à jour la position
        mesh.position.copy(boid.position);

        // Orienter le mesh dans la direction du mouvement
        if (boid.velocity.length() > 0) {
          mesh.lookAt(
            boid.position.x + boid.velocity.x,
            boid.position.y + boid.velocity.y,
            boid.position.z + boid.velocity.z
          );
        }
      });
    }

    // Calculer le FPS
    this.frameCount++;
    const currentTime = performance.now();
    if (currentTime >= this.lastTime + 1000) {
      this.fps = Math.round((this.frameCount * 1000) / (currentTime - this.lastTime));
      this.frameCount = 0;
      this.lastTime = currentTime;
    }

    // Rendu de la scène
    this.renderer.render(this.scene, this.camera);
  }

  /**
   * Gérer le redimensionnement de la fenêtre
   */
  onWindowResize() {
    this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
  }

  /**
   * Basculer la simulation (play/pause)
   */
  toggleSimulation() {
    this.isRunning = !this.isRunning;
    return this.isRunning;
  }

  /**
   * Réinitialiser la simulation
   */
  resetSimulation(count, pattern = 'random') {
    this.initBoids(count);
  }

  /**
   * Obtenir le FPS actuel
   */
  getFPS() {
    return this.fps;
  }

  /**
   * Exporter un screenshot
   */
  exportScreenshot() {
    return this.renderer.domElement.toDataURL('image/png');
  }

  /**
   * Nettoyer les ressources
   */
  dispose() {
    this.renderer.dispose();
    this.boidMeshes.forEach(mesh => {
      mesh.geometry.dispose();
      mesh.material.dispose();
    });
  }
}
