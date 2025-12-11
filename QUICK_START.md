# 🚀 Guide de Démarrage Rapide

## Installation Rapide (5 minutes)

### 1️⃣ Installation des dépendances

Ouvrez PowerShell ou CMD dans le dossier du projet et exécutez :

```bash
npm install
```

**Note** : La première installation peut prendre 5-10 minutes car Electron (~130 MB) doit être téléchargé.

### 2️⃣ Lancement en mode développement

```bash
npm run dev
```

Une fenêtre Electron s'ouvrira avec la simulation 3D !

### 3️⃣ Build de l'installateur Windows

```bash
npm run build:win
```

L'installateur sera dans `dist-installer/Murmuration-Setup-1.0.0.exe`

---

## 🎯 Commandes Essentielles

| Commande | Description |
|----------|-------------|
| `npm install` | Installer les dépendances |
| `npm run dev` | Lancer en mode développement |
| `npm run build` | Compiler l'application |
| `npm run build:win` | Créer l'installateur Windows |

---

## ⚡ Test Rapide de la Simulation

1. Lancez `npm run dev`
2. Utilisez la souris pour faire tourner la caméra (clic gauche + glisser)
3. Ajustez le nombre d'oiseaux avec le slider (testez 500, 1000, 5000)
4. Essayez les motifs prédéfinis (Spirale, Tornade, Sphère)
5. Appuyez sur `Espace` pour mettre en pause
6. Appuyez sur `R` pour réinitialiser

---

## 🔧 Personnalisation Rapide

### Changer le nombre d'oiseaux par défaut

Éditez `src/components/App.jsx` ligne 17 :

```javascript
const [boidCount, setBoidCount] = useState(2000); // Changez 1000 en 2000
```

### Changer la couleur de fond

Éditez `src/renderer/ThreeScene.js` ligne 39 :

```javascript
this.scene.background = new THREE.Color(0x000033); // Bleu foncé
```

### Modifier les poids des comportements

Éditez `src/components/App.jsx` lignes 18-20 :

```javascript
const [separationWeight, setSeparationWeight] = useState(2.0); // Plus de séparation
const [alignmentWeight, setAlignmentWeight] = useState(1.5);
const [cohesionWeight, setCohesionWeight] = useState(0.8);
```

---

## 📊 Optimisation des Performances

### Pour PC bas de gamme (< 4 GB RAM)

Réduisez le nombre max d'oiseaux dans `src/components/ControlPanel.jsx` ligne 63 :

```jsx
max="5000"  // Au lieu de 10000
```

### Pour PC haut de gamme (> 16 GB RAM)

Augmentez la limite dans `src/components/ControlPanel.jsx` :

```jsx
max="20000"  // Au lieu de 10000
```

---

## 🎨 Créer une Icône Personnalisée

1. Créez une image PNG 512x512 pixels
2. Convertissez-la en .ico sur https://convertio.co/png-ico/
3. Placez `icon.ico` dans le dossier `build/`
4. Reconstruisez : `npm run build:win`

---

## 🐛 Dépannage Express

### Problème : "Module not found"
**Solution** : `npm install`

### Problème : Écran noir au démarrage
**Solution** : Vérifiez la console (F12) pour les erreurs JavaScript

### Problème : FPS < 30
**Solution** : Réduisez le nombre d'oiseaux à 500-1000

### Problème : L'app ne build pas
**Solution** :
```bash
npm cache clean --force
rm -rf node_modules
npm install
npm run build:win
```

---

## 📚 Documentation Complète

Voir [README.md](README.md) pour la documentation complète.

---

**Besoin d'aide ?** Ouvrez une issue sur GitHub !
