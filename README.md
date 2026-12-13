# Portfolio, Maxime Périgny

Site statique, sans framework ni étape de build. Fond noir, un seul élément à l'écran à la fois.

```
index.html      Accueil : une suite de plans qui apparaissent au défilement
projects.html   Liste des projets, par année
project.html    Page d'un projet (project.html#identifiant)
contact.html    Contact
projets.js      LA liste des projets : c'est le fichier à modifier
style.css       Toute la mise en page
site.js         Le défilement de l'accueil et l'affichage des projets
img/            Photos allégées pour le web
fonts/          Polices Unbounded (titres) et Host Grotesk (texte), hébergées sur le site
outils/         Script pour préparer les photos
```

## Ajouter un projet

1. Préparer les photos (une photo de 30 Mo passe à environ 300 Ko) :
   ```bash
   python3 outils/preparer-images.py ~/Photos/mon-projet/*.jpg
   ```
   Les fichiers arrivent dans `img/`.
2. Dans `projets.js`, copier un bloc existant `{ ... },` et le modifier.
   L'ordre du fichier est l'ordre d'affichage. Les champs sont expliqués en haut du fichier.
3. Vérifier en local (voir plus bas), puis pousser.

Pour une vidéo YouTube, l'ID est la partie après `watch?v=`.
Pour une vidéo Cloudinary, mettre l'adresse du `.mp4` : l'image d'attente est prise automatiquement.

## Modifier l'accueil

L'accueil montre ton nom, la vidéo de démo, puis les 8 projets les plus récents,
c'est-à-dire les 8 premiers de `projets.js`. Un nouveau projet ajouté en haut du
fichier apparaît donc tout seul sur l'accueil.

Pour en montrer plus ou moins, change le chiffre de `data-recents="8"` dans `index.html`.

## Tester en local

```bash
python3 -m http.server 8000
```
puis ouvrir http://localhost:8000

## Remettre la page de maintenance

Dans `vercel.json`, dans `"redirects"` :
1. retirer la ligne qui renvoie `/maintenance` vers `/` ;
2. ajouter au début celle-ci :
```json
{ "source": "/((?!maintenance|api/).*)", "destination": "/maintenance", "permanent": false }
```
