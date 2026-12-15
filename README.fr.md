<p align="center">
  <a href="https://github.com/medissaoui711/DawraLab"><img src="public/logo.svg" width="96" alt="Emblème DawraLab : circuit, nœud et onde" /></a>
</p>

<h1 align="center">DawraLab</h1>

<p align="center">
  <strong>Un laboratoire 3D de circuits électriques et de robotique, directement dans le navigateur.</strong><br>
  Assemblez des composants, reliez-les par des fils et observez le comportement de vos montages dans un espace de travail interactif.
</p>

<p align="center">
  <a href="https://dawralab.pages.dev/">▶ Ouvrir DawraLab</a>
</p>

<p align="center">
  <a href="https://github.com/medissaoui711/DawraLab"><img src="https://img.shields.io/github/stars/medissaoui711/DawraLab?style=for-the-badge&logo=github&label=Étoiles%20GitHub&color=1A2E1A" alt="DawraLab sur GitHub"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/Licence-MIT-C9A227?style=for-the-badge" alt="Licence MIT"></a>
</p>

<p align="center">
  <strong>111</strong> composants · <strong>213</strong> projets d’exemple · <strong>69</strong> outils d’atelier · <strong>15</strong> missions · <strong>3</strong> langues · gratuit et open source
</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.ar.md">العربية</a> · <strong>Français</strong>
</p>

<p align="center">
  <a href="docs/images/demo.gif"><img src="docs/images/demo.gif" width="900" alt="Création et simulation d’un circuit dans DawraLab"></a><br>
  <sub>Construisez un circuit et observez le comportement de ses composants pendant la simulation.</sub>
</p>

## Présentation

DawraLab réunit un simulateur de circuits électriques en 3D et plusieurs espaces d’expérimentation technique. L’application fonctionne dans le navigateur et conserve les projets localement sur l’appareil. Elle associe un parcours d’apprentissage guidé à un espace de travail destiné à l’exploration technique.

## Explorer le laboratoire

- **Atelier de circuits :** ajoutez des composants, reliez leurs bornes, observez le courant et lancez la simulation.
- **Composants interactifs :** sources d’alimentation, résistances, condensateurs, diodes, transistors, capteurs, moteurs, écrans et cartes programmables.
- **Visualisation 3D :** modèles interactifs et composants lumineux dans un espace de travail.
- **Galerie d’exemples :** projets prêts à explorer, classés par thèmes et niveaux.
- **Leçons et missions :** explications des composants, défis guidés et progression enregistrée localement.
- **Instruments de mesure :** multimètre, voltmètre, ampèremètre, sonde logique et oscilloscope.
- **Laboratoires spécialisés :** énergie électrique, hydraulique, télécommunications et simulation de pipelines.
- **Boîte à outils :** fiches pratiques, quiz et liste d’équipement pour l’atelier.
- **Mise en cache PWA :** le service worker et le manifeste sont inclus ; le fonctionnement hors ligne doit encore être vérifié sur une version déployée.

## Les espaces et les outils

### Atelier de circuits et composants

DawraLab propose 111 composants répartis en dix groupes : alimentation, cartes, commandes, composants électroniques, logique, sorties, écrans, capteurs, communications et instruments. Faites glisser un composant sur la carte, puis reliez les bornes. Le moteur de simulation calcule le comportement du circuit et affiche les mesures disponibles.

### Cartes programmables et code

Explorez des cartes telles que Arduino, ESP32, Raspberry Pi Pico et micro:bit, ainsi que des composants logiques et des contrôleurs industriels présents dans les exemples. Selon la cible, l’application présente du code déterministe associé aux actions et aux broches sélectionnées.

### Instruments, écrans et communications

Utilisez des instruments virtuels pour observer les tensions, les courants, les signaux et les états logiques. Les écrans, matrices LED, modules sans fil et exemples de réseaux permettent d’explorer différentes formes de sortie et de communication.

### Leçons, missions et boîte à outils

Chaque composant peut être accompagné d’une explication pédagogique, de faits pratiques et de valeurs issues de la simulation. Les missions proposent des objectifs à réaliser sur la carte. La boîte à outils présente 69 outils d’atelier, des règles de sécurité, un quiz et une liste de matériel de départ.

### Laboratoires d’ingénierie

