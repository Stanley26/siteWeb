# Salsa Contigo – Site vitrine

Ce dépôt contient le site statique de Salsa Contigo. Tout le contenu est prêt à l'emploi dans les fichiers HTML, CSS et JavaScript situés à la racine du projet.

## Prérequis
- Navigateur moderne (Chrome, Firefox, Safari, Edge)
- **Optionnel** : Python 3 si vous souhaitez lancer un petit serveur local

## Accéder au site
1. **Méthode rapide** : double-cliquez sur `index.html` (ou faites un clic droit → « Ouvrir avec » → votre navigateur). Le site se chargera directement depuis le système de fichiers.
2. **Méthode recommandée** : servez le site via un serveur local pour profiter pleinement des animations et éviter certains blocages de fichiers locaux.
   ```bash
   cd /chemin/vers/siteWeb
   python -m http.server 8000
   ```
   Ensuite, ouvrez votre navigateur à l’adresse [http://localhost:8000](http://localhost:8000).

Les autres fichiers (`styles.css`, `script.js`, `logo.svg`) sont chargés automatiquement par `index.html`. Aucune étape de compilation n’est nécessaire.
