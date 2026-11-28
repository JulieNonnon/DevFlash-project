# DevFlash-prototype

Prototype expérimental de l'application DevFlash

## Stack

- React
- Node.js
- Express
- PostgreSQL

## 🧪 Tests

Le frontend utilise Vitest et React Testing Library pour tester les fonctionnalités principales de l'application.

Les tests utilisent également :

- `jsdom` pour simuler un environnement navigateur ;
- `@testing-library/jest-dom` pour les assertions liées au DOM ;
- `@testing-library/user-event` pour simuler les interactions utilisateur.

### Lancer les tests en mode watch

Depuis le dossier `frontend` :

```bash
npm run test
```

🔹 Vitest reste actif et relance automatiquement les tests lorsqu'un fichier est modifié.

### Lancer les tests une seule fois

Depuis le dossier `frontend` :

```bash
npm run test:run
```

🔹 Vitest exécute l'ensemble des tests puis s'arrête.

### Organisation des fichiers de test

Pour ce prototype, les tests sont placés dans `src`, à proximité des fichiers qu'ils testent.

- `shuffle.test.ts` → teste l'utilitaire shuffle
- `Flashcard.test.tsx` → teste le comportement de la flashcard
- `Home.test.tsx` → teste le formulaire et la navigation vers Study
- `Study.test.tsx` → teste le parcours de flashcards et la navigation vers Completion

Cette organisation a été choisie car le projet reste volontairement petit et permet de retrouver facilement le test associé à chaque composant ou fonctionnalité.

Une organisation séparée pourrait être envisagée si le projet venait à prendre davantage d'ampleur.

### Configuration des tests

Le fichier `src/testSetup.ts` contient la configuration commune aux tests :

- `jest-dom` fournit des assertions adaptées au DOM ;
- `cleanup()` nettoie le DOM après chaque test ;
- `vi.clearAllMocks()` réinitialise les mocks après chaque test.

Le fichier `vitest.config.ts` configure l'environnement d'exécution des tests :

- `jsdom` simule un environnement navigateur ;
- `testSetup.ts` est exécuté avant les tests afin de charger la configuration commune.