- **Laboratoire d’énergie :** explorez la production, le transport et la distribution de l’électricité, ainsi que les notions de courant alternatif et de réseau.
- **Laboratoire hydraulique :** étudiez la pression, le débit, les réseaux de tuyauterie et les machines hydrauliques.
- **Laboratoire télécom :** découvrez les appels, les ondes, la modulation, les réseaux mobiles et la couverture.
- **Laboratoire Pipeline :** importez ou examinez un workflow sous forme de texte, visualisez ses dépendances et simulez son déroulement. Il s’agit d’une simulation pédagogique : aucun workflow réel n’est exécuté.

## Langues et sens de lecture

DawraLab propose trois langues : **arabe, anglais et français**. L’arabe est la langue par défaut et utilise le sens de lecture RTL. L’anglais et le français utilisent LTR. Le choix de la langue se fait depuis la barre d’outils de l’application.

## Fonctionnalités d’IA expérimentales

Le tableau IA peut utiliser un modèle local via [Ollama](https://ollama.com). Cette fonction est facultative et expérimentale ; les fonctions essentielles de l’application ne dépendent pas de la disponibilité d’Ollama.

Pour l’essayer :
1. Installez Ollama depuis [ollama.com](https://ollama.com) et démarrez le service local.
2. Téléchargez un modèle compatible, par exemple avec `ollama pull gemma3:4b`.
3. Ouvrez DawraLab, ajoutez une carte IA ou chargez un exemple correspondant, puis ouvrez son panneau de discussion.

La disponibilité dépend du modèle installé, de la configuration locale et de la compatibilité du navigateur. DawraLab ne doit pas être considéré comme un service d’inférence cloud.

## Accès et installation

- **Code source :** consultez le [dépôt DawraLab sur GitHub](https://github.com/medissaoui711/DawraLab).
- **Plateforme en ligne :** ouvrez [DawraLab](https://dawralab.pages.dev/) pour accéder à l’application hébergée.
- **PWA et mode hors ligne :** le manifeste et le service worker sont présents, mais l’installation et le fonctionnement hors ligne restent à vérifier sur une version déployée et approuvée.

## Installation locale

Prérequis : Node.js 22.12 ou version ultérieure et npm.

```bash
git clone https://github.com/medissaoui711/DawraLab.git
cd DawraLab
npm install
npm run dev
```

L’application de développement est généralement accessible à l’adresse `http://localhost:5173`.

## Vérification du projet

```bash
npm test
npm run lint
npm run build
```

| Commande | Description |
| --- | --- |
| `npm run dev` | Démarre le serveur de développement avec rechargement à chaud. |
| `npm test` | Exécute les tests unitaires avec Vitest. |
| `npm run lint` | Vérifie le code avec oxlint. |
| `npm run build` | Vérifie les types TypeScript et génère le site dans `dist/`. |

## Technologies

React, TypeScript, Vite, React Flow, Three.js (React Three Fiber), Tailwind CSS, shadcn/ui, Zustand et Vitest. Le moteur de circuit est un solveur d’analyse nodale situé dans `src/circuit/solver.ts`. Le document [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) présente l’organisation du code, la simulation, les modèles 3D et le tableau IA.

## Stockage, sécurité et limites

Les projets et préférences sont conservés localement dans le navigateur. Les fonctions essentielles ne nécessitent ni compte utilisateur ni service cloud. Les données locales dépendent du profil et du stockage du navigateur ; elles ne constituent pas une sauvegarde cloud et ne sont pas automatiquement synchronisées entre appareils.

Les simulations sont pédagogiques et reposent sur des modèles simplifiés. Elles ne remplacent pas des mesures physiques, des essais sur du matériel réel, une validation de sécurité ou l’avis d’un ingénieur qualifié. Débranchez et sécurisez toujours le matériel réel avant toute manipulation.

## Contribuer

Les idées, rapports de bogues et demandes de contribution sont les bienvenus.

- **Signaler un problème ou proposer une idée :** [ouvrir une issue](https://github.com/medissaoui711/DawraLab/issues).
- **Ajouter une fonctionnalité :** consultez [le guide de développement](docs/DEVELOPMENT.md), notamment les consignes pour ajouter un composant ou une langue.
- **Avant une pull request :** exécutez `npm test`, `npm run lint` et `npm run build`, puis ajoutez les nouvelles chaînes dans les trois dictionnaires de langue.

## Licence

DawraLab est distribué sous licence MIT. Consultez le fichier [LICENSE](LICENSE) pour les conditions applicables.
