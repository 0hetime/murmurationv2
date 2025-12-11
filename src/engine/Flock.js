import { Boid } from './Boid';

/**
 * Classe Flock - Gestionnaire de la nuée d'oiseaux
 * Gère la création, la mise à jour et les motifs de vol
 */
export class Flock {
  constructor() {
    this.boids = [];
    this.width = 800;
    this.height = 600;
    this.depth = 400;

    // Poids des comportements (modifiables via UI)
    this.separationWeight = 1.5;
    this.alignmentWeight = 1.0;
    this.cohesionWeight = 1.0;
  }

  /**
   * Ajouter un boid à la nuée
   */
  addBoid(x, y, z) {
    const boid = new Boid(x, y, z);
    this.boids.push(boid);
    return boid;
  }

  /**
   * Initialiser la nuée avec un nombre donné de boids
   */
  initialize(count, pattern = 'random') {
    this.boids = [];

    for (let i = 0; i < count; i++) {
      let x, y, z;

      switch (pattern) {
        case 'sphere':
          // Distribution sur une sphère
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          const radius = 200;
          x = radius * Math.sin(phi) * Math.cos(theta);
          y = radius * Math.sin(phi) * Math.sin(theta);
          z = radius * Math.cos(phi);
          break;

        case 'spiral':
          // Distribution en spirale
          const angle = i * 0.5;
          const spiralRadius = i * 2;
          x = spiralRadius * Math.cos(angle);
          y = i * 2 - count;
          z = spiralRadius * Math.sin(angle);
          break;

        case 'wave':
          // Distribution en vague
          const waveX = (i / count) * this.width - this.width / 2;
          const waveZ = (i / count) * this.depth - this.depth / 2;
          x = waveX;
          y = Math.sin(i * 0.1) * 100;
          z = waveZ;
          break;

        case 'tornado':
          // Distribution en tornade
          const tornadoAngle = i * 0.3;
          const tornadoRadius = (i / count) * 200;
          const tornadoHeight = (i / count) * this.height - this.height / 2;
          x = tornadoRadius * Math.cos(tornadoAngle);
          y = tornadoHeight;
          z = tornadoRadius * Math.sin(tornadoAngle);
          break;

        case 'random':
        default:
          // Distribution aléatoire
          x = Math.random() * this.width - this.width / 2;
          y = Math.random() * this.height - this.height / 2;
          z = Math.random() * this.depth - this.depth / 2;
          break;
      }

      this.addBoid(x, y, z);
    }
  }

  /**
   * Mettre à jour tous les boids
   */
  update() {
    for (const boid of this.boids) {
      // Appliquer les règles de flocking
      boid.flock(this.boids, this.separationWeight, this.alignmentWeight, this.cohesionWeight);

      // Mettre à jour la position
      boid.update();

      // Gérer les bords
      boid.edges(this.width, this.height, this.depth);
    }
  }

  /**
   * Définir les dimensions de l'espace de simulation
   */
  setDimensions(width, height, depth) {
    this.width = width;
    this.height = height;
    this.depth = depth;
  }

  /**
   * Définir les poids des comportements
   */
  setWeights(separation, alignment, cohesion) {
    this.separationWeight = separation;
    this.alignmentWeight = alignment;
    this.cohesionWeight = cohesion;
  }

  /**
   * Définir la vitesse maximale de tous les boids
   */
  setMaxSpeed(speed) {
    for (const boid of this.boids) {
      boid.setMaxSpeed(speed);
    }
  }

  /**
   * Définir le rayon de perception de tous les boids
   */
  setPerceptionRadius(radius) {
    for (const boid of this.boids) {
      boid.setPerceptionRadius(radius);
    }
  }

  /**
   * Appliquer un motif prédéfini à la nuée existante
   */
  applyPattern(pattern) {
    const count = this.boids.length;
    this.initialize(count, pattern);
  }

  /**
   * Obtenir le nombre de boids
   */
  getCount() {
    return this.boids.length;
  }

  /**
   * Réinitialiser la nuée
   */
  reset() {
    this.boids = [];
  }

  /**
   * Obtenir la configuration actuelle
   */
  getConfiguration() {
    return {
      count: this.boids.length,
      separationWeight: this.separationWeight,
      alignmentWeight: this.alignmentWeight,
      cohesionWeight: this.cohesionWeight,
      maxSpeed: this.boids.length > 0 ? this.boids[0].maxSpeed : 2.0,
      perceptionRadius: this.boids.length > 0 ? this.boids[0].perceptionRadius : 50
    };
  }

  /**
   * Charger une configuration
   */
  loadConfiguration(config) {
    this.initialize(config.count || 1000, 'random');
    this.setWeights(
      config.separationWeight || 1.5,
      config.alignmentWeight || 1.0,
      config.cohesionWeight || 1.0
    );
    this.setMaxSpeed(config.maxSpeed || 2.0);
    this.setPerceptionRadius(config.perceptionRadius || 50);
  }
}
