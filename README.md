# Deezer Music Explorer

Mini-application musicale réalisée avec **HTML, CSS et JavaScript**.  
Elle utilise l’**API Deezer** pour rechercher des titres, afficher des cartes musicales et écouter des extraits audio.

## Description

Deezer Music Explorer permet de rechercher un artiste, un titre ou un album.  
Les résultats sont affichés sous forme de cartes avec :

- pochette d’album ;
- titre de la chanson ;
- nom de l’artiste ;
- nom de l’album ;
- durée du titre ;
- bouton d’écoute de l’extrait ;
- lien vers Deezer.

## Fonctionnalités

- Recherche musicale via l’API Deezer.
- Affichage dynamique des résultats.
- Cartes UI modernes et responsive.
- Lecture d’un extrait audio de 30 secondes.
- Pause/reprise d’un extrait.
- Lien externe vers la page Deezer du titre.
- Mode clair / sombre.
- Sauvegarde du thème dans `localStorage`.
- Gestion des erreurs et des résultats vides.

## Technologies utilisées

- HTML5
- CSS3
- JavaScript Vanilla
- API Deezer
- JSONP pour interroger l’API depuis le navigateur
- GitHub Pages

## Prompt IA utilisé

```txt
Crée une mini-application musicale en HTML, CSS et JavaScript uniquement, sans framework.
L’application doit utiliser l’API Deezer pour rechercher des chansons, artistes ou albums.
Affiche les résultats sous forme de cartes UI avec image d’album, titre, artiste, album, durée, bouton pour écouter l’extrait audio de 30 secondes et lien vers Deezer.
Ajoute un design moderne, responsive, une bascule de thème clair/sombre, des animations fluides et une gestion des erreurs.
Génère aussi un README.md et une courte spécification de projet.
```

## Structure du projet

```txt
deezer-music-app/
├── index.html
├── style.css
├── script.js
├── README.md
├── PROJECT_SPEC.md
└── AI_PROMPT.md
```

## Lancer le projet localement

Ouvrir simplement le fichier `index.html` dans un navigateur.

## Déploiement avec GitHub Pages

1. Créer un repository GitHub nommé `deezer-music-app`.
2. Pousser le projet sur GitHub.
3. Aller dans **Settings > Pages**.
4. Dans **Build and deployment**, choisir :
   - Source : `Deploy from a branch`
   - Branch : `main`
   - Folder : `/root`
5. Cliquer sur **Save**.

URL attendue :

```txt
https://CADPRO-create.github.io/deezer-music-app/
```

## Auteur

Projet réalisé dans le cadre d’un exercice de création et déploiement d’une mini-application avec l’aide d’un outil d’intelligence artificielle.
