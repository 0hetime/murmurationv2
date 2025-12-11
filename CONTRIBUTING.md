# Guide de Contribution

Merci de votre intérêt pour contribuer à Murmuration ! 🎉

## 🚀 Démarrage

1. **Fork** le repository
2. **Clone** votre fork
3. **Créez** une branche pour votre fonctionnalité (`git checkout -b feature/MaSuperFonctionnalite`)
4. **Committez** vos changements (`git commit -m 'Ajout de MaSuperFonctionnalite'`)
5. **Push** vers la branche (`git push origin feature/MaSuperFonctionnalite`)
6. **Ouvrez** une Pull Request

## 📝 Standards de Code

### JavaScript/React

- Utilisez ES6+ (arrow functions, destructuring, etc.)
- Nommage en camelCase pour les variables et fonctions
- Nommage en PascalCase pour les composants React
- Commentaires JSDoc pour les fonctions importantes

### Style

- Indentation : 2 espaces
- Points-virgules : obligatoires
- Guillemets : simples `'` pour JavaScript, doubles `"` pour JSX

### Structure des Composants React

```jsx
import React, { useState, useEffect } from 'react';
import './MonComposant.css';

/**
 * Description du composant
 */
const MonComposant = ({ prop1, prop2 }) => {
  const [state, setState] = useState(initialValue);

  useEffect(() => {
    // Effet secondaire
  }, [dependencies]);

  const handleAction = () => {
    // Logique
  };

  return (
    <div className="mon-composant">
      {/* JSX */}
    </div>
  );
};

export default MonComposant;
```

## 🧪 Tests

Avant de soumettre une PR, assurez-vous que :

- [ ] L'application démarre sans erreur (`npm run dev`)
- [ ] L'application se build correctement (`npm run build`)
- [ ] Les performances sont maintenues (FPS > 30 avec 1000 oiseaux)
- [ ] Aucune erreur dans la console
- [ ] Le code est formaté correctement

## 🐛 Rapporter des Bugs

Incluez dans votre rapport :

1. **Description** du bug
2. **Étapes pour reproduire**
3. **Comportement attendu** vs **comportement actuel**
4. **Screenshots** si applicable
5. **Environnement** (OS, version Node.js, version de l'app)

## ✨ Proposer des Fonctionnalités

Avant de commencer à coder une nouvelle fonctionnalité :

1. Vérifiez qu'elle n'existe pas déjà
2. Ouvrez une issue pour en discuter
3. Attendez l'approbation avant de coder

## 🎨 Domaines de Contribution

### Faciles (débutants)
- Documentation
- Traductions
- Corrections de typos
- Amélioration des messages d'erreur

### Moyens
- Nouveaux motifs de vol
- Amélioration de l'UI
- Optimisations de performance
- Nouveaux presets

### Avancés
- Analyse vidéo
- Algorithmes de flocking avancés
- Export d'animations
- Support multi-plateforme (macOS, Linux)

## 📚 Ressources Utiles

- [Documentation Three.js](https://threejs.org/docs/)
- [Documentation React](https://react.dev/)
- [Documentation Electron](https://www.electronjs.org/docs/latest)
- [Flocking Algorithms (Reynolds)](https://www.red3d.com/cwr/boids/)

## 🤝 Code de Conduite

- Soyez respectueux et inclusif
- Acceptez les critiques constructives
- Focalisez sur ce qui est meilleur pour le projet

## 📄 Licence

En contribuant, vous acceptez que vos contributions soient sous licence MIT.

---

**Merci pour vos contributions ! 🙏**
