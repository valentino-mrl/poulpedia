# Poulpédia

La culture générale, une plongée par jour. Appli web installable, qui marche hors ligne : aucun serveur, aucune base de données, aucune clé.

**Jouer : https://valentino-mrl.github.io/poulpedia/**

## Installer

- **iPhone** : ouvrir l'adresse dans Safari, Partager, « Sur l'écran d'accueil ».
- **Android** : ouvrir l'adresse dans Chrome, menu, « Installer l'application ».
- **Ordinateur** : icône d'installation dans la barre d'adresse de Chrome ou Edge. Safari : Fichier, « Ajouter au Dock ».

La progression, le prénom, les réglages et le carnet restent dans l'appareil. Profil > Sauvegarde permet de la copier vers un autre.

## Ajouter des questions

Dans l'appli : Défis > Mes questions. Une par une, ou en collant une liste :

    question | bonne | mauvaise | mauvaise | mauvaise | explication

## Modifier le code

- Leçons : `questions-1.js` à `questions-8.js`. Collections, dates et airs : `collections.js` et `collections-2.js`. « Ce jour-là » : `jours.js`.
- Dessins : `art.js` et `art-2.js` (aquarium, planches d'anatomie, costumes de saison). Constellations : `ciel.js`.
- Jeu : `app.js` (progression et réglages), `ecrans.js` (pages), `jeu.js` (parties), `arcade.js` (quêtes, gardiens, mini-jeux, sons, premier lancement), `engine.js` (questions).
- Photos et contextes « Pour comprendre » : `contexte-1.js` à `contexte-4.js`, affichés par `contexte.js`. `outils/photos.cjs` télécharge les photos libres depuis Wikimedia Commons, avec leurs crédits (`credits.js`).
- Anecdotes, zones et rangs : `tresors.js`. Tenues, phrases du poulpe, rappel et voix : `perso.js`.
- Ajouter toujours **à la fin** des listes : la progression est rangée par position.
- À chaque envoi sur `main`, une action GitHub refait `drapeaux.js`, `polices/`, `icons/` et `sw.js`. À la main : `cd outils && npm install && npm run preparer`.

## Crédits

Pays : world-countries (ODbL). Drapeaux : flag-icons (MIT). Carte : Natural Earth, via world-atlas. Étoiles : d3-celestial, Olaf Frohn (BSD). Polices : Baloo 2 et Figtree (OFL). Photos : Wikimedia Commons, auteur et licence indiqués sous chaque photo et dans `credits.js`.

## Droits

© 2026 Valentino Merlo Intilla. Tous droits réservés pour le code, les textes, les questions et les dessins, hors ressources citées ci-dessus.
