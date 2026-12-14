<p align="center">
  <img src="public/logo.svg" width="96" alt="Emblème DawraLab : circuit, nœud et onde" />
</p>

<h1 align="center">DawraLab</h1>

<p align="center">
  <strong>Un laboratoire 3D de circuits électriques et de robotique, directement dans le navigateur.</strong><br>
  Assemblez des composants, reliez-les et observez le comportement de vos montages dans un espace de travail interactif.
</p>

<p align="center">
  <a href="https://github.com/medissaoui711/DawraLab"><img src="https://img.shields.io/badge/Projet-GitHub-1A2E1A?style=for-the-badge&logo=github" alt="Dépôt GitHub DawraLab"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/Licence-MIT-C9A227?style=for-the-badge" alt="Licence MIT"></a>
</p>

<p align="center">
  <strong>111</strong> composants · <strong>213</strong> exemples · <strong>69</strong> outils d’atelier · <strong>15</strong> missions · <strong>3</strong> langues · Gratuit et open source
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.ar.md">العربية</a> · <strong>Français</strong>
</p>

## Présentation

DawraLab réunit un simulateur de circuits électriques en 3D et plusieurs espaces d’expérimentation technique. L’application fonctionne dans le navigateur et conserve les projets localement sur l’appareil.

## Fonctionnalités principales

- **Atelier de circuits :** ajoutez des composants, reliez les bornes, observez le courant et lancez la simulation.
- **Composants interactifs :** sources d’alimentation, résistances, condensateurs, diodes, transistors, capteurs, moteurs, écrans et cartes programmables.
- **Visualisation 3D :** modèles interactifs et composants lumineux dans un espace de travail sombre.
- **Galerie d’exemples :** projets prêts à explorer, classés par thèmes et niveaux.
- **Leçons et missions :** explications des composants, défis guidés et progression locale.
- **Instruments de mesure :** multimètre, voltmètre, ampèremètre, sonde logique et oscilloscope.
- **Laboratoires spécialisés :** énergie électrique, hydraulique, télécommunications et simulation de pipelines.
- **Boîte à outils :** fiches pratiques, quiz et liste d’équipement.
- **Mode hors ligne :** prise en charge PWA lorsque l’application a été installée et mise en cache.

## Langues et sens de lecture

DawraLab propose trois langues : **arabe, anglais et français**. L’arabe utilise exclusivement le sens de lecture RTL. L’anglais et le français utilisent LTR.

## Démarrage local

Prérequis : Node.js et npm.

```bash
git clone https://github.com/medissaoui711/DawraLab.git
cd DawraLab
npm install
npm run dev
```

## Vérification

```bash
npm test
npm run lint
npm run build
```

## Technologies

React, TypeScript, Vite, Tailwind CSS, Zustand, React Flow, Three.js et Vitest.

## Stockage et limites

Les projets sont conservés localement dans le navigateur. L’application ne nécessite ni compte utilisateur ni service cloud pour les fonctions essentielles. Les simulations sont pédagogiques : elles ne remplacent pas des essais sur du matériel réel.

## Licence et provenance

DawraLab est distribué sous licence MIT. Le fichier [LICENSE](LICENSE) conserve l’avis de copyright d’origine et précise que le projet a été renommé et repensé de manière indépendante.
