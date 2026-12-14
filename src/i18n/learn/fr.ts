import type { LearnBook } from './types'

export const frLearn: LearnBook = {
  basics: {
    title: 'Comment fonctionne l’électricité',
    intro:
      'L’électricité repose sur de minuscules particules appelées électrons, qui se déplacent dans les fils. Elles circulent uniquement si le circuit forme une boucle complète : elles partent de la pile, traversent les composants, puis reviennent à la pile. Pour comprendre les composants, retenez quatre notions. Imaginons que les fils soient des conduites d’eau !',
    voltage: {
      name: 'Tension',
      unit: 'volts (V)',
      text: 'La tension représente la force qui pousse les charges électriques. Elle ressemble à la pression de l’eau dans un réservoir : plus le réservoir est haut, plus la pression est forte. Une pile AA fournit 1,5 V ; une pile de 9 V fournit une tension six fois supérieure. La tension se mesure toujours entre deux points, par exemple entre les bornes + et − d’une pile.',
    },
    current: {
      name: 'Courant électrique',
      unit: 'ampères (A)',
      text: 'L’intensité du courant indique la quantité de charges électriques qui traverse un point chaque seconde. Elle ressemble au débit de l’eau dans un tuyau. Les intensités importantes se mesurent en ampères (A), les plus faibles en milliampères (mA) : 1 A = 1 000 mA. Une DEL fonctionne généralement autour de 20 mA, tandis qu’une petite lampe peut consommer environ 300 mA.',
    },
    resistance: {
      name: 'Résistance',
      unit: 'ohms (Ω)',
      text: 'La résistance mesure l’opposition au passage du courant électrique. Imaginez un tuyau étroit : l’eau doit s’y faufiler et le débit diminue. Un fil présente très peu de résistance, tandis qu’une résistance électrique en présente davantage. Lorsqu’un courant traverse une résistance, une partie de l’énergie se transforme en chaleur et, dans une lampe, en lumière.',
    },
    power: {
      name: 'Puissance',
      unit: 'watts (W)',
      text: 'La puissance correspond au travail fourni par l’électricité chaque seconde : produire de la lumière, de la chaleur, du son ou un mouvement. Pour la calculer, multipliez la tension par l’intensité : watts = volts × ampères. Une lampe alimentée sous 3 V et parcourue par 0,3 A consomme 3 × 0,3 = 0,9 W. Une puissance excessive peut surchauffer et endommager un composant.',
    },
    law: {
      title: 'La loi d’Ohm : la règle essentielle',
      idea: 'La tension, l’intensité et la résistance sont liées. Si vous connaissez deux de ces valeurs, vous pouvez calculer la troisième.',
      formulas: [
        { math: 'V = A × Ω', say: 'volts = ampères × ohms' },
        { math: 'A = V ÷ Ω', say: 'ampères = volts ÷ ohms' },
        { math: 'Ω = V ÷ A', say: 'ohms = volts ÷ ampères' },
      ],
      rules: ['Une tension plus élevée → une intensité plus forte.', 'Une résistance plus élevée → une intensité plus faible.'],
      exampleTitle: 'Essayez avec une lampe',
      steps: [
        { say: 'Une pile de 3 V et une lampe de 10 Ω', math: '3 V ÷ 10 Ω = 0.3 A' },
        { say: 'Une pile de 6 V : une tension doublée', math: '6 V ÷ 10 Ω = 0.6 A' },
        { say: 'Une lampe de 20 Ω : une résistance doublée', math: '3 V ÷ 20 Ω = 0.15 A' },
      ],
    },
    units: [
      '1 A = 1 000 mA (milli signifie un millième)',
      '1 kΩ = 1 000 Ω (kilo signifie mille)',
      'Une pile AA fournit 1,5 V ; deux piles en série fournissent 3 V',
      'ampères = volts ÷ ohms',
      'watts = volts × ampères',
      'La capacité des condensateurs se mesure en microfarads (µF) : plus la valeur est élevée, plus la charge stockée est importante.',
    ],
  },
  labels: { like: 'C’est comme…', fact: 'Le saviez-vous ?', nowTitle: 'À cet instant' },
  colorCode: {
    title: 'Lire le code couleur',
    intro:
      'Une résistance est trop petite pour y imprimer une valeur : elle porte donc des anneaux de couleur. Chaque couleur correspond à un chiffre.',
    bands: [
      '1er anneau : premier chiffre',
      '2e anneau : deuxième chiffre',
      '3e anneau : nombre de zéros à ajouter',
      '4e anneau : tolérance',
    ],
    colors: ['Noir', 'Marron', 'Rouge', 'Orange', 'Jaune', 'Vert', 'Bleu', 'Violet', 'Gris', 'Blanc'],
    gold: 'Or',
    tolerance: 'Un anneau doré indique une tolérance de ±5 % autour de la valeur nominale.',
    zeros: (count) => (count === 0 ? 'aucun zéro' : count === 1 ? 'ajouter 1 zéro' : `add ${count} zeros`),
    result: (first, second, zeros, value) =>
      `${first} and ${second}, then ${zeros === 0 ? 'aucun zéro' : zeros === 1 ? 'ajouter 1 zéro' : `add ${zeros} zeros`}: ${value}`,
    chartTitle: 'Couleur → chiffre',
    tip: 'Placez l’anneau doré à droite, puis lisez les couleurs de gauche à droite.',
  },
  now: (volts, amps, ohms, watts) =>
    `Right now ${volts} pushes ${amps} through it, so it does ${watts} of work.` +
    (ohms === null ? '' : ` That means it has about ${ohms}.`),
  parts: {
    battery: {
      about: [
        'Une pile est la source d’énergie du circuit. Les réactions chimiques qu’elle contient créent une tension entre ses bornes + et −.',
        'Chaque pile AA fournit environ 1,5 V. En les plaçant en série, les tensions s’additionnent : deux piles donnent 3 V et six donnent 9 V.',
        'Le courant ne circule que si la boucle est complète, de la borne + à travers les composants, puis jusqu’à la borne −.',
        'Ne reliez jamais directement les bornes + et − avec un simple fil. Cela crée un court-circuit : l’intensité devient très élevée et la pile chauffe.',
      ],
      like: 'C’est comme une pompe qui fait circuler l’eau dans un réseau de tuyaux. Plus la tension est élevée, plus la pompe pousse fort.',
      fact: 'Alessandro Volta a construit la première pile en 1800 en empilant des disques de zinc et de cuivre séparés par un tissu imbibé d’eau salée. Le volt porte son nom !',
    },
    solar: {
      about: [
        'Un panneau solaire transforme la lumière en électricité. Il ne comporte aucune pièce mobile et produit de l’énergie tant qu’il reçoit de la lumière.',
        'Plus la lumière est intense, plus la tension produite augmente. En plein soleil, ce panneau fournit environ 6 V ; à l’ombre, moins ; dans l’obscurité, il ne produit rien.',
        'Il ne fournit qu’un courant limité : il convient donc aux DEL, aux petits moteurs et à la recharge de batteries.',
      ],
      like: 'C’est comme une feuille : toutes deux captent la lumière du soleil et la transforment en énergie utilisable.',
      fact: 'Il n’y a pas de prises électriques dans l’espace : les satellites et la Station spatiale internationale produisent donc leur électricité grâce à de grands panneaux solaires.',
    },
    arduino: {
      about: [
        'Un Arduino Uno est un petit ordinateur monté sur une carte électronique. Vous lui fournissez un programme qui commande l’activation et la désactivation de ses broches.',
        'Lorsqu’une broche est active, elle fournit 5 V ; lorsqu’elle est inactive, elle fournit 0 V. Les broches 5V et GND peuvent également alimenter de petits composants.',
        'Une broche peut fournir environ 20 mA en toute sécurité, et 40 mA au maximum. Une DEL connectée à une broche doit donc être protégée par une résistance qui limite le courant.',
        'Les moteurs nécessitent davantage de courant qu’une broche ne peut en fournir : un transistor est donc nécessaire pour les commander.',
      ],
      like: 'C’est le cerveau d’un robot : il décide quand chaque voyant, avertisseur ou moteur doit s’activer.',
      fact: 'Arduino a été créé en Italie en 2005 pour les étudiants en art et en design. Son nom vient d’un café où ses créateurs avaient l’habitude de se retrouver.',
    },
    nano: {
      about: [
        'L’Arduino Nano est une carte Arduino miniature, à peu près aussi longue que votre pouce. Elle exécute les mêmes programmes que l’Uno.',
        'Ses broches fournissent 5 V lorsqu’elles sont actives et 0 V lorsqu’elles sont inactives.',
        'Chaque broche ne fournit qu’environ 20 mA : utilisez une résistance avec chaque DEL et un transistor pour commander les moteurs.',
      ],
      like: 'C’est le petit frère de l’Uno : un format plus compact, mais le même cerveau.',
      fact: 'Le Nano est si petit qu’il peut se brancher directement sur une plaque d’essai. Les makers le dissimulent dans des robots, des costumes et des jouets.',
    },
    mega: {
      about: [
        'L’Arduino Mega est une grande carte Arduino dotée de nombreuses broches : 54 broches numériques et 16 entrées capables de mesurer des tensions.',
        'Ses broches fonctionnent en 5 V, comme celles de l’Uno.',
        'Chaque broche fournit toujours environ 20 mA au maximum, et l’ensemble des broches se partage environ 200 mA. Les composants puissants, comme les moteurs, nécessitent leur propre alimentation.',
      ],
      like: 'C’est comme un piano qui possède bien plus de touches qu’un clavier-jouet : il permet de jouer des morceaux beaucoup plus complexes.',
      fact: 'De nombreuses imprimantes 3D artisanales sont pilotées par un Arduino Mega, car elles nécessitent beaucoup de broches pour leurs moteurs, leurs éléments chauffants et leurs capteurs.',
    },
    esp32: {
      about: [
        'L’ESP32 est une petite carte rapide équipée du Wi-Fi et du Bluetooth. Votre projet peut ainsi communiquer avec un téléphone ou Internet.',
        'Ses broches fonctionnent en 3,3 V et non en 5 V. Une broche active fournit 3,3 V.',
        'N’appliquez jamais 5 V à l’une de ses broches : vous pourriez endommager la puce. Chaque broche ne fournit qu’environ 20 mA en toute sécurité ; les DEL nécessitent donc une résistance.',
      ],
      like: 'C’est à la fois un cerveau et un talkie-walkie : il peut traiter des informations et transmettre des messages sans fil.',
      fact: 'L’ESP32 possède deux unités de calcul appelées cœurs. Il peut ainsi effectuer deux tâches à la fois, par exemple lire un capteur tout en communiquant par Wi-Fi.',
    },
    esp8266: {
      about: [
        'L’ESP8266 NodeMCU est une petite carte Wi-Fi économique. Elle peut envoyer les mesures d’un capteur vers un site web ou allumer une lampe depuis votre téléphone.',
        'Ses broches fonctionnent en 3,3 V. Une tension de 5 V appliquée à une broche peut l’endommager.',
        'Une broche ne fournit qu’un faible courant, environ 12 mA : utilisez toujours une résistance avec une DEL.',
      ],
      like: 'C’est comme un petit facteur : il transmet les messages de votre projet par Wi-Fi.',
      fact: 'À sa sortie en 2014, l’ESP8266 a rendu le Wi-Fi si abordable que des passionnés du monde entier ont commencé à fabriquer leurs propres objets connectés pour la maison.',
    },
    pico: {
      about: [
        'Le Raspberry Pi Pico est une petite carte que vous programmez en MicroPython, un langage simple à apprendre.',
        'Ses broches fonctionnent en 3,3 V. Ne connectez jamais directement 5 V à l’une d’elles.',
        'Chaque broche ne fournit que quelques milliampères. Placez donc une résistance de quelques centaines d’ohms en série avec une DEL pour la protéger.',
      ],
      like: 'C’est comme une calculatrice de poche capable aussi de commander des interrupteurs : compacte, simple et rapide.',
      fact: 'Le Pico coûte environ quatre dollars, tout en étant des milliers de fois plus rapide que l’ordinateur qui a aidé les astronautes à se poser sur la Lune.',
    },
    microbit: {
      about: [
        'La micro:bit est une carte de poche conçue pour les écoles. Elle intègre 25 petites DEL, deux boutons et plusieurs capteurs.',
        'Ses broches fonctionnent en 3,3 V et ne fournissent que quelques milliampères. Ajoutez une résistance avant une DEL et ne branchez jamais un moteur directement sur une broche.',
        'Vous pouvez la programmer avec des blocs qui s’assemblent comme un puzzle ou avec Python.',
      ],
      like: 'C’est comme un badge intelligent : ses voyants affichent des motifs et ses capteurs détectent les secousses.',
      fact: 'En 2016, environ un million de micro:bits ont été distribuées gratuitement aux enfants du Royaume-Uni afin qu’une génération entière d’élèves puisse apprendre à programmer.',
    },
    raspberrypi: {
      about: [
        'Le Raspberry Pi est un véritable ordinateur de la taille d’une carte bancaire. Ajoutez un écran, un clavier et une souris pour jouer et programmer en Python.',
        'Ses broches fonctionnent en 3,3 V. Une tension de 5 V appliquée à l’une d’elles peut l’endommager.',
        'Chaque broche ne doit fournir qu’un faible courant, environ 16 mA. Les DEL nécessitent une résistance et les moteurs un transistor ou une carte de commande.',
      ],
      like: 'C’est comme un ordinateur de bureau entier miniaturisé pour tenir dans votre poche.',
      fact: 'Le Raspberry Pi a été conçu pour aider les enfants à apprendre la programmation ; des dizaines de millions d’exemplaires ont été vendus dans le monde.',
    },
    aiBoard: {
      about: [
        'La carte IA intègre un assistant appelé modèle de langage : un programme entraîné sur de très nombreux textes, capable de comprendre vos demandes et de formuler des réponses.',
        'Ollama est une application gratuite qui exécute le modèle sur votre ordinateur, sans l’envoyer sur Internet. Vos demandes restent sur votre appareil.',
        'Lorsque vous formulez une demande, l’IA choisit pour chaque broche un comportement disponible, comme allumer, clignoter ou varier l’intensité. La carte exécute ensuite ces actions ; l’IA ne peut choisir que les comportements déjà pris en charge.',
        'L’IA peut se tromper. Vérifiez les broches et les composants pour confirmer ce qu’elle a réellement exécuté.',
      ],
      like: 'C’est comme demander à un ami de manipuler les interrupteurs : vous expliquez ce que vous voulez et il les actionne.',
      fact: 'Un modèle de langage ne pense pas comme une personne. Il prédit très rapidement le mot suivant, puis recommence.',
    },
    switch: {
      about: [
        'Un interrupteur ouvre ou ferme la boucle du circuit. Lorsqu’il est fermé (ON), le courant circule. Lorsqu’il est ouvert (OFF), la boucle est interrompue et tout s’arrête.',
        'Un interrupteur ne produit pas d’électricité : il laisse passer le courant ou le bloque. Lorsqu’il est fermé, sa résistance est presque nulle.',
        'Il doit être placé dans la même boucle que le composant que vous souhaitez commander.',
      ],
      like: 'C’est comme un pont-levis : abaissé, il laisse passer les véhicules ; relevé, il bloque le passage.',
      fact: 'L’interrupteur mural fonctionne exactement de la même manière : il ouvre et ferme le circuit dans un fil dissimulé dans le mur.',
    },
    button: {
      about: [
        'Un bouton-poussoir ferme le circuit uniquement pendant que vous appuyez dessus. Lorsque vous le relâchez, un ressort ouvre à nouveau le circuit.',
        'Tant que vous appuyez dessus, le courant circule avec très peu de résistance. Une fois relâché, le courant ne circule plus.',
        'C’est pourquoi les boutons sont utilisés dans les sonnettes, les manettes de jeu et les claviers.',
      ],
      like: 'C’est comme une sonnette : elle ne retentit que lorsque votre doigt appuie sur le bouton.',
      fact: 'Un clavier d’ordinateur possède un petit interrupteur sous chaque touche, et l’ordinateur les vérifie plusieurs fois par seconde.',
    },
    dimmer: {
      about: [
        'Un variateur, également appelé potentiomètre, est une résistance réglable à l’aide d’un bouton rotatif.',
        'En tournant le bouton dans un sens, la résistance diminue : le courant augmente et la lampe brille davantage. Dans l’autre sens, la résistance augmente, le courant diminue et la lampe s’assombrit.',
        'C’est la loi d’Ohm que vous manipulez : à tension égale, une résistance plus élevée réduit l’intensité du courant.',
      ],
      like: 'C’est comme un robinet : ouvert largement, il laisse passer beaucoup d’eau ; fermé en partie, il ne laisse couler qu’un filet.',
      fact: 'Le bouton de volume de nombreuses radios et guitares électriques est lui aussi un potentiomètre.',
    },
    resistor: {
      about: [
        'Une résistance s’oppose au passage du courant. Sa valeur en ohms (Ω) indique l’importance de cette opposition : 10 Ω est faible, tandis que 1 000 Ω (1 kΩ) est beaucoup plus élevé.',
        'Elle sert à limiter l’intensité et à protéger les composants fragiles comme les DEL.',
        'Exemple : une pile de 3 V associée à une résistance de 100 Ω laisse circuler 3 ÷ 100 = 0,03 A, soit 30 mA.',
        'L’énergie dissipée se transforme en chaleur : une puissance trop élevée peut donc faire surchauffer la résistance.',
      ],
      like: 'C’est comme une porte étroite dans une école bondée : seuls quelques élèves peuvent passer à la fois.',
      fact: 'Les anneaux colorés d’une résistance forment un code. Marron, noir, marron signifie 1, 0, puis un zéro supplémentaire : 100 Ω !',
    },
    capacitor: {
      about: [
        'Un condensateur stocke temporairement une charge électrique, puis la restitue. Il se charge lorsqu’une tension y pousse des charges et se décharge lorsqu’un chemin leur permet de circuler.',
        'Sa capacité se mesure en microfarads (µF). Plus cette valeur est élevée, plus il peut stocker de charge : il met davantage de temps à se charger et peut maintenir une lampe allumée plus longtemps.',
        'Une résistance placée sur son chemin ralentit la charge : plus sa valeur en ohms est élevée, plus la charge est lente.',
        'Ce modèle possède une borne + et une borne − et supporte jusqu’à 16 V : respectez impérativement sa polarité.',
      ],
      like: 'C’est comme un seau sous un robinet : il se remplit, puis vous pouvez le vider. Un seau plus grand, avec davantage de µF, peut contenir plus d’eau.',
      fact: 'Un flash d’appareil photo utilise un condensateur. Celui-ci se charge lentement, puis libère son énergie en une fraction de seconde pour produire un éclair très lumineux.',
    },
    diode: {
      about: [
        'Une diode ne laisse circuler le courant que dans un sens, de sa borne + vers sa borne −. Inversée, elle bloque le courant.',
        'Elle nécessite une tension d’environ 0,7 V avant de laisser passer le courant.',
        'Les diodes protègent les circuits contre les piles branchées à l’envers. La bande sur la diode indique sa borne −.',
      ],
      like: 'C’est comme une porte à sens unique ou les valves du cœur, qui laissent circuler le sang dans une seule direction.',
      fact: 'Une DEL est une diode particulière qui émet de la lumière. C’est pourquoi elle ne fonctionne elle aussi que dans un seul sens !',
    },
    transistor: {
      about: [
        'Un transistor est un interrupteur électronique sans pièce mobile. Il possède trois broches : B (base), C (collecteur) et E (émetteur).',
        'Un faible courant entrant dans B commande un courant environ 100 fois plus élevé entre C et E. Ainsi, 3 mA dans B peuvent laisser passer jusqu’à 300 mA, suffisamment pour alimenter un moteur.',
        'La base B a besoin d’environ 0,7 V pour s’activer et doit toujours être alimentée à travers une résistance.',
        'C’est ainsi qu’une broche peu puissante d’une carte peut commander un gros moteur ou une lampe très lumineuse.',
      ],
      like: 'C’est comme une petite poignée sur une énorme conduite d’eau : un léger mouvement de la main commande un grand débit.',
      fact: 'La puce d’un téléphone contient des milliards de transistors, chacun bien plus petit qu’un grain de poussière, qui commutent tous à très grande vitesse.',
    },
    fuse: {
      about: [
        'Un fusible est un dispositif de protection. Il contient un fil très fin qui laisse passer le courant avec une résistance presque nulle.',
        'La valeur indiquée précise l’intensité maximale admissible, par exemple 0,5 A. Si le courant dépasse cette valeur, le fil chauffe jusqu’à fondre et ouvre le circuit.',
        'Cela coupe le courant avant que les fils ou les piles ne deviennent dangereusement chauds. Un fusible fondu doit être remplacé, mais corrigez d’abord la cause du problème !',
      ],
      like: 'C’est comme le maillon volontairement le plus fragile d’une chaîne : si la tension devient trop forte, il casse en premier et protège le reste.',
      fact: 'Une voiture possède une boîte de fusibles : un fusible distinct protège les phares, la radio, les vitres et d’autres circuits, afin qu’une panne n’endommage pas tout le véhicule.',
    },
    lamp: {
      about: [
        'Une lampe contient un fil très fin appelé filament. Lorsque le courant le traverse, il chauffe tellement qu’il devient incandescent.',
        'Cette lampe présente une résistance d’environ 10 Ω. Sous 3 V, la loi d’Ohm donne 3 ÷ 10 = 0,3 A, et 3 × 0,3 = 0,9 W : elle brille alors fortement.',
        'Sous 1,5 V, elle éclaire faiblement. Sous 9 V, le courant devient trop élevé et le filament grille.',
        'Contrairement à une DEL, une lampe fonctionne quel que soit le sens de branchement.',
      ],
      like: 'C’est comme les fils incandescents d’un grille-pain, mais beaucoup plus chauds : ils brillent d’un jaune-blanc intense.',
      fact: 'Les anciennes ampoules ne convertissent qu’une petite partie de l’électricité en lumière ; le reste devient de la chaleur. Les DEL, beaucoup plus efficaces, les remplacent progressivement.',
    },
    led: {
      about: [
        'Une DEL (diode électroluminescente) s’allume lorsque le courant la traverse de sa broche + vers sa broche −. Branchée à l’envers, elle reste éteinte.',
        'Elle a besoin d’environ 2 V pour s’allumer et ne nécessite qu’un faible courant : environ 20 mA (0,02 A).',
        'Un courant trop élevé la détruit rapidement. Il faut donc toujours placer une résistance dans le circuit pour limiter le courant.',
        'Exemple : avec une pile de 9 V et une résistance de 470 Ω, le courant vaut environ (9 − 2) ÷ 470 = 0,015 A, soit 15 mA. L’éclairage est sûr et lumineux !',
      ],
      like: 'C’est comme une petite plante qui n’a besoin que de quelques gouttes d’eau : un faible courant lui suffit, mais un courant excessif la détruit.',
      fact: 'La DEL bleue a été si difficile à mettre au point que ses inventeurs ont reçu le prix Nobel en 2014. Grâce au bleu, il est enfin devenu possible de produire une lumière blanche avec des DEL.',
    },
    motor: {
      about: [
        'Un moteur transforme l’énergie électrique en mouvement de rotation. À l’intérieur, des aimants et des bobines de fil interagissent pour produire ce mouvement.',
        'Une tension plus élevée accélère sa rotation. Ce moteur fonctionne autour de 3 V : avec une tension trop faible, il tourne à peine ; avec une tension excessive, il s’emballe et chauffe.',
        'Il nécessite un courant important. Sa résistance n’est que d’environ 4 Ω : sous 3 V, il consomme environ 0,75 A, bien plus qu’une broche de carte ne peut fournir. Utilisez un transistor.',
        'Inversez ses fils pour changer son sens de rotation.',
      ],
      like: 'C’est comme un manège entraîné par des aimants : plus la poussée est forte (tension élevée), plus il tourne vite.',
      fact: 'Les voitures électriques, les drones et les lave-linge utilisent tous des moteurs. Même votre téléphone vibre grâce à un minuscule moteur qui entraîne une masse déséquilibrée.',
    },
    buzzer: {
      about: [
        'Un buzzer transforme l’électricité en son. À l’intérieur, une fine plaque vibre très rapidement et transmet ces vibrations à l’air, que vos oreilles perçoivent comme un bip.',
        'Il nécessite peu de courant : il commence à émettre un bip autour de 15 mA. Une intensité plus élevée rend le son plus fort.',
        'Un courant trop élevé, supérieur à environ 60 mA, peut l’endommager.',
      ],
      like: 'C’est comme un minuscule tambour qui frappe tout seul des milliers de fois par seconde.',
      fact: 'Les fours à micro-ondes, les réveils et les détecteurs de fumée utilisent des buzzers pour vous avertir. Le signal d’un détecteur de fumée est assez fort pour vous réveiller.',
    },
    servo: {
      about: [
        'Un servomoteur est un moteur qui se positionne à un angle précis, de 0° à 180°, et le maintient.',
        'Il possède trois fils : + et − pour l’alimentation (environ 5 V), et S pour le signal. Les fils d’alimentation transportent le courant nécessaire au moteur.',
        'Le fil S nécessite presque aucun courant. Il indique simplement la position souhaitée au servomoteur au moyen d’impulsions courtes, environ 50 fois par seconde : une impulsion brève correspond à une extrémité, une impulsion plus longue à l’autre.',
      ],
      like: 'C’est comme une aiguille d’horloge que vous pouvez orienter exactement vers la position souhaitée.',
      fact: 'Les bras robotisés, les voitures télécommandées et les avions miniatures utilisent des servomoteurs pour diriger, saisir ou déplacer leurs gouvernes.',
    },
    ldr: {
      about: [
        'Un capteur de lumière, ou photorésistance (LDR), est une résistance dont la valeur varie selon l’éclairage.',
        'Dans l’obscurité, sa résistance est élevée, environ 20 000 Ω, et très peu de courant circule. En pleine lumière, elle descend autour de 200 Ω, ce qui laisse passer davantage de courant.',
        'Placez-la dans un circuit avec une DEL ou une entrée de carte : votre montage pourra alors mesurer la luminosité.',
      ],
      like: 'C’est comme une porte qui s’ouvre davantage lorsque le soleil brille plus fort.',
      fact: 'De nombreux lampadaires possèdent un capteur de lumière qui les allume automatiquement à la tombée de la nuit.',
    },
    thermistor: {
      about: [
        'Une thermistance est une résistance dont la valeur varie avec la température. Ce modèle présente une résistance plus faible lorsqu’il chauffe.',
        'À température ambiante (25 °C), sa résistance est d’environ 10 000 Ω (10 kΩ). Lorsqu’elle chauffe, sa résistance diminue et le courant augmente.',
        'La mesure de cette variation permet de déterminer la température d’un objet.',
      ],
      like: 'C’est comme le miel : froid, il est épais et s’écoule lentement ; chaud, il devient plus fluide.',
      fact: 'Les thermomètres numériques, les réfrigérateurs et les batteries de téléphone utilisent des thermistances pour surveiller la température.',
    },
    tilt: {
      about: [
        'Un interrupteur à inclinaison contient une minuscule bille métallique. Lorsque vous l’inclinez, la bille roule sur deux contacts métalliques et ferme le circuit.',
        'Remettez-le droit : la bille s’éloigne des contacts, le circuit s’ouvre et le courant s’arrête.',
        'C’est un interrupteur que vous n’avez pas besoin d’appuyer : la gravité fait le travail.',
      ],
      like: 'C’est comme une bille dans une tasse : inclinez la tasse et la bille roule de l’autre côté.',
      fact: 'Certains jouets s’allument ou émettent un son lorsqu’on les incline ou les secoue, grâce à un interrupteur à inclinaison intégré.',
    },
    reed: {
      about: [
        'Un interrupteur magnétique, ou ILS, contient deux fines lamelles métalliques scellées dans un petit tube de verre.',
        'Lorsqu’un aimant s’approche, les lamelles s’attirent et se touchent, fermant le circuit. Lorsque l’aimant s’éloigne, elles reprennent leur position et le courant s’interrompt.',
        'Il n’a pas besoin de sa propre alimentation : l’aimant assure le déclenchement.',
      ],
      like: 'C’est comme deux trombones qui se rejoignent lorsqu’un aimant s’approche.',
      fact: 'Les alarmes antivol placent un interrupteur ILS sur le cadre d’une porte et un aimant sur la porte. Lorsque celle-ci s’ouvre, l’aimant s’éloigne et l’alarme détecte l’ouverture.',
    },
    tempSensor: {
      about: [
        'Un module capteur de température mesure le degré de chaleur ou de froid.',
        'Il possède trois broches : + et − pour l’alimentation, et S pour le signal. Plus la température augmente, plus la tension sur S est élevée.',
        'Reliez S à une entrée de la carte, comme A0 : celle-ci pourra lire la température sous forme numérique. Le module ne consomme que quelques milliampères.',
      ],
      like: 'C’est comme un thermomètre qui exprime la température en volts au lieu d’utiliser une colonne rouge.',
      fact: 'Un capteur courant, le LM35, varie de 10 millivolts (0,01 V) par degré. À 25 °C, il fournit donc 0,25 V.',
    },
    ultrasonic: {
      about: [
        'Un capteur de distance émet un son trop aigu pour être entendu par les humains, puis écoute son écho.',
        'Plus l’écho revient rapidement, plus l’objet est proche. Ici, un objet proche produit une tension plus élevée sur S.',
        'Alimentez-le avec + et −, puis reliez S à une entrée de la carte pour mesurer la distance.',
      ],
      like: 'C’est comme crier dans une grotte et attendre l’écho, ou comme une chauve-souris qui se repère dans l’obscurité.',
      fact: 'Les chauves-souris et les dauphins repèrent leurs proies de cette manière. Les voitures utilisent le même principe pour signaler un obstacle lors d’un stationnement.',
    },
    pir: {
      about: [
        'Un détecteur de mouvement PIR capte le rayonnement thermique infrarouge invisible émis par les corps chauds, comme les personnes et les animaux.',
        'Lorsqu’un corps chaud se déplace devant lui, sa broche S passe à une tension élevée. En l’absence de mouvement, S reste autour de 0 V.',
        'Sa sortie ne possède que deux états, actif ou inactif, ce qui convient parfaitement à la commande d’éclairages et d’alarmes.',
      ],
      like: 'C’est comme un chien de garde qui se réveille lorsqu’une personne passe.',
      fact: 'De nombreux éclairages de couloirs et de salles de bains utilisent des capteurs PIR pour ne s’allumer qu’en présence de quelqu’un, ce qui économise l’électricité.',
    },
    soundSensor: {
      about: [
        'Un capteur sonore contient un minuscule microphone. Le son est une vibration de l’air que le microphone transforme en petites variations de tension.',
        'Plus le son est fort, plus la tension sur S augmente.',
        'Reliez S à une entrée de la carte pour créer, par exemple, une lampe qui s’allume lorsque vous applaudissez.',
      ],
      like: 'C’est comme une oreille pour votre circuit.',
      fact: 'Le son se propage dans l’air à environ 343 mètres par seconde. La lumière est beaucoup plus rapide : c’est pourquoi vous voyez l’éclair avant d’entendre le tonnerre.',
    },
    gasSensor: {
      about: [
        'Un détecteur de fumée contient un petit élément chauffant et un matériau spécial dont la résistance varie au contact de la fumée ou d’un gaz.',
        'Une concentration plus élevée de fumée ou de gaz augmente la tension sur S. L’élément chauffant rend le capteur tiède au toucher, ce qui est normal.',
        'Dans ce laboratoire, il sert uniquement à l’apprentissage. Une habitation doit être équipée d’un véritable détecteur de fumée.',
      ],
      like: 'C’est comme un nez pour votre circuit, capable de détecter la fumée.',
      fact: 'Le gaz de cuisson est naturellement inodore ! On lui ajoute volontairement un produit odorant afin que les personnes repèrent rapidement une fuite.',
    },
    soilSensor: {
      about: [
        'Un capteur d’humidité du sol possède deux tiges métalliques que l’on enfonce dans un pot. Un sol humide conduit beaucoup mieux l’électricité qu’un sol sec.',
        'Plus le sol est humide, plus la tension sur S est élevée ; lorsqu’il est sec, cette tension diminue.',
        'Associé à une carte, il permet de créer un système qui vous indique quand une plante a besoin d’eau.',
      ],
      like: 'C’est comme enfoncer un doigt dans la terre pour vérifier son humidité, mais en utilisant l’électricité.',
      fact: 'L’eau parfaitement pure conduit très peu l’électricité. Celle présente dans le sol est conductrice parce qu’elle contient de petites quantités de minéraux et de sels.',
    },
    touchSensor: {
      about: [
        'Un capteur tactile détecte votre doigt sans bouton mécanique. Votre corps modifie légèrement le champ électrique près de sa surface, et le capteur repère cette variation.',
        'Lorsque vous le touchez, S passe à l’état haut (actif). Lorsque vous relâchez, S revient à l’état bas (inactif).',
        'Le courant mis en jeu est infime, bien trop faible pour être ressenti.',
      ],
      like: 'C’est comme l’écran d’un téléphone : il détecte votre doigt sans qu’il soit nécessaire d’appuyer.',
      fact: 'Les écrans de téléphones et de tablettes utilisent le même principe. C’est pourquoi la plupart ne fonctionnent pas avec des gants ordinaires.',
    },
    flameSensor: {
      about: [
        'Un détecteur de flamme possède un capteur optique qui détecte la lumière infrarouge, invisible pour nos yeux. Le feu en émet une grande quantité.',
        'Plus la flamme est grande et proche, plus le signal sur S est élevé. Reliez + et − à l’alimentation, puis lisez S avec une carte.',
        'Ne le testez qu’avec un adulte, à l’aide d’une petite bougie éloignée de tout matériau inflammable.',
      ],
      like: 'C’est comme la vision nocturne d’un chat, mais pour détecter les objets chauds et lumineux.',
      fact: 'Les usines utilisent ce type de capteur pour détecter un feu avant même qu’une grande quantité de fumée ne se forme.',
    },
    rainSensor: {
      about: [
        'Un capteur de pluie possède une plaque parcourue par deux réseaux de pistes métalliques en forme de peigne. Leurs dents s’intercalent sans se toucher.',
        'Lorsqu’une goutte d’eau relie deux dents, elle laisse passer un faible courant. Plus il y a de gouttes, plus le courant augmente et plus le signal S s’élève.',
        'La petite carte reliée à la plaque transforme son humidité en un signal que le système peut lire.',
      ],
      like: 'C’est comme un pont auquel chaque goutte ajoute une planche, jusqu’à ce que beaucoup de personnes puissent le traverser.',
      fact: 'De nombreuses voitures possèdent un capteur de pluie sur le pare-brise qui déclenche automatiquement les essuie-glaces.',
    },
    waterSensor: {
      about: [
        'Ce capteur possède de longues pistes de cuivre côte à côte. Une piste sur deux est reliée à S, et les pistes intermédiaires à la borne −.',
        'L’eau établit une liaison entre les pistes. Plus son niveau monte, plus la surface conductrice augmente et plus le signal est élevé.',
        'Plongez uniquement la bande de détection, jamais la partie portant les broches, et séchez-la après usage pour éviter la corrosion.',
      ],
      like: 'C’est comme une règle placée dans un verre qui indique le niveau de remplissage.',
      fact: 'Des capteurs de ce type signalent lorsqu’un aquarium, un bac à plantes ou un récupérateur d’eau risque de déborder.',
    },
    humiditySensor: {
      about: [
        'L’air contient toujours une certaine quantité d’eau sous forme de vapeur invisible. L’humidité indique cette quantité relative : 0 % correspond à un air très sec et 100 % à un air saturé en vapeur d’eau.',
        'À l’intérieur du boîtier bleu se trouve un élément qui absorbe l’humidité de l’air. Cette absorption modifie sa conductivité électrique.',
        'Reliez + et − à l’alimentation : S indique le taux d’humidité de l’air. Après une douche chaude, l’humidité d’une salle de bains peut atteindre 90 % ou davantage !',
      ],
      like: 'C’est comme une éponge qui mesure l’humidité de l’air.',
      fact: 'Les musées surveillent constamment l’humidité, car un air trop humide ou trop sec peut endommager les peintures anciennes.',
    },
    hallSensor: {
      about: [
        'Un capteur à effet Hall est une petite puce qui détecte un aimant à distance, sans contact.',
        'Approchez un aimant et S s’active. Éloignez-le et S se désactive. Aucune pièce ne bouge à l’intérieur : le capteur ne subit donc pas d’usure mécanique.',
        'Comme les autres modules de détection, il doit être alimenté par + et −.',
      ],
      like: 'C’est comme sentir l’attraction d’un aimant de réfrigérateur avant même qu’il ne touche la porte.',
      fact: 'Un compteur de vélo utilise un capteur à effet Hall et un petit aimant fixé sur la roue : il compte un tour à chaque passage de l’aimant. Ce capteur porte le nom d’Edwin Hall, qui a découvert cet effet en 1879.',
    },
    irSensor: {
      about: [
        'Un détecteur d’obstacles possède deux éléments optiques. Le transparent émet une lumière infrarouge invisible ; le sombre attend de la recevoir.',
        'Lorsqu’un objet se trouve devant le capteur, la lumière s’y réfléchit et revient vers le récepteur sombre : S s’active.',
        'Les objets sombres et mats réfléchissent moins de lumière que les objets blancs et brillants : ils doivent donc être plus proches pour être détectés.',
      ],
      like: 'C’est comme crier dans une grotte et entendre son écho revenir.',
      fact: 'Les aspirateurs robots utilisent ce type de capteur pour éviter de tomber dans les escaliers. L’appareil photo d’un téléphone peut voir cette lumière : dirigez-le vers l’émetteur transparent !',
    },
    lineSensor: {
      about: [
        'A line sensor looks down at the floor. It shines a little light and checks how much of it bounces back.',
        'White paper sends the light back up. A black line soaks it up, so no light comes back and S turns on.',
        'Put two of them under a robot, one each side of a black line, and the robot can follow the line all by itself.',
      ],
      like: 'It is like walking along a path while you watch your feet.',
      fact: 'Schools all over the world hold races for little robot cars that follow a black line.',
    },
    forceSensor: {
      about: [
        'A press sensor is a flat pad made of two thin layers. Pressing pushes them together, so more current can get through.',
        'Press harder and the signal on S gets bigger. It can tell a soft touch from a hard squeeze.',
        'It feels how hard you press, but it is not a kitchen scale: its numbers are only rough.',
      ],
      like: 'It is like a sponge: the harder you squeeze it, the more water comes out.',
      fact: 'Some electronic drum pads have press sensors inside, so hitting harder plays a louder drum.',
    },
    pulseSensor: {
      about: [
        'Every time your heart beats, a little more blood rushes into your fingertip, and blood soaks up light.',
        'The sensor shines its green light into your finger and measures how much comes back. With every beat the light dips, and S jumps up.',
        'Slide the heart rate to try a slow, resting heart or a fast one after running. A child’s heart often beats 70 to 110 times a minute.',
      ],
      like: 'It is like watching waves pass a boat, but the waves are your blood.',
      fact: 'Smart watches measure your pulse in just this way, with the little green lights on their back.',
    },
    knockSensor: {
      about: [
        'Inside the little can is a spring with a metal pin in its middle. A knock or a shake makes the spring wobble and touch the pin.',
        'Each touch closes a tiny switch, so S turns on.',
        'Use it to make a secret knock lock, or a box that knows when someone moves it.',
      ],
      like: 'It is like a jelly that wobbles when you tap the table.',
      fact: 'Some car alarms have a shake sensor that sounds the alarm when someone bumps the car.',
    },
    slideSwitch: {
      about: [
        'A stair switch, also called a two-way switch, has three legs. COM is always joined to one side: A or B.',
        'Slide the knob and COM jumps from A to B. One of the two paths is always on.',
        'Two of them can switch one stair light from the top and from the bottom. Join A to A and B to B between the switches. Then flip either one, and the light changes!',
      ],
      like: 'It is like the points on a railway that send the train down one track or the other.',
      fact: 'Almost every house with stairs has a pair of these switches: one at the top and one at the bottom.',
    },
    microSwitch: {
      about: [
        'A micro switch is a tiny switch with a metal lever. Press the lever just a little and it clicks.',
        'COM touches NC (normally closed) until you press. Then it jumps over to NO (normally open).',
        'Robots use them as bumpers to feel a wall, and machines use them to know when a door is shut.',
      ],
      like: 'It is like the button inside a fridge door that turns the light off when you close it.',
      fact: 'The click of a computer mouse comes from a micro switch under each button.',
    },
    joystick: {
      about: [
        'A joystick is two knobs in one. Pushing the stick left and right turns one knob, and pushing it up and down turns the other.',
        'Join + and −. X gives more volts as you push right, and Y gives more volts as you push up. In the middle each one gives half.',
        'Join X to a servo or to a board’s input, and the stick controls it.',
      ],
      like: 'It is like steering a car and pressing its pedals, all with one thumb.',
      fact: 'The thumb sticks on game controllers work just like this one.',
    },
    lemon: {
      about: [
        'A lemon battery is a copper coin and a nail covered in zinc, pushed into a lemon. The sour juice lets tiny charged bits travel between the two metals.',
        'One lemon gives about 0.9 V. Join the copper of one lemon to the nail of the next, and the volts add up: three lemons make about 2.7 V.',
        'Lemons can only give a tiny current. That is enough to make a red LED glow, but never enough for a lamp or a motor.',
      ],
      like: 'It is like a team of very weak pushers: one can’t do much, but in a row they push much harder.',
      fact: 'You can make a battery from potatoes, apples or even pickles. The metals do the work: the fruit just lets the charges travel.',
    },
    coinCell: {
      about: [
        'A coin cell is a flat 3 V battery, like the one in a watch, a car key or a computer.',
        'It holds a lot of energy for its size, but it can only let it out slowly. A big load pulls its volts right down.',
        'So it can light an LED for days, but it can’t spin a motor. Keep coin cells away from little children: swallowing one is very dangerous.',
      ],
      like: 'It is like a juice box with a very thin straw: lots inside, but it only comes out slowly.',
      fact: 'The name CR2032 tells you its size: 20 mm across and 3.2 mm thick.',
    },
    dynamo: {
      about: [
        'A hand dynamo is a little generator with a crank. Turning its magnets past its coils of wire makes electricity.',
        'The faster you turn the crank, the more volts it makes. Stop turning and the power stops too.',
        'Gears inside make the little motor spin much faster than your hand does.',
      ],
      like: 'It is like a bicycle light that only shines while you pedal.',
      fact: 'Big power stations work the same way, but steam, wind or water turns their giant generators instead of a hand.',
    },
    powerBank: {
      about: [
        'A power bank is a big battery in a box that you charge up. It gives a steady 5 V from its USB port, just like a phone charger.',
        'Its lights show how full it is. It gives 2 A at most: if a part tries to take more, it holds the current back to stay safe.',
        'It is a handy, safe way to power a board like the Arduino away from a computer.',
      ],
      like: 'It is like a water bottle you fill at home and drink from on a trip.',
      fact: 'Most power banks have lithium cells inside, the same kind that power phones and electric cars.',
    },
    voltmeter: {
      about: [
        'A voltmeter measures volts: how big the push is between two points.',
        'Put it next to a part, with one wire on each side. This is called connecting it across, or in parallel. Its + goes to the side nearer the battery’s +.',
        'It has a huge resistance, about 10,000,000 Ω, so almost no current goes through it and it doesn’t change your circuit.',
        'Don’t put it inside the loop: its huge resistance would stop the current.',
      ],
      like: 'It is like a pressure gauge on a water pipe: it tells how hard the water pushes without letting any out.',
      fact: 'A fresh AA battery reads about 1.5 V or a little more, and a tired one reads less. A voltmeter can tell you which batteries are still good.',
    },
    ammeter: {
      about: [
        'An ammeter measures amps: how much current flows through the loop.',
        'Put it inside the loop, so all the current has to pass through it. This is called connecting it in series.',
        'It has almost no resistance, about 0.01 Ω, so it doesn’t slow the current down.',
        'Never connect it straight across a battery: with almost no resistance, a huge current would flow, just like a short circuit.',
      ],
      like: 'It is like a water meter on a pipe: every drop has to go through it, so it can count the flow.',
      fact: 'The amp is named after André-Marie Ampère, a French scientist who studied electricity and magnets about 200 years ago.',
    },
    segment: {
      about: [
        'A 7-segment display shows numbers with 7 little LED bars, arranged like the number 8. Lighting different bars makes each number from 0 to 9.',
        'Every bar is an LED, so each one needs about 2 V, a small current of about 10 to 20 mA, and a resistor.',
        'Showing an 8 lights all 7 bars, so it uses about 7 times the current of a single bar.',
      ],
      like: 'It is like making numbers out of matchsticks: move the sticks and you get a different number.',
      fact: 'Microwave clocks, alarm clocks and petrol pumps often use 7-segment displays. Many have a tiny dot as an 8th LED for the decimal point.',
    },
    lcd: {
      about: [
        'A character LCD shows letters and numbers in rows, often 2 rows of 16 letters.',
        'Its letters are made of tiny dots of liquid crystal. They don’t make light: they work like tiny shutters that block it. A backlight LED behind them makes the screen glow.',
        'The screen part needs only about 1 mA. The backlight uses much more, often tens of milliamps. It usually runs on 5 V and is controlled by a board.',
      ],
      like: 'It is like a window with lots of tiny blinds: each one closes to make a dark dot in front of the light.',
      fact: 'Many calculators use an LCD without a backlight. It needs so little power that a tiny solar cell or battery can run it for years.',
    },
    oled: {
      about: [
        'An OLED screen is made of thousands of tiny dots called pixels, and each one makes its own light. No backlight is needed!',
        'A small 128 × 64 OLED has 8,192 pixels.',
        'Each lit pixel uses a tiny bit of current, so a screen full of white dots uses more amps than a mostly black one. Black pixels are simply off.',
      ],
      like: 'It is like a mosaic picture made of tiny glowing lights instead of tiles.',
      fact: 'Many phones and smartwatches have OLED screens. A black background saves battery there, because black pixels are switched off.',
    },
    tft: {
      about: [
        'A colour TFT screen shows full-colour pictures. Every pixel has three tiny parts: red, green and blue. Mixing them makes every colour.',
        'TFT means thin-film transistor: each tiny colour dot has its own transistor that switches it on and off.',
        'It needs a backlight made of LEDs, so it uses more current than a small OLED, often about 50 to 100 mA.',
      ],
      like: 'It is like a giant paint box with only red, green and blue, mixed in millions of tiny dots.',
      fact: 'Put a drop of water on a phone screen and look closely: it works like a magnifying glass, and you may see the tiny red, green and blue dots!',
    },
    matrix: {
      about: [
        'A dot-matrix board is a grid of LEDs in rows and columns, like 8 by 8. Lighting the right dots draws letters, and shifting them along makes a scrolling message.',
        'Each dot is an LED that needs about 20 mA. If all 64 dots of an 8 × 8 grid were fully on at once, that would be more than 1 A!',
        'So the board lights one row at a time, so fast that your eyes see the whole picture. Bigger signs still need a strong power supply.',
      ],
      like: 'It is like a stadium crowd doing a wave: each person stands up for a moment, and the picture seems to move.',
      fact: 'The scrolling signs in shops, buses and train stations are LED dot-matrix boards. The letters don’t really move: dots just switch on and off in turn.',
    },
    ledwall: {
      about: [
        'A big LED video wall, like a city TV, is made of many panels, each packed with thousands of tiny red, green and blue LEDs.',
        'Outdoor screens must be very bright to be seen in sunshine, and brighter means more amps.',
        'With so many LEDs, a big wall can use thousands of watts, as much as several kettles boiling at once. Real ones run on mains power, so only trained electricians install them.',
      ],
      like: 'It is like a giant TV made of building bricks: each brick is a panel, and you can snap on more to make it bigger.',
      fact: 'From far away you see a smooth picture, but up close you can see every single LED. Your eyes and brain blend the dots together.',
    },
    powerSupply: {
      about: [
        'A power supply plugs into the wall and gives exactly the voltage you pick, from 0 to 12 V. Engineers keep one on their desk instead of batteries.',
        'It also has a current limit. If a part tries to take more amps than the limit, the supply holds the current there and its CC light comes on. That stops LEDs from burning out!',
        'Its little screen shows two numbers: the volts it pushes, and the amps flowing out.',
      ],
      like: 'It is like a water tap you can turn up and down, with a safety valve that never lets too much water rush out.',
      fact: 'CV means “constant voltage” and CC means “constant current”. Real power supplies switch between them all by themselves, just like this one.',
    },
    potentiometer: {
      about: [
        'A potentiometer is a knob with three legs. Inside, a track of resistance runs from A to B, and a little arm called the wiper (W) slides along it as you turn.',
        'Join A to + and B to −. Then W gives a voltage in between: turn one way for 0 V, the other way for the full voltage.',
        'This is called a voltage divider. It is perfect for telling a board’s input, or a servo, how far to go.',
      ],
      like: 'It is like a playground slide: the higher you stand on it, the more push you have.',
      fact: 'The volume knob on a radio and the joysticks on game controllers are potentiometers!',
    },
    relay: {
      about: [
        'A relay is a switch worked by an electromagnet. When current flows in its coil, the coil becomes a magnet and pulls a metal arm. Click! The switch between COM and NO closes.',
        'The coil needs about 4 V (about 55 mA), but the switch can carry big currents for lamps and motors. So a small current switches a big one.',
        'The coil and the switch are not joined by any wire. They can even use two different batteries.',
      ],
      like: 'It is like asking a strong friend to open a heavy door for you: you only tap them on the shoulder.',
      fact: 'The very first computers were built from thousands of clicking relays. They were loud!',
    },
    rgbLed: {
      about: [
        'An RGB LED has three tiny LEDs inside one bulb: R is red, G is green and B is blue. They all share one − leg.',
        'Light each color through its own resistor. Red and green make yellow, red and blue make pink, and all three make white!',
        'Each little LED still works one way only, and needs a resistor, just like a normal LED.',
      ],
      like: 'It is like mixing paint, but with light: three colors can make almost any color you like.',
      fact: 'Every dot on a phone or TV screen is made of tiny red, green and blue lights, just like this one.',
    },
    speaker: {
      about: [
        'A speaker has a paper cone, a coil and a magnet. Current in the coil pushes the cone in and out, and that shakes the air into sound.',
        'More power makes it louder. Pick a low, middle or high note on its card.',
        'It is only 8 Ω, so it takes a lot of current. Too much power makes it hot, and on 9 V it can break.',
      ],
      like: 'It is like a drum that plays itself: the cone is the drum skin, and electricity is the drummer.',
      fact: 'A speaker can work backwards: shout into one and it makes a tiny current. That is how a microphone works!',
    },
    vibration: {
      about: [
        'A vibration motor is a tiny motor with a heavy weight stuck on one side. When it spins, the weight swings around and the whole motor shakes.',
        'It wants about 3 V. It shakes the same whichever way round you join it.',
        'Too many volts make it shake wildly and get hot.',
      ],
      like: 'It is like a washing machine dancing across the floor when all the clothes are on one side.',
      fact: 'Phones, game controllers and smart watches all have one inside to buzz in your hand.',
    },
    electromagnet: {
      about: [
        'An electromagnet is a coil of wire wrapped around a piece of iron. When current flows, it becomes a magnet. Turn the current off, and the magnet is gone!',
        'More current makes a stronger magnet. Swap the wires, and its north (N) and south (S) ends swap too.',
        'The coil has only a little resistance, so it takes a lot of current and gets hot if you give it too much.',
      ],
      like: 'It is like a magnet with an on and off switch.',
      fact: 'Giant electromagnets in scrapyards lift whole cars, then drop them when the power is turned off.',
    },
    regulator: {
      about: [
        'A voltage regulator is a chip that keeps its OUT pin at a steady 5 V, even when the voltage going in changes.',
        'Join IN to + (7 to 12 V) and GND to −, and take 5 V from OUT. It needs about 2 V more on IN than it gives out.',
        'The extra volts turn into heat. With a big current it gets hot, so real ones often sit on a metal heatsink.',
      ],
      like: 'It is like a dam on a river: however much water arrives, the same calm amount flows out.',
      fact: 'The 7805 is one of the most used chips ever. The “05” in its name means 5 volts.',
    },
    notGate: {
      about: [
        'A NOT gate is a tiny chip that flips its input. If A is on (1), Y is off (0). If A is off, Y is on.',
        'Logic chips need power on + and −. An input counts as on when it has more than half of the supply voltage.',
        'An input that is not joined to anything counts as off.',
      ],
      like: 'It is like a friend who always says the opposite: you say “yes”, they say “no”.',
      fact: 'Computers have billions of tiny gates like this inside, each switching billions of times a second.',
    },
    andGate: {
      about: [
        'An AND gate turns Y on only when A and B are both on.',
        'Join two switches from + to A and B. Only when both switches are on does the LED on Y light up.',
        'Like every logic chip, it needs power on + and −.',
      ],
      like: 'It is like a door with two locks: you need both keys to open it.',
      fact: 'A washing machine uses AND: it only starts when the door is shut AND you press start.',
    },
    orGate: {
      about: [
        'An OR gate turns Y on when A is on, or B is on, or both.',
        'Join two buttons from + to A and B: pressing either one lights the LED on Y.',
        'Like every logic chip, it needs power on + and −.',
      ],
      like: 'It is like a house with two doorbells, front and back: either one rings the bell.',
      fact: 'The light inside a car uses OR: it turns on when any door is open.',
    },
    xorGate: {
      about: [
        'An XOR gate turns Y on when A and B are different: one on and one off.',
        'If both are on, or both are off, Y stays off.',
        'Like every logic chip, it needs power on + and −.',
      ],
      like: 'It is like the light switches at the top and bottom of the stairs: flip either one to change the light.',
      fact: 'Computers use XOR gates to add numbers together.',
    },
    timer555: {
      about: [
        'The 555 is a famous chip that blinks all by itself. Its OUT pin turns on and off, again and again.',
        'Give it power: at least 4.5 V on + and −. Then join an LED with a resistor to OUT, and pick slow, medium or fast.',
        'Its OUT pin can give up to 200 mA, enough for a buzzer or a small lamp.',
      ],
      like: 'It is like a little drummer who keeps the beat without anyone telling them to.',
      fact: 'The 555 was first made in 1971 and is still made today. Billions of them have been built!',
    },
    oscilloscope: {
      about: [
        'An oscilloscope draws a picture of a voltage. The line goes up when the voltage goes up, and the picture slides along as time passes.',
        'Join + to the spot you want to watch, and − to the battery −. It only listens, so it does not change your circuit.',
        'Each box on the screen is one step of volts up or down. The number in the corner tells you how many volts.',
      ],
      like: 'It is like the heart monitor in a hospital, but for electricity.',
      fact: 'Engineers use oscilloscopes to see signals that change millions of times a second, much too fast for our eyes.',
    },
    zener: {
      about: [
        'A Zener diode is a diode that is happy to work backwards. Joined with its striped end toward +, it blocks the power until the push reaches 5.1 V.',
        'Above 5.1 V it lets just enough through to hold the volts there. So a resistor and a Zener turn 9 V or 12 V into a steady 5.1 V.',
        'Always put a resistor before it. Without one, too much current flows and it burns out.',
      ],
      like: 'It is like the overflow hole in a bathtub: the water can never get higher than the hole.',
      fact: 'Zener diodes are named after Clarence Zener, the scientist who explained how they work.',
    },
    pnp: {
      about: [
        'A PNP transistor is the mirror of the NPN. Its E (emitter) goes to +, and the part it switches goes from C (collector) to −.',
        'It turns on when a small current flows out of B (base), toward − through a resistor. Then a big current flows from E to C.',
        'So the NPN switches the − side of a part, and the PNP switches the + side.',
      ],
      like: 'It is like a tap that opens when you pull the handle down instead of pushing it up.',
      fact: 'Many circuits use an NPN and a PNP as a pair, one pushing and one pulling, like two kids on a seesaw.',
    },
    mosfet: {
      about: [
        'A MOSFET is a switch worked by volts, not by current. Put about 4 V on G (gate), and a big current can flow from D (drain) to S (source).',
        'The gate is like a tiny capacitor: it takes almost no current, so a board pin can switch a big motor with it.',
        'With only 2 or 3 V on G it is half on. Then it gets hot, so give G enough volts.',
      ],
      like: 'It is like a garden hose with a squeeze clip: press the clip a little, and water flows; press it all the way, and it gushes.',
      fact: 'A computer chip has billions of tiny MOSFETs inside. They are the most made thing in the whole world!',
    },
    optocoupler: {
      about: [
        'An optocoupler has a little LED and a light sensor sealed inside one dark chip. Light the LED, and the sensor lets current flow from C to E.',
        'The two sides are joined only by light, never by a wire. So one circuit can switch another with no electric path between them.',
        'Its LED needs a resistor, just like any LED.',
      ],
      like: 'It is like flashing a torch at a friend across the street to tell them to start.',
      fact: 'Optocouplers keep people safe inside chargers: the high voltage from the wall never touches the part you can hold.',
    },
    laser: {
      about: [
        'A laser module makes a beam of light that stays thin and straight, so it makes a sharp dot far away.',
        'It has its own resistor inside, so you can join it straight to about 5 V.',
        'Laser light is very strong. Never point it at anyone’s eyes, or at animals, cars or planes.',
      ],
      like: 'It is like water from a hose set to a thin jet, instead of a wide spray.',
      fact: 'Scientists bounce lasers off mirrors left on the Moon to measure how far away it is, to a few centimetres!',
    },
    irLed: {
      about: [
        'An IR LED gives infrared light. It is a colour just past red that our eyes can’t see.',
        'It works like a normal LED: + to +, and a resistor to keep it safe. It starts to shine at only 1.2 V.',
        'Phone cameras can see infrared, so a TV remote looks purple through a camera when you press a button.',
      ],
      like: 'It is like a dog whistle: it is really there, but it is too high for us to notice.',
      fact: 'A TV remote sends its buttons as a code of quick infrared flashes that the TV reads.',
    },
    solenoid: {
      about: [
        'A solenoid is a coil of wire with a loose iron rod inside. When current flows, the coil becomes a magnet and shoves the rod. Clack!',
        'When the current stops, a spring pulls the rod back in.',
        'It takes a lot of current, so a board pin can’t drive it alone. Let a MOSFET or a transistor switch it.',
      ],
      like: 'It is like a jack-in-the-box: press the switch and out it pops.',
      fact: 'Door locks, pinball flippers and the valves in washing machines all use solenoids.',
    },
    pump: {
      about: [
        'A water pump has a small motor that spins a wheel with blades, called an impeller. The spinning wheel throws the water out through the tube.',
        'More volts spin it faster, and the water goes higher. It needs about 1.5 V before it lifts any water at all.',
        'This kind sits under the water. Running it dry for a long time can harm it.',
      ],
      like: 'It is like stirring a cup of tea so fast that the tea climbs up the sides.',
      fact: 'Pumps like this water the plants in smart gardens and keep fish tanks bubbling.',
    },
    bell: {
      about: [
        'An electric bell has an electromagnet that pulls a little hammer onto a metal gong. Ding!',
        'As the hammer moves, it breaks its own circuit, so the magnet lets go and a spring pulls the hammer back. Then it all starts again, many times a second.',
        'That is why one steady battery can make it ring and ring.',
      ],
      like: 'It is like a woodpecker tapping a tree: tap, back, tap, back, as long as it has energy.',
      fact: 'School bells and old fire alarms used this same clever trick for more than 150 years.',
    },
    barGraph: {
      about: [
        'A bar graph is ten small lights in a row. A chip on its board measures the voltage on IN and lights more bars as it goes higher.',
        'No bars means IN is at −. All ten bars means IN is as high as +. Five bars means half way.',
        'The bars go green, then yellow, then red, so you can see at a glance when it is getting high.',
      ],
      like: 'It is like the fuel gauge in a car, or the battery bars on a phone.',
      fact: 'Music players use bar graphs that jump up and down with the beat. They are called VU meters.',
    },
    trafficLight: {
      about: [
        'This module has a red, a yellow and a green LED, each with its own resistor already inside.',
        'Join − to −, and any of R, Y or G to + to light that colour. It is just right for a board’s pins.',
        'Program a board to light them one after another, and you have a real traffic light!',
      ],
      like: 'It is like a tiny copy of the lights on the street corner.',
      fact: 'The first electric traffic light was put up in Cleveland, USA, in 1914. It only had red and green.',
    },
    fan: {
      about: [
        'A fan is a small motor with angled blades. When the blades spin, they push air through, which cools things down.',
        'This fan has a little circuit inside, so it only spins with + to + and − to −.',
        'It is made for 5 V. Fewer volts make it slower and quieter.',
      ],
      like: 'It is like a paper windmill, but here the motor turns the blades to make the wind.',
      fact: 'There is a fan like this inside most computers and game consoles to stop the chips from getting too hot.',
    },
    nandGate: {
      about: [
        'A NAND gate is an AND gate with a NOT on the end. Y is on, unless A and B are both on.',
        'The little circle at the tip of its symbol means “the opposite”.',
        'Like every logic chip, it needs power on + and −.',
      ],
      like: 'It is like a nightlight that stays on unless the door is shut and the big light is on.',
      fact: 'With enough NAND gates you can build any other gate, and even a whole computer!',
    },
    norGate: {
      about: [
        'A NOR gate is an OR gate with a NOT on the end. Y is on only when A and B are both off.',
        'If even one input turns on, Y turns off.',
        'Like every logic chip, it needs power on + and −.',
      ],
      like: 'It is like a quiet room sign that only lights up when nobody is talking and no music is playing.',
      fact: 'The computer that flew the Apollo astronauts to the Moon was built almost entirely from NOR gates.',
    },
    latch: {
      about: [
        'A latch is a tiny memory. A pulse on S (set) turns Q on, and Q stays on even after you let go.',
        'A pulse on R (reset) turns Q off again. With both off, it simply remembers.',
        'Take its power away and it forgets, just like a computer’s memory.',
      ],
      like: 'It is like a light switch: you flick it once and it stays where you left it.',
      fact: 'A computer’s memory has billions of tiny latches. Each one remembers a single 1 or 0.',
    },
    counter: {
      about: [
        'The 4017 counter has a row of outputs, and only one is on at a time. Each pulse on CLK moves the “on” to the next one: 0, 1, 2, 3, 4, then back to 0.',
        'Feed it pulses from a 555 blinker, and its lights chase each other along the row.',
        'A pulse on RST sends it back to 0. Join an output to RST, and it counts only up to that number.',
      ],
      like: 'It is like passing a ball around a circle of friends: each clap, the ball moves on by one.',
      fact: 'Chasing lights on shop signs and fairground rides were often made with this very chip.',
    },
    comparator: {
      about: [
        'A comparator looks at two voltages, on IN+ and IN−. When IN+ is higher, OUT turns on. When IN+ is lower, OUT turns off.',
        'Put a sensor on IN+ and a knob on IN−. The knob sets the point where it switches.',
        'It only listens to its inputs, so it does not change the circuits it watches.',
      ],
      like: 'It is like a referee who only says which of two players is taller.',
      fact: 'Thermostats use a comparator to switch the heating on when the room is colder than you set.',
    },
    hBridge: {
      about: [
        'A motor driver lets a weak board pin control a strong motor, forwards and backwards.',
        'Inside, four switches make the shape of a letter H around the motor. IN1 on: current flows one way, so the motor goes forward. IN2 on: it flows the other way, so the motor goes back.',
        'The motor gets its power from the driver’s own + and −, not from the board’s pins.',
      ],
      like: 'It is like a railway switch that sends the train left or right, but for current.',
      fact: 'Every robot car and toy drone has motor drivers to steer by spinning wheels or propellers.',
    },
    multimeter: {
      about: [
        'A multimeter is three meters in one. Turn the dial to V for volts, A for amps or Ω for ohms. It is the first tool every maker buys.',
        'For volts, touch the probes to both sides of a part. For amps, open the loop and let the current go through the meter. For ohms, take the power away and touch both ends of a part.',
        'On the beep setting, it beeps when its two probes are joined. That is great for finding broken wires!',
      ],
      like: 'It is like a doctor’s bag with a thermometer, a stethoscope and a scale, all in one.',
      fact: 'The first meter that could measure volts, amps and ohms was invented in 1920 by a post office engineer.',
    },
    logicProbe: {
      about: [
        'A logic probe tells you what a wire in a logic circuit is doing. The red light means HIGH, the green light means LOW.',
        'The PULSE light flashes whenever the wire changes, even if it changes too fast for you to see.',
        'Clip its + and − to your circuit’s power, then touch the tip to the wire you want to test.',
      ],
      like: 'It is like a doctor listening to a heartbeat with a stethoscope.',
      fact: 'Before computers were small, engineers used logic probes to hunt for faults in machines as big as a room.',
    },
    ecu: {
      about: [
        'An ECU (engine control unit) is the computer that runs a car\'s engine. A modern car has dozens of them: for the engine, the brakes, the airbags and the lights.',
        'It reads a sensor on AIN, such as the engine\'s temperature, and drives fans, pumps and lights from OUT1 to OUT6. OUT1, OUT2 and OUT3 can also run things at part speed (PWM).',
        'A car runs on 12 V, but the ECU gives its sensors a steady 5 V on its 5V pin. Each output gives only a little current: use a resistor with an LED, and a transistor for a fan or a motor.',
      ],
      like: 'It is like the car\'s brain: it feels with its sensors and moves with its outputs, many times every second.',
      fact: 'An engine ECU can make thousands of decisions every second, such as exactly when to spark each cylinder.',
    },
    plc: {
      about: [
        'A PLC (programmable logic controller) is the tough computer that runs machines in factories: belts, pumps, presses and robots.',
        'It reads a sensor on AI0. Its relay outputs Q0 to Q4 just switch on or off, and AQ0 can be set to any level in between.',
        'Real PLCs work with 24 V and are programmed in special languages such as Structured Text. This one uses 5 V so it is safe with your kit, and the details panel shows its program in Structured Text.',
      ],
      like: 'It is like the conductor of an orchestra: it tells every machine in the factory when to start and when to stop.',
      fact: 'The first PLC was made in 1968 for a car factory, to replace walls of relays that took weeks to rewire for each new car model.',
    },
    rtu: {
      about: [
        'An RTU (remote terminal unit) watches an oil or gas well far away from any town, often in the desert, and reports back to a control room.',
        'It reads a sensor on AI1, such as the well\'s pressure, and runs pumps, horns and lights from DO1 to DO4. AO1 and AO2 can be set to any level, to send a reading on to a radio or a gauge.',
        'RTUs are built to work for years in heat, dust and storms, often powered by a solar panel and a battery. Like a PLC, it is programmed in Structured Text.',
      ],
      like: 'It is like a guard who stays at a far-away well day and night, and phones the control room the moment something is wrong.',
      fact: 'A big oil field can have thousands of wells spread over hundreds of kilometres, and RTUs let a few people watch all of them from one room.',
    },
    gsm: {
      about: [
        'The SMS module is a mobile phone on a chip. It has a slot for a SIM card and a little spring antenna.',
        'After you give it power, it needs a few seconds to find the mobile network. Then, each time IN goes HIGH, it sends one text message to the phone number you set.',
        'A real SMS module needs about 4 V, and short bursts of up to 2 A while it sends, so it needs a strong power supply. Type your own message and number in the details panel.',
      ],
      like: 'It is like a little messenger that runs to your phone with a note the moment your sensor finds something.',
      fact: 'Alarm systems at farms, pumping stations and oil wells use SMS modules, because mobile networks reach places where there is no internet.',
    },
    wifi: {
      about: [
        'The Wi-Fi module joins a Wi-Fi network, just like your phone or laptop does.',
        'Once it is online, it sends the volts on IN to the cloud every second, so you can watch the reading on a phone from anywhere in the world.',
        'It works with 3 V to 5 V and uses a few tens of milliamps. The details panel shows the cloud dashboard with a little chart of what it sent.',
      ],
      like: 'It is like a postman who carries a letter from your project to the internet every second.',
      fact: 'Smart homes, weather stations and factory machines use Wi-Fi modules like this one. This is called the Internet of Things.',
    },
    bluetooth: {
      about: [
        'The Bluetooth module talks to a phone or a tablet close by, without any wires.',
        'First it pairs with the phone. Then, twice a second, it sends the volts on IN to an app on the phone.',
        'Bluetooth reaches about 10 metres and uses very little power, which is why it is used in fitness bands, headphones and toys.',
      ],
      like: 'It is like a whisper to a friend standing next to you: quiet, quick and private.',
      fact: 'Bluetooth is named after Harald Bluetooth, a Viking king who joined the tribes of Denmark together, just as Bluetooth joins devices together.',
    },
    lora: {
      about: [
        'LoRa (long range) is a radio that sends small messages very far: several kilometres in towns and even more than 10 km in open country.',
        'Every 2 seconds it sends the volts on IN to a LoRa gateway, which passes them on to the internet.',
        'It sends only a few bytes at a time, but it uses so little power that a sensor can run for years on one battery. Farms, cities and oil fields use it.',
      ],
      like: 'It is like a carrier pigeon: it carries only a tiny note, but it can fly a very long way.',
      fact: 'LoRa messages have been received hundreds of kilometres away, from radios floating high up on balloons.',
    },
    gps: {
      about: [
        'The GPS module finds out where it is on Earth by listening to satellites flying high above us.',
        'It must hear at least four satellites to work out its position. That can take a while, so it is best out in the open sky.',
        'Once it has a fix, its PPS pin gives a pulse at the start of every second, exact to a millionth of a second. Boards can use it as a perfect clock.',
      ],
      like: 'It is like finding where you are by listening to several friends call out from different places at the same time.',
      fact: 'There are about 30 GPS satellites, more than 20 000 km above us, and each one carries very precise atomic clocks.',
    },
    canBus: {
      about: [
        'CAN (controller area network) is the network inside a car that joins all its computers: the engine, the brakes, the airbags and the dashboard.',
        'This module puts the volts on IN onto the CAN bus ten times a second, as one byte in a message with its own ID number.',
        'The bus needs only two wires, CAN-H and CAN-L, twisted together so that noise from the engine cannot spoil the messages.',
      ],
      like: 'It is like a group chat in which every computer in the car can read every message, and each one picks out the messages meant for it.',
      fact: 'CAN was invented in the 1980s for cars, and now it is also used in trucks, tractors, ships, lifts and even hospital machines.',
    },
    rs485: {
      about: [
        'RS-485 sends data down a long cable, as far as about 1 km, even in noisy factories full of motors.',
        'This module writes the volts on IN into Modbus register 40001 four times a second, for the control room to read. Modbus is the language many factory machines speak.',
        'Up to 32 machines can share one pair of wires, each with its own address, and the control room asks each one in turn.',
      ],
      like: 'It is like a long string telephone through the factory, on which the control room calls each machine by its number.',
      fact: 'Modbus was made in 1979 and it is still one of the most used languages in factories, oil fields and power stations today.',
    },
    pressureSensor: {
      about: [
        'The pressure sensor measures how hard a liquid or a gas pushes inside a pipe, a tank or a well, from 0 to 200 bar.',
        'It has a dial so you can read the pressure with your eyes, and its S pin gives a signal that rises with the pressure, for a board to read.',
        'One bar is about the push of the air around us. The water in a garden hose is about 3 bar, and an oil well can push 200 bar or more.',
      ],
      like: 'It is like a tyre gauge that never stops checking, and tells a computer the answer all the time.',
      fact: 'Oil wells are watched all day by pressure sensors, because a sudden change in pressure can be the first sign of trouble deep underground.',
    },
    beacon: {
      about: [
        'A warning beacon is a light with a mirror that turns around it, so its beam sweeps all the way round and can be seen from every side.',
        'Its LEDs and their resistor are inside the dome, so you can join it straight to a board pin or to 5 V: + to + and − to −.',
        'The colour tells people what is going on: amber means a slow vehicle or a machine at work, red means danger, blue means police or rescue, and green means all clear.',
      ],
      like: 'It is like a lighthouse that has shrunk to fit on a car roof.',
      fact: 'In oil fields and chemical plants, a flashing beacon and a horn together warn workers to put on their breathing masks and walk away from a gas leak.',
    },
    atmega328: {
      about: [
        'The ATmega328P is an AVR microcontroller: a whole small computer on one chip, with memory, timers and an analog input. It is the chip inside the Arduino Uno.',
        'In AVR C you set each pin through the chip\'s registers: DDRB makes a pin an output, PORTB switches it on and off, and a timer\'s OCR register sets how bright a PWM pin is.',
        'It runs on 5 V. Each pin gives at most about 20 mA safely, so an LED always needs a resistor.',
      ],
      like: 'It is like the engine of a car taken out of the car: the same power, but now you can see and touch every part.',
      fact: 'Billions of AVR chips are inside washing machines, toys, remote controls and cars, quietly doing their job for years.',
    },
    atmega32: {
      about: [
        'The ATmega32 is a bigger AVR chip with 40 legs and four ports called A, B, C and D, each with eight pins. The ATmega16 has the very same pins.',
        'Port A can read analog sensors, and pins PB3, PD4 and PD5 can make PWM with the chip\'s timers. You program it in AVR C, for example with avr-gcc or CodeVisionAVR.',
        'It works on 5 V and, like every chip, needs a resistor in front of each LED.',
      ],
      like: 'It is like a big school building with four corridors (the ports), and every classroom door (pin) has its own number.',
      fact: 'For many years the ATmega32 and the ATmega16 have been the first microcontrollers that electronics students in many countries learn to program.',
    },
    attiny85: {
      about: [
        'The ATtiny85 is a very small AVR chip with only 8 legs: two for power, one for reset, and five that can be used.',
        'Here PB3 reads a sensor and PB0, PB1, PB2 and PB4 drive the outputs. PB0, PB1 and PB4 can dim lights and slow motors with PWM.',
        'Even so small, it has a timer, an analog input and enough memory to run a whole kettle, a fan or a toy.',
      ],
      like: 'It is like a pocket knife: tiny, but it still has every tool you need.',
      fact: 'Some ATtiny chips are so small and cheap that they are built into greeting cards that play a song when you open them.',
    },
    stm32: {
      about: [
        'The STM32 Blue Pill has an ARM Cortex-M3 chip that runs at 72 MHz, several times faster than an Arduino Uno.',
        'Its pins use 3.3 V, and its analog input reads the voltage as a number from 0 to 4095 (12 bits), four times finer than an AVR.',
        'Here it is programmed with the Arduino language (STM32duino), so the same code style works on it. Never put 5 V straight into a pin that is not marked as 5 V tolerant.',
      ],
      like: 'It is like trading a bicycle for a motorbike: the same roads, but much faster and with more gears.',
      fact: 'STM32 chips are inside drones, 3D printers, smart watches and electric scooters.',
    },
    heater: {
      about: [
        'A heating element is a coil of special wire (nichrome) that gets very hot when current flows through it, without melting.',
        'The more power it takes, the hotter it gets: first warm, then glowing dark red, then bright orange. That is how toasters, irons, ovens and kettles heat.',
        'It needs a big current, much more than a board pin can give. A board switches it through a transistor or a relay, and a thermostat stops it from getting too hot.',
      ],
      like: 'It is like a hand-rubbing warm-up: the harder the electricity pushes through the thin wire, the warmer it gets.',
      fact: 'The wire in a toaster glows at about 600 °C, but it is made of nickel and chromium so it does not burn through, even after years of breakfasts.',
    },
  },
}
