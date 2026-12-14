import type { PipelineBook } from './types'

const code = (text: string) => `« ${text} »`

export const frPipeline: PipelineBook = {
  title: 'Laboratoire de pipelines',
  workflow: 'Flux de travail',
  list: (items) => (items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} et ${items.at(-1)}`),
  examples: {
    circuitlab: {
      name: 'DawraLab : vérification, version et publication',
      description: 'Le workflow utilisé pour publier ce site',
    },
    node: { name: 'CI Node.js', description: 'Analyse statique et tests en parallèle, puis une compilation' },
    pull: { name: 'Vérifications de pull request', description: 'Trois contrôles en parallèle, puis un site de prévisualisation' },
    docker: { name: 'Compilation et déploiement', description: 'Image Docker, environnement de préproduction, puis production avec approbation' },
    release: { name: 'Publication à partir d’un tag', description: 'Compilation pour trois systèmes, publication et notification de l’équipe' },
  },
  yours: 'Votre workflow',
  controls: {
    run: 'Exécuter',
    pause: 'Mettre en pause',
    resume: 'Reprendre',
    again: 'Relancer',
    restart: 'Recommencer',
    cancel: 'Annuler l’exécution',
    speed: 'Vitesse',
    clock: 'Temps simulé',
  },
  run: {
    ready: 'Prêt',
    'not-triggered': 'Non déclenché',
    running: 'En cours',
    waiting: 'En attente d’approbation',
    success: 'Réussi',
    failure: 'Échec',
    cancelled: 'Annulé',
  },
  job: {
    ready: 'Prêt',
    pending: 'En attente des dépendances',
    waiting: 'En attente d’approbation',
    queued: 'En attente d’un exécuteur',
    running: 'En cours',
    success: 'Réussi',
    failure: 'Échec',
    cancelled: 'Annulé',
    skipped: 'Ignoré',
  },
  events: {
    push: 'Push',
    pull_request: 'Pull request',
    pull_request_target: 'Pull request (cible)',
    workflow_dispatch: 'Lancement manuel',
    schedule: 'Planification',
    release: 'Publication',
    workflow_call: 'Appelé par un autre workflow',
    workflow_run: 'Après un autre workflow',
    merge_group: 'File de fusion',
    issues: 'Issue',
    issue_comment: 'Commentaire sur une issue',
  },
  trigger: { title: 'Déclencheur', fire: 'Déclencher l’événement', fired: 'Déclenché', off: 'Non déclenché', listens: 'Écoute' },
  why: (r) => {
    switch (r.code) {
      case 'noSuchEvent':
        return `Le workflow n’écoute pas l’événement ${code(r.event)}.`
      case 'branch':
        return r.ignore
          ? `${code(r.name)} correspond au filtre branches-ignore : ${r.patterns.join(', ')}.`
          : `${code(r.name)} ne correspond à aucune branche du filtre : ${r.patterns.join(', ')}.`
      case 'tag':
        return r.ignore
          ? `${code(r.name)} correspond au filtre tags-ignore : ${r.patterns.join(', ')}.`
          : `${code(r.name)} ne correspond à aucun tag du filtre : ${r.patterns.join(', ')}.`
      case 'onlyTags':
        return 'Ce déclencheur push écoute uniquement les tags, pas les branches.'
      case 'onlyBranches':
        return 'Ce déclencheur push écoute uniquement les branches, pas les tags.'
      case 'types':
        return `Il écoute uniquement les types d’activité suivants : ${r.types.join(', ')}.`
    }
  },
  card: {
    copies: (n) => `${n} instances`,
    waitingFor: (env) => `En attente de l’approbation de ${code(env)}`,
    approve: 'Approuver',
    reject: 'Refuser',
    skippedIf: 'Ignoré : la condition if: est fausse',
    skippedNeeds: 'Ignoré : une dépendance n’a pas réussi',
    cancelled: 'Annulé avant le démarrage',
    rejected: 'Le déploiement a été refusé',
    failFast: 'Annulé : une autre instance a échoué (fail-fast)',
    breakStep: 'Faire échouer cette étape',
    fixStep: 'Faire réussir cette étape',
    protected: 'approbation requise',
    added: 'GitHub ajoute cette étape à chaque job',
    waitsFor: (jobs) => `Attend ${jobs}`,
  },
  result: { title: 'Résultat de l’exécution', hint: 'Le voyant passe au vert uniquement si aucun job n’a échoué' },
  tabs: { scenario: 'Configuration', logs: 'Journaux', yaml: 'YAML', guide: 'Fonctionnement' },
  scenario: {
    event: 'Événement',
    pushTo: 'Envoyer vers',
    branchPush: 'une branche',
    tagPush: 'un tag',
    branch: 'Branche',
    tag: 'Tag',
    from: 'Branche source',
    into: 'Branche cible',
    inputs: 'Entrées',
    crons: 'Exécutions à',
    starts: 'Cet événement démarre le workflow.',
    paths: 'Les filtres paths: sont interprétés comme « un fichier correspondant a été modifié ».',
    outputs: 'Sorties des étapes',
    outputsHelp: 'Valeurs que les scripts écriraient dans $GITHUB_OUTPUT. Les conditions suivantes peuvent les lire.',
    reviews: 'Environnements protégés',
    reviewsHelp: 'Un job qui déploie vers un environnement protégé attend l’approbation d’une personne.',
    failures: 'Étapes configurées en échec',
    failuresHelp: 'Cliquez sur le symbole d’erreur d’une étape sur le tableau pour la faire échouer.',
    clear: 'Faire réussir toutes les étapes',
    noEnvironments: 'Aucun job ne déploie vers un environnement.',
    noOutputs: 'Aucune condition ne lit la sortie d’une étape.',
  },
  logs: {
    pick: 'Cliquez sur un job du tableau pour consulter son journal.',
    history: 'Événements',
    runner: 'Exécuteur',
    needs: 'Dépendances',
    condition: 'Condition (if)',
    yes: 'vrai',
    no: 'faux',
    outputs: 'Sorties',
    environment: 'Environnement',
    copy: 'Copier',
    notYet: 'Pas encore démarré.',
    skippedIf: 'Ignoré : la condition if: est fausse.',
    skippedAfter: 'Ignoré : une étape précédente a échoué ou l’exécution a été annulée.',
    forgiven: 'Échec toléré : continue-on-error permet au job de continuer.',
    nothing: 'Aucune ligne pour le moment.',
  },
  yaml: {
    edit: 'Modifier',
    apply: 'Simuler ce workflow',
    cancel: 'Annuler',
    paste: 'Coller votre workflow',
    placeholder: 'Collez ici un workflow provenant de .github/workflows/…',
    local: 'Aucune donnée n’est envoyée : le workflow est lu et simulé dans votre navigateur.',
    error: 'Impossible de lire ce workflow',
  },
  problem: (p) => {
    switch (p.code) {
      case 'yaml':
        return p.line ? `Erreur YAML à la ligne ${p.line} : ${p.message}` : `Erreur YAML : ${p.message}`
      case 'notMap':
        return 'Un workflow doit être une table de clés comme on: et jobs:.'
      case 'noOn':
        return 'La clé on: indiquant quand lancer le workflow est absente.'
      case 'noJobs':
        return 'Aucun job à exécuter n’est défini.'
      case 'unknownNeed':
        return `Le job ${code(p.job)} dépend de ${code(p.need)}, mais ce job n’existe pas.`
      case 'cycle':
        return `Ces jobs dépendent les uns des autres en boucle : ${p.jobs.join(', ')}.`
    }
  },
  narrate: {
    ready: (event) => `Appuyez sur Exécuter pour déclencher l’événement ${event} et faire circuler le signal dans le pipeline.`,
    off: 'Les filtres du déclencheur ne correspondent pas à cet événement : rien ne démarre et le circuit reste ouvert.',
    running: (job, step) => `${job} exécute ${code(step)}.`,
    together: (jobs) => `${jobs} s’exécutent en parallèle, chacun sur sa propre machine.`,
    queued: (job) => `${job} attend qu’un exécuteur soit disponible.`,
    waiting: (job, env) => `${job} attend qu’une personne approuve ${code(env)}.`,
    done: {
      success: (time) => `L’exécution a réussi en ${time}. Tous les jobs lancés ont réussi.`,
      failure: (time) => `L’exécution a échoué après ${time}. Les jobs dépendant du job en échec ont été ignorés.`,
      cancelled: (time) => `L’exécution a été annulée après ${time}.`,
    },
  },
  history: (e, name) => {
    switch (e.kind) {
      case 'trigger':
        return 'L’événement est déclenché : le workflow démarre.'
      case 'cancel':
        return 'Une personne a annulé l’exécution.'
      case 'job-skip':
        return e.reason === 'if'
          ? `${name(e.job)} a été ignoré : sa condition if: était fausse.`
          : e.reason === 'needs'
            ? `${name(e.job)} a été ignoré : une de ses dépendances n’a pas réussi.`
            : `${name(e.job)} a été annulé avant son démarrage.`
      case 'job-wait':
        return `${name(e.job)} attend l’approbation du déploiement vers ${code(e.env)}.`
      case 'job-approve':
        return `${code(e.env)} a été approuvé : ${name(e.job)} peut continuer.`
      case 'job-reject':
        return `${code(e.env)} a été refusé : ${name(e.job)} échoue.`
      case 'job-start':
        return e.copies > 1
          ? `${name(e.job)} démarre simultanément sur ${e.copies} machines.`
          : `${name(e.job)} démarre sur ${e.runner}.`
      case 'step-fail':
        return e.forgiven
          ? `${code(e.step)} a échoué dans ${name(e.job)}, mais continue-on-error permet de poursuivre.`
          : `${code(e.step)} a échoué dans ${name(e.job)}${e.lane ? ` (${e.lane})` : ''}.`
      case 'fail-fast':
        return `fail-fast : les autres instances de ${name(e.job)} sont annulées.`
      case 'job-end':
        return `${name(e.job)} : ${{ success: 'réussi', failure: 'en échec', cancelled: 'annulé', skipped: 'ignoré' }[e.conclusion]}.`
      case 'run-end':
        return { success: 'L’exécution a réussi.', failure: 'L’exécution a échoué.', cancelled: 'L’exécution a été annulée.' }[e.conclusion]
    }
  },
  timeline: {
    title: 'Chronologie',
    hint: 'Faites glisser le curseur pour revoir un instant précis. Les barres côte à côte correspondent à des tâches exécutées en parallèle.',
  },
  guide: {
    intro: 'Un workflow est un circuit pour votre code. Un événement ferme l’interrupteur, le signal circule vers les jobs et chaque job s’allume au fil de ses étapes. Suivez les connexions pour comprendre les dépendances.',
    pairs: [
      {
        circuit: 'Batterie et interrupteur',
        workflow: 'on: (déclencheur)',
        text: 'Rien ne démarre avant un événement : push, pull request, lancement manuel ou planification. Les filtres comme branches: [main] déterminent quels événements sont acceptés.',
      },
      {
        circuit: 'Un composant sur le tableau',
        workflow: 'Un job',
        text: 'Chaque job reçoit une machine vierge, appelée exécuteur, qui est supprimée après son utilisation. Les jobs ne partagent rien, sauf ce qu’ils transmettent explicitement.',
      },
      {
        circuit: 'Un fil',
        workflow: 'needs:',
        text: 'Un job démarre uniquement lorsque tous les jobs dont il dépend sont terminés. Les jobs sans dépendance démarrent ensemble, comme des branches en parallèle.',
      },
      {
        circuit: 'Composants en série',
        workflow: 'steps:',
        text: 'Les étapes s’exécutent l’une après l’autre sur la même machine. Lorsqu’une étape échoue, les suivantes sont ignorées, comme une coupure dans un circuit en série.',
      },
      {
        circuit: 'Un interrupteur',
        workflow: 'if:',
        text: 'Une condition décide si un job ou une étape doit s’exécuter. Sans always() ou failure(), l’exécution dépend généralement de la réussite des étapes précédentes.',
      },
      {
        circuit: 'Le même composant en parallèle',
        workflow: 'strategy.matrix',
        text: 'Le job est dupliqué pour chaque combinaison, par exemple Node 20, 22 et 24. Avec fail-fast, l’échec d’une instance annule les autres.',
      },
      {
        circuit: 'Un interrupteur actionné par une personne',
        workflow: 'environment:',
        text: 'Un environnement protégé attend l’approbation d’une personne avant le déploiement.',
      },
      {
        circuit: 'Un signal sur un fil',
        workflow: 'outputs et artifacts',
        text: 'Les jobs transmettent des valeurs aux jobs suivants avec outputs et des fichiers avec artifacts, car chaque machine démarre dans un environnement vierge.',
      },
      {
        circuit: 'L’ampoule',
        workflow: 'Résultat de l’exécution',
        text: 'Le résultat global est vert uniquement lorsqu’aucun job n’a échoué. Un job ignoré n’est pas considéré comme un échec.',
      },
    ],
    tryTitle: 'À essayer',
    tries: [
      'Appuyez sur Exécuter et observez le signal parcourir le déclencheur puis chaque job.',
      'Cliquez sur le symbole d’erreur d’une étape de test, puis relancez : la connexion est interrompue et les jobs dépendants sont ignorés.',
      'Remplacez la branche par feature/login : le filtre du déclencheur empêche le workflow de démarrer.',
      'Dans CI Node.js, faites échouer les tests sur une version de Node : fail-fast annule les autres instances.',
      'Dans Compilation et déploiement, envoyez le tag v1.4.0 : la production attend votre approbation.',
      'Faites glisser le curseur de la chronologie pour revoir chaque instant de l’exécution.',
    ],
  },
}
