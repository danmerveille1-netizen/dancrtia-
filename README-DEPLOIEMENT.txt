# DANCRT IA — Cloudflare Pages + serveur API

## Ce que contient ce paquet
- `public/index.html` : interface DANCRT IA basée sur le dernier fichier fourni.
- `functions/api/[[path]].js` : API backend Cloudflare Pages Functions.
- `public/version.json` : version et plafond de durée.
- `wrangler.toml` : configuration Cloudflare Pages.

## Serveur
Après déploiement, `GET /api/health` doit renvoyer `status: ok`.
`GET /api/config` donne la version et l'état des fonctions qui nécessitent un fournisseur externe.

## Mises à jour automatiques
1. Dépose le contenu de ce dossier dans un dépôt GitHub.
2. Dans Cloudflare, crée un projet Pages et connecte ce dépôt GitHub.
3. Paramètres de build : commande de build vide ; dossier de sortie `public`.
4. Chaque nouveau commit sur la branche de production déclenchera un nouveau déploiement.
5. Pour mettre à jour le site, remplace les fichiers concernés dans GitHub et valide le commit.

Les mises à jour ne sont pas auto-écrites par le site : elles sont publiées automatiquement après un commit GitHub.

## Stockage cloud
Le stockage des projets n’est pas activé dans cette version. Il faut d’abord mettre en place des comptes utilisateurs, une authentification et une base de données privée. L’API refuse volontairement les écritures tant que cette protection n’est pas développée.

## Fournisseurs IA
Les images/vidéos humaines photoréalistes, la voix IA et la synchronisation labiale ne sont pas générées par ce backend générique.
Pour les activer, choisir un fournisseur, puis stocker son URL et sa clé dans les secrets Cloudflare (`AI_PROVIDER_URL`, `AI_PROVIDER_KEY`) et développer l'adaptateur API correspondant.
Ne jamais mettre une clé privée dans le HTML ou dans un dépôt public.

## Limites importantes
- Le plafond d'interface a été augmenté à 20 minutes (1200 secondes). Cela ne garantit pas qu'un navigateur mobile puisse rendre une vidéo de 20 minutes de façon fiable.
- Le site reste un prototype d'interface : le rendu humain photoréaliste, les voix IA et les vidéos IA nécessitent un fournisseur externe.
- Le backend est réellement défini dans le paquet, mais il ne sera connecté qu'après le déploiement Cloudflare.
