import * as THREE from 'three';

/**
 * Classe Boid - Représente un oiseau individuel dans la simulation
 * Implémente les règles de flocking de Reynolds : séparation, alignement, cohésion
 */
export class Boid {
  constructor(x, y, z) {
    // Position de l'oiseau
    this.position = new THREE.Vector3(x, y, z);

    // Vélocité (vitesse et direction)
    this.velocity = new THREE.Vector3(
      Math.random() * 2 - 1,
      Math.random() * 2 - 1,
      Math.random() * 2 - 1
    );
    this.velocity.normalize();

    // Accélération
    this.acceleration = new THREE.Vector3(0, 0, 0);

    // Paramètres de vol
    this.maxSpeed = 2.0;
    this.maxForce = 0.05;

    // Rayon de perception des voisins
    this.perceptionRadius = 50;
  }

  /**
   * Applique les règles de flocking
   */
  flock(boids, separationWeight, alignmentWeight, cohesionWeight) {
    const separation = this.separate(boids);
    const alignment = this.align(boids);
    const cohesion = this.cohere(boids);

    // Appliquer les poids pour chaque comportement
    separation.multiplyScalar(separationWeight);
    alignment.multiplyScalar(alignmentWeight);
    cohesion.multiplyScalar(cohesionWeight);

    // Ajouter les forces
    this.acceleration.add(separation);
    this.acceleration.add(alignment);
    this.acceleration.add(cohesion);
  }

  /**
   * RÈGLE 1: SÉPARATION
   * Éviter les collisions avec les voisins proches
   */
  separate(boids) {
    const desiredSeparation = 25;
    const steer = new THREE.Vector3(0, 0, 0);
    let count = 0;

    for (const other of boids) {
      const distance = this.position.distanceTo(other.position);

      if (other !== this && distance > 0 && distance < desiredSeparation) {
        // Calculer le vecteur pointant à l'opposé du voisin
        const diff = new THREE.Vector3()
          .subVectors(this.position, other.position)
          .normalize()
          .divideScalar(distance); // Plus le voisin est proche, plus la force est grande

        steer.add(diff);
        count++;
      }
    }

    if (count > 0) {
      steer.divideScalar(count);
    }

    if (steer.length() > 0) {
      steer.normalize().multiplyScalar(this.maxSpeed);
      steer.sub(this.velocity);
      steer.clampLength(0, this.maxForce);
    }

    return steer;
  }

  /**
   * RÈGLE 2: ALIGNEMENT
   * S'aligner avec la direction moyenne des voisins
   */
  align(boids) {
    const steer = new THREE.Vector3(0, 0, 0);
    let count = 0;

    for (const other of boids) {
      const distance = this.position.distanceTo(other.position);

      if (other !== this && distance > 0 && distance < this.perceptionRadius) {
        steer.add(other.velocity);
        count++;
      }
    }

    if (count > 0) {
      steer.divideScalar(count);
      steer.normalize().multiplyScalar(this.maxSpeed);
      steer.sub(this.velocity);
      steer.clampLength(0, this.maxForce);
    }

    return steer;
  }

  /**
   * RÈGLE 3: COHÉSION
   * Se diriger vers la position moyenne des voisins (centre de masse)
   */
  cohere(boids) {
    const steer = new THREE.Vector3(0, 0, 0);
    let count = 0;

    for (const other of boids) {
      const distance = this.position.distanceTo(other.position);

      if (other !== this && distance > 0 && distance < this.perceptionRadius) {
        steer.add(other.position);
        count++;
      }
    }

    if (count > 0) {
      steer.divideScalar(count);
      return this.seek(steer);
    }

    return steer;
  }

  /**
   * Chercher une cible (utilisé pour la cohésion)
   */
  seek(target) {
    const desired = new THREE.Vector3().subVectors(target, this.position);
    desired.normalize().multiplyScalar(this.maxSpeed);

    const steer = new THREE.Vector3().subVectors(desired, this.velocity);
    steer.clampLength(0, this.maxForce);

    return steer;
  }

  /**
   * Mise à jour de la position et de la vélocité
   */
  update() {
    // Mettre à jour la vélocité
    this.velocity.add(this.acceleration);
    this.velocity.clampLength(0, this.maxSpeed);

    // Mettre à jour la position
    this.position.add(this.velocity);

    // Réinitialiser l'accélération
    this.acceleration.multiplyScalar(0);
  }

  /**
   * Gestion des bords de l'espace de simulation (effet wraparound)
   */
  edges(width, height, depth) {
    if (this.position.x > width / 2) this.position.x = -width / 2;
    else if (this.position.x < -width / 2) this.position.x = width / 2;

    if (this.position.y > height / 2) this.position.y = -height / 2;
    else if (this.position.y < -height / 2) this.position.y = height / 2;

    if (this.position.z > depth / 2) this.position.z = -depth / 2;
    else if (this.position.z < -depth / 2) this.position.z = depth / 2;
  }

  /**
   * Définir la vitesse maximale
   */
  setMaxSpeed(speed) {
    this.maxSpeed = speed;
  }

  /**
   * Définir le rayon de perception
   */
  setPerceptionRadius(radius) {
    this.perceptionRadius = radius;
  }
}
