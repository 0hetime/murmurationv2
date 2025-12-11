# Murmuration - Simulation 3D de Vol d'Oiseaux

Application Windows desktop de simulation et visualisation 3D de murmurations d'oiseaux, développée avec Electron, React et Three.js.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Platform](https://img.shields.io/badge/platform-Windows%2010%2F11-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 📋 Fonctionnalités

### Simulation 3D Haute Performance
- ✅ Implémentation des algorithmes de flocking de Reynolds (séparation, alignement, cohésion)
- ✅ Rendu WebGL/Three.js optimisé pour GPU
- ✅ Support jusqu'à 10,000+ oiseaux simultanés
- ✅ Caméra interactive (rotation, zoom, panoramique)
- ✅ Modèles 3D d'oiseaux avec géométrie simple mais réaliste

### Interface Utilisateur
- ✅ Fenêtre redimensionnable et mode plein écran (F11)
- ✅ Barre de menu Windows classique
- ✅ Panneau de contrôle avec sliders pour :
  - Nombre d'oiseaux (50 à 10,000)
  - Vitesse de déplacement
  - Rayon de perception
  - Poids des comportements (séparation, alignement, cohésion)
- ✅ Boutons Play/Pause/Reset
- ✅ Sélecteur de motifs prédéfinis (spirale, vague, sphère, tornade, aléatoire)
- ✅ Raccourcis clavier (Espace, R, F11)
- ✅ Statistiques en temps réel (FPS, nombre d'oiseaux)

### Fonctionnalités Desktop
- ✅ Sauvegarde/Chargement de configurations (.json)
- ✅ Export de screenshots (PNG)
- ✅ Intégration avec l'Explorateur Windows
- ✅ Menu "À propos" avec informations

## 🛠️ Stack Technique

- **Electron** - Framework pour applications desktop
- **React** - Bibliothèque UI
- **Three.js** - Rendu 3D WebGL
- **Webpack** - Bundler de modules
- **Electron Builder** - Création d'installateurs Windows

## 📦 Installation pour Développement

### Prérequis

- Node.js 18+ ([télécharger](https://nodejs.org/))
- npm 9+ (inclus avec Node.js)
- Windows 10/11 (pour le build Windows)

### Étapes d'installation

1. **Cloner le repository**
```bash
git clone <repository-url>
cd murmurationv2
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Créer l'icône (optionnel)**

   Placez un fichier `icon.ico` dans le dossier `build/`. Voir `build/README-ICON.md` pour les instructions.

## 🚀 Démarrage

### Mode Développement

```bash
npm run dev
```

Cela lancera :
- Webpack dev server sur http://localhost:3000
- Electron en mode développement avec hot reload

### Build de Production

```bash
# Build complet de l'application
npm run build

# Générer l'installateur Windows (.exe)
npm run build:win
```

L'installateur sera généré dans le dossier `dist-installer/` :
- `Murmuration-Setup-1.0.0.exe` - Installateur NSIS
- Taille estimée : ~120-150 MB

## 🎮 Utilisation

### Contrôles Souris

- **Clic gauche + glisser** : Rotation de la caméra
- **Clic droit + glisser** : Panoramique
- **Molette** : Zoom avant/arrière

### Raccourcis Clavier

- **Espace** : Démarrer/Pause la simulation
- **R** : Réinitialiser la simulation
- **F11** : Mode plein écran
- **Ctrl+S** : Sauvegarder la configuration
- **Ctrl+O** : Ouvrir une configuration
- **Ctrl+E** : Exporter un screenshot
- **Ctrl+N** : Nouvelle simulation
- **Alt+F4** : Quitter

### Panneau de Contrôle

#### Paramètres Principaux
- **Nombre d'oiseaux** : Ajustez la taille de la nuée (50-10,000)
- **Vitesse de déplacement** : Contrôle la vitesse de vol (0.5-5.0)
- **Rayon de perception** : Distance de détection des voisins (20-150)

#### Poids des Comportements
- **Séparation** : Force d'évitement des collisions (0-3)
- **Alignement** : Force d'alignement avec les voisins (0-3)
- **Cohésion** : Force de regroupement (0-3)

#### Motifs Prédéfinis
- **Aléatoire** : Distribution spatiale aléatoire
- **Sphère** : Formation sphérique
- **Spirale** : Formation en spirale ascendante
- **Vague** : Formation ondulée
- **Tornade** : Formation en vortex

## 📁 Structure du Projet

```
murmurationv2/
├── src/
│   ├── main/              # Processus principal Electron
│   │   └── main.js        # Point d'entrée Electron
│   ├── renderer/          # Processus de rendu
│   │   ├── index.html     # Template HTML
│   │   ├── index.js       # Point d'entrée React
│   │   └── ThreeScene.js  # Gestion de la scène 3D
│   ├── components/        # Composants React
│   │   ├── App.jsx        # Composant principal
│   │   ├── App.css
│   │   ├── ControlPanel.jsx
│   │   └── ControlPanel.css
│   ├── engine/            # Moteur de simulation
│   │   ├── Boid.js        # Classe oiseau individuel
│   │   └── Flock.js       # Gestionnaire de nuée
│   └── video/             # Module analyse vidéo (future)
├── build/                 # Ressources Windows
│   ├── icon.ico          # Icône de l'application
│   └── README-ICON.md
├── dist/                  # Build de l'application
├── dist-installer/        # Installateurs générés
├── webpack.main.config.js
├── webpack.renderer.config.js
├── package.json
├── LICENSE.txt
└── README.md
```

## 🔧 Configuration

### Modifier le package.json

Pour personnaliser l'application, modifiez les sections suivantes dans `package.json` :

```json
{
  "name": "murmuration-windows",
  "version": "1.0.0",
  "description": "...",
  "author": "Votre Nom",
  "build": {
    "appId": "com.votrecompany.murmuration",
    "productName": "Murmuration"
  }
}
```

### Personnaliser l'installateur NSIS

Modifiez la section `nsis` dans `package.json` :

```json
"nsis": {
  "oneClick": false,
  "allowToChangeInstallationDirectory": true,
  "createDesktopShortcut": true,
  "createStartMenuShortcut": true
}
```

## 🐛 Résolution des Problèmes

### L'application ne démarre pas

1. Vérifiez que toutes les dépendances sont installées :
   ```bash
   npm install
   ```

2. Supprimez `node_modules` et réinstallez :
   ```bash
   rm -rf node_modules
   npm install
   ```

### Performances faibles (FPS < 30)

1. Réduisez le nombre d'oiseaux dans le panneau de contrôle
2. Fermez les autres applications gourmandes en ressources
3. Vérifiez que votre GPU est bien utilisé (mise à jour des drivers)

### Le build échoue

1. Assurez-vous d'avoir Node.js 18+
2. Vérifiez que vous êtes sur Windows pour créer un .exe
3. Essayez de nettoyer le cache :
   ```bash
   npm cache clean --force
   npm run build
   ```

### L'icône n'apparaît pas

1. Vérifiez que `build/icon.ico` existe
2. Reconstruisez l'application :
   ```bash
   npm run build:win
   ```

## 📊 Performances

### Configuration Recommandée

- **CPU** : Intel i5 / AMD Ryzen 5 ou supérieur
- **GPU** : Carte graphique dédiée avec support WebGL 2.0
- **RAM** : 8 GB minimum
- **OS** : Windows 10/11 64-bit

### Optimisations Appliquées

- Utilisation de `InstancedMesh` pour le rendu des oiseaux (future amélioration)
- Calculs de flocking optimisés avec limitation du rayon de perception
- Rendu GPU accéléré avec Three.js
- Désactivation des ombres pour meilleures performances
- Mode `powerPreference: 'high-performance'` pour WebGL

## 🚧 Roadmap / Améliorations Futures

### Phase 2 : Analyse Vidéo
- [ ] Import de vidéos locales (MP4, MOV, AVI, WMV)
- [ ] Extraction des paramètres de mouvement
- [ ] Application automatique à la simulation
- [ ] Intégration FFmpeg embarqué

### Phase 3 : Fonctionnalités Avancées
- [ ] Export d'animations (séquence d'images, GIF)
- [ ] Thème clair/sombre adaptatif
- [ ] Presets sauvegardés automatiquement
- [ ] Auto-updater intégré
- [ ] Support multi-langues
- [ ] Mode VR/AR (expérimental)

### Optimisations
- [ ] Utilisation de Web Workers pour les calculs
- [ ] Système de LOD (Level of Detail)
- [ ] Spatial hashing pour les calculs de voisinage
- [ ] InstancedMesh pour réduire les draw calls

## 📝 License

MIT License - voir le fichier [LICENSE.txt](LICENSE.txt)

## 👥 Contributeurs

- **Équipe Murmuration** - Développement initial

## 🙏 Remerciements

- **Craig Reynolds** - Pour les algorithmes de flocking originaux
- **Three.js Community** - Pour l'excellente bibliothèque 3D
- **Electron Team** - Pour le framework desktop

## 📧 Support

Pour signaler des bugs ou demander des fonctionnalités :
- Ouvrez une issue sur GitHub
- Envoyez un email à support@murmuration.app

---

**Bon vol avec Murmuration ! 🐦✨**
