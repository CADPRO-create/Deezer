# Spécification de projet — Deezer Music Explorer

## 1. Nom du projet

Deezer Music Explorer

## 2. Objectif

Créer une mini-application musicale permettant de rechercher des titres depuis l’API Deezer et d’écouter des extraits audio.

## 3. Type d’application choisi

Application musicale utilisant l’API Deezer.

## 4. Cible utilisateur

Utilisateur souhaitant découvrir rapidement des chansons, artistes ou albums depuis une interface simple et responsive.

## 5. Fonctionnalités principales

### Recherche

- L’utilisateur saisit un titre, un artiste ou un album.
- L’application interroge l’API Deezer.
- Les résultats sont affichés dynamiquement.

### Cartes musicales

Chaque résultat affiche :

- image de l’album ;
- titre du morceau ;
- nom de l’artiste ;
- nom de l’album ;
- durée ;
- bouton pour écouter l’extrait ;
- lien vers Deezer.

### Lecture audio

- L’utilisateur peut lancer un extrait de 30 secondes.
- Un seul extrait est lu à la fois.
- Le bouton passe de lecture à pause.

### Interface

- Design moderne.
- Responsive mobile, tablette et desktop.
- Animations d’apparition.
- Mode clair et mode sombre.

### Gestion des erreurs

- Message si la recherche est trop courte.
- Message si aucun résultat n’est trouvé.
- Message en cas d’erreur API ou réseau.

## 6. Technologies

- HTML pour la structure.
- CSS pour le design responsive.
- JavaScript pour l’interactivité.
- API Deezer pour les données musicales.
- JSONP pour récupérer les données depuis le navigateur.
- GitHub Pages pour le déploiement.

## 7. Critères de réussite

- L’application fonctionne sans framework.
- La recherche Deezer retourne des résultats.
- Les cartes musicales s’affichent correctement.
- Les extraits audio peuvent être lus.
- Le projet est disponible sur GitHub.
- Le projet est déployé avec GitHub Pages.
