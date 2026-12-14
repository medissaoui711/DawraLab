import type { TelecomBook } from './types'

const round = (n: number) => Math.round(n)
const forms = { analog: 'tension analogique', digital: 'bits', rf: 'un signal RF', radio: 'une onde radio', light: 'lumière' } as const

export const frTelecom: TelecomBook = {
  title: 'Laboratoire des télécommunications',
  modes: { call: 'Déroulement d’un appel', waves: 'Ondes et physique', scope: 'Modulation', map: 'Antennes et couverture', guide: 'Générations et guide' },
  techs: {
    landline: 'Téléphone fixe',
    '2g': '2G · GSM',
    '3g': '3G · UMTS',
    '4g': '4G · LTE',
    '5g': '5G · NR',
    walkie: 'Radio directe (talkie-walkie)',
  },
  forms: {
    analog: { name: 'Analogique', hint: 'une tension qui reproduit la forme de l’onde sonore' },
    digital: { name: 'Bits', hint: 'des nombres : des zéros et des uns' },
    rf: { name: 'RF', hint: 'un signal radiofréquence dans un câble' },
    radio: { name: 'Onde radio', hint: 'une onde électromagnétique qui se propage dans l’air' },
    light: { name: 'Lumière', hint: 'des impulsions lumineuses dans une fibre de verre' },
  },
  parts: {
    mic: {
      name: 'Microphone',
      does: 'Son → tension',
      inside: 'Une fine membrane vibre avec l’air. Une bobine, un condensateur ou, dans les anciens téléphones, des grains de charbon transforment ce mouvement en tension variable.',
    },
    adc: {
      name: 'ADC',
      does: 'Tension → bits',
      inside: 'Le convertisseur analogique-numérique mesure la tension 8 000 fois par seconde, ce qui suffit pour la voix, puis enregistre chaque mesure sous forme de nombre.',
    },
    codec: {
      name: 'Codec vocal',
      does: 'Compresse la voix',
      inside: 'Il modélise la production de la voix et transmet uniquement les paramètres du modèle : environ 12 kbit/s au lieu de 64. Davantage d’appels peuvent ainsi partager les ondes. Le correspondant reconstitue ensuite la voix.',
    },
    modulator: {
      name: 'Modulateur',
      does: 'Bits → signal radio',
      inside: 'Il inscrit chaque groupe de bits sur une onde porteuse en réglant son amplitude et sa phase (GMSK, QPSK, QAM…). Consultez la section Modulation.',
    },
    amplifier: {
      name: 'Amplificateur',
      does: 'Amplifie le signal',
      inside: 'À l’émission, l’amplificateur de puissance (PA) renforce le signal pour qu’il atteigne l’antenne-relais. À la réception, l’amplificateur à faible bruit (LNA) relève le faible signal capté par l’antenne en ajoutant peu de bruit.',
    },
    antenna: {
      name: 'Antenne',
      does: 'Signal ↔ onde radio',
      inside: 'Une pièce métallique dimensionnée selon la fréquence. Le courant qui la traverse rayonne une onde ; une onde incidente y induit un faible courant.',
    },
    air: {
      name: 'Air',
      does: 'L’onde radio se propage',
      inside: 'L’onde se disperse et s’affaiblit avec la distance, les murs, les arbres et la pluie. Les fréquences élevées s’atténuent plus vite et traversent moins bien les murs.',
    },
    tower: {
      name: 'Antenne-relais',
      does: 'Radio ↔ réseau',
      inside: 'Des antennes installées sur un mât et une station de base (BTS, NodeB, eNodeB ou gNodeB) communiquent avec les téléphones de la cellule et avec le réseau via la liaison de collecte.',
    },
    fiber: {
      name: 'Fibre optique',
      does: 'Lumière sur de longues distances',
      inside: 'Un filament de verre très fin. Des impulsions lumineuses s’y propagent par réflexion totale interne sur des dizaines de kilomètres avec peu de pertes.',
    },
    core: {
      name: 'Cœur de réseau',
      does: 'Repère et met en relation',
      inside: 'Les ordinateurs de l’opérateur vérifient la carte SIM, suivent la cellule utilisée par chaque téléphone, établissent les appels, comptabilisent leur durée pour la facturation et assurent l’accès à Internet.',
    },
    demodulator: {
      name: 'Démodulateur',
      does: 'Signal radio → bits',
      inside: 'Il mesure l’amplitude et la phase de chaque symbole, puis sélectionne le point le plus proche dans la constellation : il retrouve ainsi les bits.',
    },
    dac: {
      name: 'DAC',
      does: 'Bits → tension',
      inside: 'Le convertisseur numérique-analogique transforme la suite de nombres en une tension qui varie de manière continue.',
    },
    speaker: {
      name: 'Haut-parleur',
      does: 'Tension → son',
      inside: 'Le courant dans une bobine placée près d’un aimant fait avancer et reculer une membrane. Celle-ci met l’air en mouvement : c’est le son.',
    },
    copper: {
      name: 'Paire de cuivre',
      does: 'La ligne téléphonique',
      inside: 'Deux fils de cuivre torsadés relient votre domicile au central téléphonique. Le torsadage réduit les interférences ; l’alimentation de la ligne et votre voix utilisent les mêmes fils.',
    },
    exchange: {
      name: 'Central téléphonique',
      does: 'Commutateur téléphonique',
      inside: 'Le central téléphonique alimente votre ligne en 48 V, reçoit le numéro composé, convertit la voix en données à 64 kbit/s et la dirige vers la bonne ligne.',
    },
  },
  zones: { phoneA: 'Votre téléphone', phoneB: 'Le téléphone du correspondant', network: 'Réseau de l’opérateur', line: 'Ligne téléphonique', air: 'Air' },
  walls: (n) => (n === 1 ? '1 mur' : `${n} murs`),

  call: {
    tech: 'Réseau',
    call: 'Appel',
    pause: 'Pause',
    again: 'Rappeler',
    prev: 'Précédent',
    next: 'Suivant',
    reset: 'Reconstruire',
    panels: { call: 'Appel', part: 'Composant', tray: 'Ajouter des composants' },
    ok: 'Le circuit fonctionne : votre voix parvient au haut-parleur.',
    failed: 'L’appel n’aboutit pas',
    pick: 'Cliquez sur un composant pour découvrir son rôle et le modifier.',
    phases: {
      offhook: 'Décroché',
      dial: 'Numérotation',
      ring: 'Sonnerie',
      setup: 'Établissement de l’appel',
      page: 'Recherche du téléphone',
      push: 'Appuyer pour parler',
      talk: 'Votre voix est transmise',
      fail: 'Échec de l’appel',
    },
    say: {
      offhook: () =>
        'Décrocher le combiné ferme la boucle électrique : les 48 V du central font circuler un courant dans le téléphone. Le central détecte cette consommation et envoie la tonalité d’invitation à numéroter.',
      dial: () =>
        'Chaque touche émet simultanément deux tonalités (DTMF). Par exemple, 5 = 770 Hz + 1 336 Hz. Le central reconnaît le numéro et choisit une route vers l’autre central.',
      ring: () =>
        'Le central distant envoie sur l’autre ligne une tension alternative d’environ 75 à 90 V à 20–25 Hz : elle fait sonner le téléphone. Décrocher permet de répondre.',
      setup: (_tech, radio) =>
        `Votre téléphone demande un canal à l’antenne-relais (${radio.tower}). Le cœur de réseau (${radio.core}) vérifie votre carte SIM et recherche la cellule à laquelle l’autre téléphone est connecté.`,
      page: () =>
        'Le réseau recherche l’autre téléphone via les antennes-relais de sa zone. Le téléphone répond, reçoit son propre canal et commence à sonner.',
      push: () =>
        'Lorsque vous appuyez sur le bouton de parole, un appareil émet et tous les appareils réglés sur le même canal le reçoivent. Sans antenne-relais ni réseau, la communication reste limitée à la portée radio.',
    },
    hop: ({ hop, radio, km, walls }) => {
      switch (hop.kind) {
        case 'mic':
          return 'Le microphone transforme votre voix, c’est-à-dire les variations de pression de l’air, en une faible tension variable : une copie analogique du son.'
        case 'copper':
          return `La paire de fils de cuivre transporte cette tension sur ${km} km jusqu’au central. Le central alimente également le téléphone par ces mêmes fils.`
        case 'exchange':
          return hop.from === 'analog'
            ? 'Le central échantillonne la voix 8 000 fois par seconde sur 8 bits (64 kbit/s), puis transmet ces bits par fibre optique vers l’autre central.'
            : 'L’autre central reconvertit les bits en tension et l’envoie sur la paire de cuivre de votre correspondant.'
        case 'adc':
          return 'Le convertisseur analogique-numérique mesure la tension 8 000 fois par seconde et enregistre chaque mesure sous forme de nombre : votre voix est désormais une suite de bits.'
        case 'codec':
          return `Le codec vocal (${radio.codec}) compresse la voix à environ ${radio.kbps} kbit/s en conservant les éléments utiles à l’oreille ; le même codec la reconstitue à l’arrivée.`
        case 'modulator':
          return `Le modulateur inscrit les bits sur une porteuse de ${radio.mhz} MHz avec la modulation ${radio.modulation} : chaque groupe de bits détermine une amplitude et une phase de l’onde.`
        case 'amplifier':
          return hop.from === 'rf'
            ? 'L’amplificateur renforce le signal radio pour permettre sa propagation ou, après l’antenne de réception, augmente le faible signal afin de le distinguer du bruit.'
            : 'L’amplificateur renforce le signal.'
        case 'antenna':
          return hop.from === 'rf'
            ? 'L’antenne transforme le signal électrique en onde radio qui se propage dans l’air.'
            : 'L’antenne capte une faible partie de l’onde radio et la reconvertit en signal électrique.'
        case 'air':
          return `L’onde radio parcourt ${km} km${walls ? ` à travers ${walls === 1 ? 'un mur' : `${walls} murs`}` : ''} et arrive à ${round(hop.dbm ?? 0)} dBm (${hop.bars ?? 0} barres sur 4). La distance et les murs l’atténuent.`
        case 'tower':
          return hop.from === 'radio'
            ? `La station de base de l’antenne-relais (${radio.tower}) capte votre signal, le reconvertit en bits et les transmet au réseau de l’opérateur par fibre optique.`
            : `Une antenne-relais proche de votre correspondant (${radio.tower}) transmet l’appel à son téléphone sous forme d’onde radio.`
        case 'fiber':
          return `La fibre transporte l’appel sous forme d’impulsions lumineuses sur ${km} km, à environ 200 000 km par seconde.`
        case 'core':
          return `Le cœur de réseau (${radio.core}) identifie l’antenne-relais à laquelle le téléphone du correspondant est connecté et établit la liaison. En 4G et 5G, la voix circule sous forme de paquets Internet (VoLTE, VoNR).`
        case 'demodulator':
          return `Le démodulateur mesure l’amplitude et la phase de chaque symbole afin de les reconvertir en bits (${radio.modulation}).`
        case 'dac':
          return 'Le convertisseur numérique-analogique transforme les nombres en une tension qui varie continuellement.'
        case 'speaker':
          return 'Le haut-parleur transforme la tension en vibrations de l’air : votre correspondant entend votre voix. Sa réponse revient par le même chemin, dans l’autre sens.'
      }
    },
    problem: (p, name) => {
      switch (p.code) {
        case 'noMic':
          return 'Aucun microphone n’est présent : chaque appel commence par lui.'
        case 'wrongInput':
          return p.wants.length
            ? `Le composant ${name(p.kind)} nécessite ${p.wants.map((f) => forms[f]).join(' ou ')} mais reçoit ${forms[p.got]}. Il manque en amont un élément qui effectue cette conversion.`
            : `Aucun signal ne peut entrer dans ${name(p.kind)} : c’est le point de départ d’un appel.`
        case 'off':
          return `${name(p.kind)} est désactivé ou déconnecté : le signal s’arrête ici.`
        case 'deadEnd':
          return `Le signal quitte ${name(p.kind)} sous la forme ${forms[p.form]}, mais n’aboutit nulle part. Reliez-le au composant suivant.`
        case 'loop':
          return 'Les fils forment une boucle qui ne mène jamais à un haut-parleur.'
        case 'noSignal':
          return `Signal trop faible : ${round(p.dbm)} dBm arrivent après ${p.km} km, alors qu’au moins ${round(p.need)} dBm sont nécessaires. Rapprochez-vous, réduisez les obstacles, ajoutez un amplificateur ou utilisez une fréquence plus basse (la 2G porte plus loin que la 5G).`
        case 'noCore':
          return 'Deux antennes-relais ne peuvent pas établir seules un appel : le cœur de réseau doit localiser l’autre téléphone et relier les deux. Placez le cœur de réseau entre elles.'
        case 'longLine':
          return `Une ligne de cuivre de ${p.km} km est trop longue : la voix s’atténue. Les lignes réelles restent généralement sous environ 8 km ; au-delà, on utilise la fibre optique.`
      }
    },
    note: (n) => {
      switch (n.code) {
        case 'noCodec':
          return 'Aucun codec vocal : la voix utilise 64 kbit/s au lieu d’environ 12 kbit/s. Une antenne-relais peut donc transporter environ cinq fois moins d’appels.'
        case 'weak':
          return `Signal faible (${round(n.dbm)} dBm) : la voix peut devenir hachée ou se couper.`
        case 'noAmp':
          return 'Aucun amplificateur de puissance avant l’antenne émettrice : le signal n’est audible qu’à très courte distance.'
        case 'noLna':
          return 'Aucun amplificateur après l’antenne réceptrice : les signaux faibles se perdent dans le bruit.'
      }
    },
    signal: (dbm, bars) => `${round(dbm)} dBm · ${bars}/4`,
    length: 'Longueur',
    working: 'En fonctionnement',
    remove: 'Supprimer le composant',
    takesGives: 'Entrée → sortie',
    trayHint: 'Ajoutez un composant, puis faites glisser un fil depuis le point à droite vers le point à gauche du composant suivant.',
    connectHint: 'Sélectionnez un fil ou un composant, puis appuyez sur Suppr pour le retirer.',
  },

  scope: {
    scheme: 'Modulation',
    schemes: {
      am: { name: 'AM', used: 'Radio AM (ondes moyennes)' },
      fm: { name: 'FM', used: 'Radio FM, téléphones 1G et talkies-walkies' },
      ask: { name: 'ASK (on–off)', used: 'Télécommandes et capteurs simples' },
      fsk: { name: 'FSK · GMSK', used: 'La 2G GSM utilise la GMSK, une forme continue de modulation FSK' },
      bpsk: { name: 'BPSK', used: 'GPS et liaisons avec les sondes spatiales' },
      qpsk: { name: 'QPSK', used: '3G et 4G/5G lorsque le signal est faible' },
      '8psk': { name: '8PSK', used: 'EDGE : le « E » affiché sur les téléphones 2G' },
      '16qam': { name: '16-QAM', used: 'HSPA (H) et 4G' },
      '64qam': { name: '64-QAM', used: 'HSPA+ (H+), 4G et Wi-Fi' },
      '256qam': { name: '256-QAM', used: 'LTE-Advanced (4G+), 5G et Wi-Fi' },
    },
    text: 'Message',
    snr: 'Signal par rapport au bruit',
    snrHint: 'Une valeur plus faible indique un signal plus faible : téléphone plus éloigné de l’antenne ou davantage de murs.',
    noise: 'Ajouter du bruit',
    message: 'Message transmis',
    carrier: 'Onde porteuse',
    signal: 'Signal modulé (avec bruit)',
    constellation: 'Constellation',
    sent: 'Envoyé',
    received: 'Reçu',
    errors: (wrong, total) => `${wrong} bits erronés sur ${total}`,
    bitsPerSymbol: (n) => `${n} bit${n === 1 ? '' : 's'} par symbole`,
    speed: (mbps) => `Dans un canal de 20 MHz : environ ${round(mbps)} Mbit/s`,
    analog:
      'Les transmissions AM et FM transportent directement l’onde sonore, et non des bits : l’AM modifie l’amplitude de l’onde, tandis que la FM modifie sa fréquence. Le bruit se traduit simplement par un souffle audible.',
    tip: 'Chaque point représente un symbole que le récepteur peut distinguer. Plus il y a de points, plus chaque symbole transporte de bits et plus le débit augmente ; toutefois, les points sont alors plus rapprochés et un faible bruit suffit à les confondre. Les téléphones adaptent constamment la modulation aux variations du signal.',
  },

  map: {
    hint: 'Déplacez le téléphone ou une antenne ; cliquez sur une antenne pour la modifier. Les couleurs indiquent le réseau le plus récent disponible à cet endroit.',
    phone: 'Votre téléphone',
    noService: 'Aucun service',
    serving: 'Antenne-relais',
    distance: 'Distance',
    walls: 'Murs',
    signal: 'Signal',
    speed: 'Débit',
    modulation: 'Modulation',
    song: (time) => `A 5 MB song in ${time}`,
    tower: 'Antenne-relais',
    gens: 'Générations',
    band: 'Bande 5G',
    bands: { low: 'Bande basse · 700 MHz', mid: 'Bande moyenne · 3,5 GHz', high: 'Ondes millimétriques · 28 GHz' },
    aggregation: 'Deux bandes 4G simultanées (LTE+)',
    on: 'En service',
    add: 'Ajouter une antenne',
    remove: 'Retirer',
    reset: 'Réinitialiser les antennes',
    walk: 'Parcourir la ville',
    stopWalk: 'Arrêter',
    lteLabel: 'Le téléphone affiche la 4G sous la forme',
    legend: 'Meilleur réseau',
    handovers: 'Transferts intercellulaires',
    handover: (from, to) => `${from} → ${to}`,
    none: 'Aucun pour le moment',
    icons: {
      none: 'Aucune antenne-relais suffisamment proche',
      G: 'GPRS : données 2G, environ 40 kbit/s',
      E: 'EDGE : 2G plus rapide (8PSK), environ 200 kbit/s',
      '3G': 'UMTS : 3G classique, environ 384 kbit/s',
      H: 'HSPA : 3G plus rapide, jusqu’à 14 Mbit/s',
      'H+': 'HSPA+ : 3G très rapide, jusqu’à 42 Mbit/s',
      '4G': '4G (LTE) : plusieurs dizaines de Mbit/s',
      LTE: 'LTE : équivalent de la 4G',
      '4G+': 'LTE-Advanced : plusieurs bandes 4G simultanées',
      'LTE+': 'LTE-Advanced : plusieurs bandes 4G simultanées',
      '5G': '5G sur une bande basse ou moyenne : des centaines de Mbit/s',
      '5G+': '5G en ondes millimétriques : plus de 1 Gbit/s, mais à courte portée',
    },
  },

  waves: {
    intro:
      'Chaque appel repose sur la physique : une onde de champs électriques et magnétiques se propage à la vitesse de la lumière, se disperse, se réfléchit, se courbe et transporte des informations. Découvrez les lois qui la décrivent à travers des schémas interactifs.',
    why: 'Pourquoi les téléphones en ont besoin',
    cards: {
      anatomy: {
        title: 'Qu’est-ce qu’une onde ?',
        law: 'Longueur d’onde, fréquence, période et amplitude',
        text: 'Une onde est un motif qui se répète pendant sa propagation. La fréquence f indique le nombre de répétitions par seconde (hertz). La période T = 1/f est la durée d’une répétition, la longueur d’onde λ correspond à sa longueur et l’amplitude A à son intensité. Leur relation est v = f·λ. Lorsque la fréquence augmente, la longueur d’onde diminue.',
        why: 'La radio d’un téléphone utilise une fréquence donnée, par exemple 1 800 MHz. Celle-ci détermine la longueur d’onde, les dimensions de l’antenne et la portée du signal.',
      },
      light: {
        title: 'Fréquence et longueur d’onde',
        law: 'c = f · λ',
        text: 'Les ondes radio se propagent à la vitesse de la lumière, c ≈ 300 000 km/s. La fréquence détermine donc la longueur d’onde : λ = c / f. Une onde de 1 MHz mesure 300 m ; une onde 5G à 3,5 GHz mesure environ 8,6 cm et une onde millimétrique à 28 GHz environ 1 cm.',
        why: 'Une antenne fonctionne généralement mieux lorsque sa longueur représente environ une demi-longueur d’onde ou un quart de longueur d’onde. C’est pourquoi les mâts de radio AM sont immenses, tandis qu’un téléphone dissimule plusieurs petites antennes dans son boîtier.',
      },
      spectrum: {
        title: 'Le spectre électromagnétique',
        law: 'Énergie du photon E = h · f',
        text: 'Les ondes radio, les micro-ondes, l’infrarouge, la lumière visible, l’ultraviolet, les rayons X et les rayons gamma sont de même nature, mais possèdent des fréquences différentes. Les télécommunications utilisent les bandes radio et micro-ondes ; les fibres optiques utilisent la lumière infrarouge. Chaque photon transporte une énergie E = h·f.',
        why: 'L’énergie d’un photon 5G est environ un million de fois trop faible pour rompre une liaison chimique. Les rayonnements ionisants commencent dans l’ultraviolet. L’effet établi des signaux téléphoniques sur le corps est un léger échauffement.',
      },
      em: {
        title: 'L’onde électromagnétique',
        law: 'Équations de Maxwell',
        text: 'Un champ électrique variable produit un champ magnétique, et un champ magnétique variable produit un champ électrique (lois de Faraday et d’Ampère-Maxwell). Les deux champs s’entretiennent mutuellement et sont perpendiculaires l’un à l’autre ainsi qu’à la direction de propagation. La vitesse est c = 1/√(μ₀ε₀). La direction du champ électrique définit la polarisation.',
        why: 'Le courant alternatif dans une antenne génère cette onde. Une antenne réceptrice alignée sur le champ électrique capte le signal le plus efficacement. Les antennes-relais émettent simultanément selon deux polarisations (±45°) pour transporter deux flux (MIMO).',
      },
      inverse: {
        title: 'Propagation et dispersion',
        law: 'Loi en inverse du carré · pertes de propagation · décibels',
        text: 'Depuis une petite source, la puissance se répartit sur une sphère dont la surface augmente avec le carré de la distance. À distance doublée, la puissance reçue est divisée par quatre, soit une baisse de 6 dB. En ville, les murs, les arbres et le sol accentuent encore l’atténuation.',
        why: 'Une antenne-relais peut émettre plusieurs dizaines de watts, tandis qu’un téléphone peut fonctionner en recevant seulement un dix-millionième de millionième de watt (−100 dBm). La taille des cellules dépend donc de la fréquence et la réception à l’intérieur des bâtiments est plus difficile.',
      },
      snell: {
        title: 'Réflexion et réfraction',
        law: 'Loi de Snell-Descartes et réflexion totale interne',
        text: 'Lorsqu’une onde rencontre un autre milieu, une partie est réfléchie avec un angle égal à l’angle d’incidence et une autre est réfractée dans une nouvelle direction, car sa vitesse change : n₁·sin θ₁ = n₂·sin θ₂. En passant d’un milieu plus réfringent à un milieu moins réfringent, au-delà de l’angle critique, toute l’onde est réfléchie : c’est la réflexion totale interne.',
        why: 'La fibre optique repose sur ce principe : la lumière reste confinée dans le cœur de verre grâce aux réflexions sur la gaine, sur des dizaines de kilomètres. Les réflexions radio sur les bâtiments permettent aussi de recevoir un signal dans des rues sans visibilité directe sur l’antenne-relais.',
      },
      diffraction: {
        title: 'Diffraction : contournement des obstacles',
        law: 'θ ≈ λ / a',
        text: 'Lorsqu’une onde traverse une ouverture ou passe près d’un bord, elle se disperse derrière celui-ci. Plus sa longueur d’onde est grande par rapport à l’ouverture, plus elle se disperse. Les ondes beaucoup plus courtes que l’ouverture se propagent presque en ligne droite.',
        why: 'Les ondes à 900 MHz (33 cm) contournent les bâtiments et les collines. Les ondes millimétriques (environ 1 cm) le font beaucoup moins : elles nécessitent une visibilité directe et de nombreuses petites cellules.',
      },
      interference: {
        title: 'Interférences et trajets multiples',
        law: 'Superposition',
        text: 'Lorsque plusieurs ondes se rencontrent, elles s’additionnent. En phase, elles forment une onde plus forte (interférence constructive) ; décalées d’une demi-longueur d’onde, elles peuvent s’annuler (interférence destructive). Deux sources créent ainsi des zones de signal fort et des zones mortes.',
        why: 'Les réflexions peuvent atteindre un téléphone par plusieurs trajets simultanés. Un déplacement de quelques centimètres peut donc modifier fortement le signal (évanouissement). La 4G et la 5G exploitent ce phénomène : le MIMO transmet différents flux sur plusieurs trajets.',
      },
      doppler: {
        title: 'Effet Doppler',
        law: 'f′ = f · c / (c − v)',
        text: 'Une source en mouvement comprime les ondes devant elle et les étire derrière elle. La fréquence est donc plus élevée à l’avant et plus faible à l’arrière, comme pour la sirène d’une ambulance qui passe. Plus la source se déplace rapidement par rapport à l’onde, plus le décalage est important.',
        why: 'Les ondes radio se propagent si vite qu’une voiture ne provoque qu’un décalage de quelques centaines de hertz. Les récepteurs doivent néanmoins le corriger. Pour les trains rapides et les satellites en orbite basse, le décalage est plus important et doit être suivi en permanence.',
      },
      fourier: {
        title: 'Tout signal est une somme de sinusoïdes',
        law: 'Série de Fourier',
        text: 'Tout signal périodique peut être décomposé en sinusoïdes dont les fréquences sont des multiples entiers de sa fréquence fondamentale. Un signal carré aux fronts abrupts nécessite de nombreuses harmoniques ; avec seulement quelques-unes, ses transitions deviennent arrondies.',
        why: 'Les variations rapides et abruptes nécessitent une large bande passante. La largeur de bande d’un canal limite la vitesse de variation des symboles : les canaux plus larges (20 MHz en 4G, 100 MHz en 5G) peuvent transporter davantage de données.',
      },
      sampling: {
        title: 'Échantillonnage et repliement spectral',
        law: 'Théorème d’échantillonnage de Nyquist-Shannon',
        text: 'Pour convertir une onde en nombres, on mesure sa valeur à intervalles réguliers. Un échantillonnage au moins deux fois supérieur à la fréquence maximale (f_s ≥ 2·f_max) permet de reconstruire correctement le signal. En dessous, une fausse fréquence plus basse apparaît : c’est le repliement spectral, comme les roues qui semblent tourner à l’envers dans certains films.',
        why: 'La voix téléphonique est limitée à 3,4 kHz et échantillonnée 8 000 fois par seconde, soit un peu plus de deux fois la fréquence maximale. C’est l’origine du débit classique de 64 kbit/s (8 000 × 8 bits).',
      },
      shannon: {
        title: 'Capacité du canal',
        law: 'Théorème de Shannon-Hartley',
        text: 'Le débit binaire maximal d’un canal dépend de sa largeur de bande B et de son rapport signal/bruit : C = B·log₂(1 + S/N). Doubler la largeur de bande double cette capacité ; améliorer le signal augmente plus progressivement le nombre de bits par hertz.',
        why: 'C’est pourquoi chaque génération a adopté des canaux plus larges (200 kHz en 2G, jusqu’à 400 MHz en 5G millimétrique) et pourquoi un téléphone proche de l’antenne, avec un signal de bonne qualité, peut utiliser la modulation 256-QAM.',
      },
      beam: {
        title: 'Formation de faisceaux',
        law: 'Réseaux d’antennes',
        text: 'Plusieurs antennes émettent la même onde avec de légers décalages de phase. Leurs signaux se renforcent dans une direction et s’annulent dans d’autres. En modifiant les décalages, on oriente le faisceau sans déplacer les antennes ; un plus grand nombre d’antennes permet un faisceau plus étroit et plus puissant.',
        why: 'Les antennes-relais 5G peuvent comporter 64 antennes ou davantage (Massive MIMO) afin de diriger un faisceau vers chaque téléphone, d’augmenter la portée et de servir plusieurs utilisateurs simultanément sur la même fréquence.',
      },
    },
    labels: {
      frequency: 'Fréquence',
      amplitude: 'Amplitude',
      wavelength: 'Longueur d’onde',
      period: 'Période',
      speed: 'Débit',
      slow: 'Ralenti : à l’écran, l’onde avance de 4 cm par seconde',
      halfWave: 'Dipôle demi-onde (λ/2)',
      quarterWave: 'Antenne quart d’onde (λ/4)',
      photon: 'Énergie du photon',
      ionising: 'Ionisant',
      nonIonising: 'Non ionisant',
      electric: 'champ électrique',
      magnetic: 'champ magnétique',
      vertical: 'Polarisation verticale',
      horizontal: 'Polarisation horizontale',
      distance: 'Distance par rapport à l’antenne',
      received: 'Reçu',
      freeSpace: 'espace libre',
      city: 'ville',
      angle: 'Angle d’incidence',
      top: 'Matériau supérieur',
      bottom: 'Matériau inférieur',
      critical: 'Angle critique',
      tir: 'Réflexion totale interne',
      reflected: 'Réfléchi',
      refracted: 'Réfracté',
      gap: 'Ouverture (a)',
      phase: 'Différence de phase',
      waveA: 'Onde A',
      waveB: 'Onde B',
      sum: 'A + B',
      constructive: 'Constructive',
      destructive: 'Destructive',
      spacing: 'Distance entre les sources',
      ahead: 'Devant',
      behind: 'Derrière',
      harmonics: 'Harmoniques',
      time: 'Temps',
      spectrum: 'Spectre',
      signal: 'Fréquence du signal',
      sampleRate: 'Fréquence d’échantillonnage',
      alias: 'Repliement spectral',
      faithful: 'Fidèle',
      bandwidth: 'Bande passante',
      snr: 'Rapport signal/bruit',
      capacity: 'Capacité',
      efficiency: 'Efficacité spectrale',
      elements: 'Antennes du réseau',
      steer: 'Direction du faisceau',
    },
    refs: { field: 'Un terrain de football', bus: 'Un autobus', person: 'Une personne', phone: 'Un téléphone', coin: 'Une pièce de monnaie', grain: 'Un grain de riz' },
    regions: {
      radio: 'Radio',
      microwave: 'Micro-ondes',
      infrared: 'Infrarouge',
      visible: 'Lumière',
      ultraviolet: 'Ultraviolet',
      xray: 'Rayons X',
      gamma: 'Rayons gamma',
    },
    markers: {
      am: 'Radio AM',
      fm: 'Radio FM',
      tv: 'Télévision',
      gsm: '2G GSM',
      gps: 'GPS',
      lte: '4G LTE',
      wifi: 'Wi-Fi',
      nr: '5G',
      mmwave: '5G millimétrique',
      fiber: 'Fibre optique (infrarouge)',
      light: 'Lumière verte',
      xray: 'Rayons X',
    },
    media: { air: 'Air', water: 'Eau', glass: 'Verre', core: 'Cœur de fibre', cladding: 'Gaine optique' },
    dopplerCases: { car: 'Voiture · 120 km/h · 3,5 GHz', train: 'Train · 350 km/h · 3,5 GHz', satellite: 'Satellite en orbite basse · 2 GHz' },
    db: {
      title: 'Décibels : multiplier revient à additionner',
      rows: [
        { db: '+3 dB', text: 'puissance multipliée par deux' },
        { db: '+10 dB', text: 'puissance multipliée par dix' },
        { db: '−20 dB', text: 'un centième' },
        { db: '0 dBm', text: '1 milliwatt' },
        { db: '30 dBm', text: '1 watt' },
        { db: '43 dBm', text: '20 W : un secteur d’une antenne-relais' },
        { db: '−100 dBm', text: '0,1 picowatt : signal exploitable par un téléphone' },
      ],
    },
  },

  guide: {
    sections: { phone: 'Le téléphone fixe', gens: 'De la 1G à la 6G', icons: 'Les lettres affichées sur votre téléphone', speeds: 'Débits', terms: 'Vocabulaire essentiel' },
    phone: {
      intro: 'Bien avant les mobiles, un téléphone se composait d’un microphone, d’un écouteur, d’une sonnerie et d’un interrupteur, reliés au central par deux fils de cuivre.',
      steps: [
        { title: 'La ligne', text: 'Deux fils de cuivre relient votre domicile au central téléphonique. Celui-ci maintient une tension continue de 48 V sur la ligne, ce qui permet à un téléphone classique de fonctionner même en cas de coupure de courant.' },
        { title: 'Décroché', text: 'Décrocher le combiné ferme un interrupteur : un courant d’environ 20 à 40 mA circule, le central le détecte et émet la tonalité d’invitation à numéroter.' },
        { title: 'Numérotation', text: 'Les cadrans rotatifs interrompaient le courant en impulsions (3 = trois impulsions). Les claviers émettent deux tonalités par touche (DTMF) : l’une correspond à la ligne, l’autre à la colonne.' },
        { title: 'Commutation', text: 'Autrefois, les opératrices reliaient les appels manuellement à l’aide de fiches. Les commutateurs mécaniques sont ensuite apparus ; aujourd’hui, les centraux numériques transportent les appels sous forme de flux de 64 kbit/s, souvent par fibre optique.' },
        { title: 'Sonnerie', text: 'Pour faire sonner le téléphone, le central envoie sur la ligne une tension alternative de 75 à 90 V à 20–25 Hz, suffisante pour actionner le marteau de la sonnerie.' },
        { title: 'Conversation', text: 'Votre voix fait varier le courant ; l’écouteur à l’autre extrémité transforme ces variations en son. Les deux sens de communication utilisent les mêmes deux fils.' },
      ],
      keypad: 'Clavier DTMF',
      keypadHint: 'Appuyez sur une touche pour entendre ses deux tonalités : la ligne détermine la tonalité basse et la colonne la tonalité haute.',
      tones: { dial: 'Tonalité d’invitation à numéroter', busy: 'Occupé', ringback: 'Sonnerie' },
    },
    gens: {
      '1g': {
        name: '1G · analogique',
        what: 'Les premiers téléphones mobiles transmettaient uniquement la voix, sous forme de signaux radio FM.',
        how: 'Chaque appel utilisait sa propre fréquence (FDMA). Rien n’était chiffré : toute personne disposant d’un scanner radio pouvait écouter les conversations.',
        news: 'Le principe cellulaire lui-même : de nombreuses petites cellules réutilisent les mêmes fréquences et transfèrent les appels de l’une à l’autre.',
      },
      '2g': {
        name: '2G · GSM',
        what: 'Voix numérique, SMS et carte SIM.',
        how: 'Chaque canal de 200 kHz est divisé en huit intervalles de temps (TDMA). Huit appels se relaient pendant 0,577 ms chacun, à une vitesse imperceptible pour les utilisateurs.',
        news: 'Chiffrement, itinérance et SMS. Les données sont arrivées ensuite avec GPRS (G) et EDGE (E), qui transmet trois bits par symbole grâce à la modulation 8PSK.',
      },
      '3g': {
        name: '3G · UMTS',
        what: 'Internet mobile et appels vidéo.',
        how: 'Tous les utilisateurs émettent simultanément sur la même bande de 5 MHz, chacun avec son propre code (CDMA). Le récepteur distingue le code qui lui est destiné parmi les autres.',
        news: 'HSPA (H) et HSPA+ (H+) ont introduit les modulations 16-QAM et 64-QAM, rendant la 3G suffisamment rapide pour les applications.',
      },
      '4g': {
        name: '4G · LTE',
        what: 'Tout devient donnée Internet, y compris la voix (VoLTE).',
        how: 'Le canal est divisé en centaines de sous-porteuses étroites (OFDMA). Chaque utilisateur reçoit temporairement des blocs de sous-porteuses. Le MIMO transmet plusieurs flux au moyen de plusieurs antennes.',
        news: 'Jusqu’à 256-QAM, agrégation de porteuses (LTE+ / 4G+) et voix haute définition.',
      },
      '5g': {
        name: '5G · NR',
        what: 'Débits bien plus élevés, latence nettement réduite et jusqu’à un million d’appareils par km².',
        how: 'OFDMA flexible, antennes Massive MIMO qui dirigent un faisceau vers chaque téléphone et nouvelles bandes : basse (grande portée), moyenne (3,5 GHz) et millimétrique (très rapide, mais de courte portée).',
        news: 'Très faible latence pour les machines et les véhicules, et découpage du réseau en tranches. La première 5G non autonome (NSA) s’appuie encore sur une ancre 4G ; la 5G autonome (SA) n’en dépend pas.',
      },
      '6g': {
        name: '6G · à venir',
        what: 'Encore au stade de la recherche, cette génération est envisagée autour de 2030.',
        how: 'Pistes explorées : fréquences térahertz, réseaux pilotés par l’IA, radio capable de détecter son environnement et intégration des satellites au réseau.',
        news: 'Objectifs envisagés : jusqu’à 1 Tbit/s et une latence inférieure à 0,1 ms.',
      },
    },
    access: {
      FDMA: 'Chaque utilisateur dispose de sa propre fréquence, comme les voies d’une route.',
      TDMA: 'Les utilisateurs se relaient sur la même fréquence, chacun pendant son propre intervalle de temps.',
      CDMA: 'Tout le monde transmet simultanément, chacun avec un code différent.',
      OFDMA: 'De nombreuses sous-porteuses étroites ; chaque utilisateur reçoit des blocs de fréquence et de temps.',
    },
    accessTitle: 'Comment les utilisateurs partagent les fréquences',
    labels: {
      year: 'Année',
      standards: 'Normes',
      access: 'Partage',
      modulation: 'Modulation',
      typical: 'Débit typique',
      peak: 'Débit maximal',
      latency: 'Latence',
      icons: 'Affichage du téléphone',
      future: 'Pas encore disponible',
    },
    icons: [
      { icon: 'G', text: 'GPRS : données 2G à très faible débit (environ 40 kbit/s).' },
      { icon: 'E', text: 'EDGE : données 2G plus rapides grâce à la modulation 8PSK (environ 200 kbit/s).' },
      { icon: '3G', text: 'UMTS : 3G classique (environ 384 kbit/s).' },
      { icon: 'H', text: 'HSPA : 3G plus rapide (jusqu’à 14 Mbit/s).' },
      { icon: 'H+', text: 'HSPA+ : la version la plus rapide de la 3G (jusqu’à 42 Mbit/s).' },
      { icon: '4G / LTE', text: 'Il s’agit de la même technologie : certains téléphones affichent 4G, d’autres LTE.' },
      { icon: '4G+ / LTE+', text: 'LTE-Advanced : plusieurs canaux 4G utilisés simultanément (agrégation de porteuses).' },
      { icon: '5GE', text: 'Une appellation commerciale de LTE-Advanced. Il ne s’agit pas de la 5G.' },
      { icon: '5G', text: '5G sur une bande basse ou moyenne.' },
      { icon: '5G+ · 5G UW', text: '5G sur une bande millimétrique ou une large bande moyenne : débit maximal, mais portée plus courte.' },
      { icon: 'VoLTE · HD', text: 'Vos appels transitent par la 4G sous forme de données, avec une qualité audio haute définition.' },
      { icon: 'R', text: 'Itinérance : vous utilisez le réseau d’un autre opérateur.' },
      { icon: 'SOS', text: 'Appels d’urgence uniquement : votre opérateur n’est pas disponible, mais un autre réseau est accessible.' },
    ],
    speedsHint: 'Débit descendant réel typique de chaque génération et durée nécessaire pour télécharger une chanson de 5 Mo.',
    song: (time) => `Chanson de 5 Mo : ${time}`,
    terms: [
      { term: 'SIM', text: 'Une petite carte à puce contenant votre identité d’abonné (IMSI) et une clé secrète ; le réseau les utilise pour vérifier votre identité.' },
      { term: 'Station de base', text: 'Les équipements radio d’une antenne-relais : BTS (2G), NodeB (3G), eNodeB (4G) et gNodeB (5G).' },
      { term: 'Cellule', text: 'Zone couverte par une antenne d’un site radio. Plusieurs cellules voisines constituent le réseau, d’où le terme « réseau cellulaire ».' },
      { term: 'Transfert intercellulaire', text: 'Transfert d’un appel d’une cellule à la suivante pendant votre déplacement, sans interrompre la communication.' },
      { term: 'Réseau de collecte', text: 'Liaison entre une antenne-relais et le réseau de l’opérateur, par fibre optique ou faisceau hertzien micro-ondes.' },
      { term: 'Cœur de réseau', text: 'Le centre de contrôle de l’opérateur : il vérifie les cartes SIM, localise les téléphones, établit les appels et assure l’accès à Internet.' },
      { term: 'Spectre', text: 'Les fréquences radio que l’opérateur est autorisé à utiliser, par exemple 900 MHz ou 3,5 GHz.' },
      { term: 'Bande passante', text: 'Largeur d’un canal : 200 kHz en GSM, 20 MHz en LTE et jusqu’à 100 MHz en 5G. Une bande plus large transporte davantage de données.' },
      { term: 'dBm', text: 'Puissance exprimée sur une échelle logarithmique : 0 dBm correspond à 1 mW et chaque baisse de 10 dB divise la puissance par dix. Les téléphones peuvent encore fonctionner autour de −110 dBm.' },
      { term: 'Latence', text: 'Temps nécessaire aux données pour effectuer l’aller-retour. Il est important pour les appels, les jeux et la commande à distance.' },
      { term: 'Modulation', text: 'Inscription des bits sur une onde radio en modifiant son amplitude, sa fréquence ou sa phase.' },
      { term: 'MIMO', text: 'Plusieurs antennes de chaque côté transmettent simultanément plusieurs flux sur un même canal.' },
      { term: 'Formation de faisceaux', text: 'De nombreuses petites antennes fonctionnent ensemble pour diriger le signal vers un téléphone, comme le faisceau d’une lampe torche.' },
      { term: 'Agrégation de porteuses', text: 'Utilisation simultanée de plusieurs canaux pour un même téléphone : LTE+ / 4G+.' },
      { term: 'VoLTE · VoNR', text: 'Appels téléphoniques transportés sous forme de paquets Internet sur les réseaux 4G ou 5G, avec un son plus clair.' },
      { term: 'Fibre optique', text: 'Fins fils de verre qui transportent des impulsions lumineuses ; la lumière reste confinée grâce à la réflexion totale interne.' },
      { term: 'Satellite', text: 'Relais placé en orbite. Les satellites géostationnaires se trouvent à 36 000 km d’altitude (environ un quart de seconde pour l’aller simple) ; ceux en orbite basse sont beaucoup plus proches et offrent une latence plus faible.' },
    ],
    model: 'Les portées, puissances et débits présentés ici proviennent d’un modèle simplifié. Ils illustrent le comportement des systèmes et ne constituent pas des mesures exactes du monde réel.',
  },
}
