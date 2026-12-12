# Portfolio de Kader Mayaba

Portfolio personnel réalisé avec HTML, CSS et JavaScript.

## Tester en local

Ouvrir `index.html` dans un navigateur, ou lancer un serveur local :

```bash
python3 -m http.server 8080
```

Puis visiter [http://localhost:8080](http://localhost:8080).

## Publier automatiquement avec Netlify

1. Dans Netlify, choisir **Add new site** puis **Import an existing project**.
2. Connecter GitHub et autoriser l'accès au dépôt `kader20865/portfolio`.
3. Sélectionner la branche `main`. Aucun build n'est nécessaire pour ce site statique : le dossier de publication est `.` (racine du dépôt).
4. Valider le déploiement.

Ensuite, chaque `git push` sur `main` déclenchera automatiquement une nouvelle publication sur Netlify.
