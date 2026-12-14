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
    zeros: (count) => (count === 0 ? 'aucun zéro' : count === 1 ? 'ajouter 1 zéro' : `ajouter ${count} zéros`),
    result: (first, second, zeros, value) =>
      `${first} et ${second}, puis ${zeros === 0 ? 'aucun zéro' : zeros === 1 ? 'ajouter 1 zéro' : `ajouter ${zeros} zéros`} : ${value}`,
    chartTitle: 'Couleur → chiffre',
    tip: 'Placez l’anneau doré à droite, puis lisez les couleurs de gauche à droite.',
  },
  now: (volts, amps, ohms, watts) =>
    `À cet instant, ${volts} font circuler ${amps} dans le composant, qui fournit ${watts} de puissance.` +
    (ohms === null ? '' : ` Cela signifie que sa résistance est d’environ ${ohms}.`),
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
        'Un capteur de ligne regarde le sol. Il émet une petite lumière et mesure la quantité de lumière réfléchie.',
        'Le papier blanc réfléchit la lumière. Une ligne noire l’absorbe : presque aucune lumière ne revient et la sortie S s’active.',
        'Placez-en deux sous un robot, de part et d’autre d’une ligne noire : le robot pourra suivre cette ligne tout seul.',
      ],
      like: 'C’est comme suivre un chemin en regardant où vous posez les pieds.',
      fact: 'Dans le monde entier, des écoles organisent des courses de petits robots capables de suivre une ligne noire.',
    },
    forceSensor: {
      about: [
        'Un capteur de pression est une pastille plate composée de deux couches minces. Lorsqu’on appuie dessus, elles se rapprochent et laissent passer davantage de courant.',
        'Plus vous appuyez fort, plus le signal sur S augmente. Le capteur distingue ainsi un contact léger d’une pression forte.',
        'Il mesure l’intensité de la pression, mais ce n’est pas une balance : ses valeurs restent approximatives.',
      ],
      like: 'C’est comme une éponge : plus vous la pressez fort, plus l’eau s’en échappe.',
      fact: 'Certains pads de batterie électronique contiennent des capteurs de pression : plus vous frappez fort, plus le son du tambour est puissant.',
    },
    pulseSensor: {
      about: [
        'À chaque battement du cœur, davantage de sang arrive au bout du doigt. Le sang absorbe une partie de la lumière.',
        'Le capteur éclaire votre doigt en vert et mesure la lumière réfléchie. À chaque battement, la lumière reçue diminue et le signal S augmente.',
        'Faites varier la fréquence cardiaque pour simuler un cœur au repos ou un cœur qui bat vite après une course. Celui d’un enfant bat souvent entre 70 et 110 fois par minute.',
      ],
      like: 'C’est comme observer les vagues qui passent près d’un bateau, sauf que les vagues sont celles de votre sang.',
      fact: 'Les montres connectées mesurent votre pouls de cette manière, grâce aux petites lumières vertes situées à l’arrière.',
    },
    knockSensor: {
      about: [
        'À l’intérieur du petit boîtier se trouve un ressort entourant une broche métallique. Un choc ou une secousse fait osciller le ressort jusqu’à ce qu’il touche la broche.',
        'Chaque contact ferme un petit interrupteur et active la sortie S.',
        'Utilisez-le pour créer une serrure qui reconnaît une séquence de coups ou une boîte qui détecte lorsqu’on la déplace.',
      ],
      like: 'C’est comme une gelée qui tremble lorsque vous tapez sur la table.',
      fact: 'Certaines alarmes de voiture possèdent un capteur de vibration qui déclenche l’alarme lorsqu’un véhicule est heurté.',
    },
    slideSwitch: {
      about: [
        'Un commutateur va-et-vient possède trois bornes. La borne COM est toujours reliée à l’un des deux contacts : A ou B.',
        'Déplacez le curseur : COM passe de A à B. L’un des deux chemins est toujours fermé.',
        'Deux commutateurs de ce type permettent de commander une même lampe depuis le haut et le bas d’un escalier. Reliez A à A et B à B entre les deux commutateurs. Actionnez l’un ou l’autre : l’état de la lampe change !',
      ],
      like: 'C’est comme un aiguillage ferroviaire qui dirige le train sur l’une ou l’autre voie.',
      fact: 'Presque toutes les maisons avec un escalier possèdent deux de ces interrupteurs : un en haut et un en bas.',
    },
    microSwitch: {
      about: [
        'Un microrupteur est un petit interrupteur muni d’un levier métallique. Une légère pression sur le levier produit un clic.',
        'Au repos, COM est reliée à NC (normalement fermé). Lorsque vous appuyez, le contact bascule vers NO (normalement ouvert).',
        'Les robots les utilisent comme butées pour détecter un mur, et les machines pour savoir si une porte est fermée.',
      ],
      like: 'C’est comme le bouton situé dans la porte d’un réfrigérateur, qui éteint la lumière lorsque vous la fermez.',
      fact: 'Le clic d’une souris d’ordinateur provient d’un micro-interrupteur placé sous chaque bouton.',
    },
    joystick: {
      about: [
        'Un joystick réunit deux potentiomètres. Déplacer le manche à gauche ou à droite actionne l’un ; le déplacer vers le haut ou le bas actionne l’autre.',
        'Reliez les bornes + et −. La tension X augmente lorsque vous poussez vers la droite, et la tension Y augmente lorsque vous poussez vers le haut. Au centre, chacune fournit environ la moitié de la tension.',
        'Reliez X à un servomoteur ou à une entrée de la carte : le manche pourra alors le commander.',
      ],
      like: 'C’est comme diriger une voiture et appuyer sur ses pédales avec un seul pouce.',
      fact: 'Les joysticks des manettes de jeu fonctionnent exactement de cette manière.',
    },
    lemon: {
      about: [
        'Une pile au citron est constituée d’une pièce de cuivre et d’un clou recouvert de zinc plantés dans un citron. Le jus acide permet aux charges électriques de circuler entre les deux métaux.',
        'Un citron fournit environ 0,9 V. Reliez le cuivre d’un citron au clou du suivant pour additionner les tensions : trois citrons donnent environ 2,7 V.',
        'Les citrons ne fournissent qu’un très faible courant. Cela suffit pour allumer une DEL rouge, mais pas une lampe ni un moteur.',
      ],
      like: 'C’est comme une équipe de personnes peu fortes : chacune pousse faiblement, mais ensemble elles exercent une force bien plus importante.',
      fact: 'Vous pouvez fabriquer une pile avec des pommes de terre, des pommes ou même des cornichons. Ce sont les métaux qui produisent l’énergie ; le fruit permet simplement aux charges de circuler.',
    },
    coinCell: {
      about: [
        'Une pile bouton est une pile plate de 3 V, comme celles utilisées dans les montres, les clés de voiture ou les ordinateurs.',
        'Elle stocke beaucoup d’énergie pour sa taille, mais ne peut la fournir que lentement. Une charge importante fait fortement chuter sa tension.',
        'Elle peut donc alimenter une DEL pendant plusieurs jours, mais pas faire tourner un moteur. Gardez les piles bouton hors de portée des jeunes enfants : leur ingestion est extrêmement dangereuse.',
      ],
      like: 'C’est comme une brique de jus munie d’une paille très fine : elle contient beaucoup de liquide, mais celui-ci ne sort que lentement.',
      fact: 'La référence CR2032 indique ses dimensions : 20 mm de diamètre et 3,2 mm d’épaisseur.',
    },
    dynamo: {
      about: [
        'Une dynamo à manivelle est un petit générateur. En tournant, ses aimants passent devant des bobines de fil et produisent de l’électricité.',
        'Plus vous tournez vite la manivelle, plus la tension produite augmente. Lorsque vous arrêtez, la production d’électricité cesse.',
        'Un système d’engrenages fait tourner le petit générateur beaucoup plus vite que votre main.',
      ],
      like: 'C’est comme une lampe de vélo qui ne s’allume que lorsque vous pédalez.',
      fact: 'Les grandes centrales électriques fonctionnent selon le même principe, mais leurs générateurs sont entraînés par la vapeur, le vent ou l’eau plutôt que par une manivelle.',
    },
    powerBank: {
      about: [
        'Une batterie externe est une batterie rechargeable placée dans un boîtier. Son port USB fournit une tension stable de 5 V, comme un chargeur de téléphone.',
        'Ses voyants indiquent son niveau de charge. Elle fournit au maximum 2 A : si un composant demande davantage, elle limite le courant pour rester dans une plage sûre.',
        'C’est un moyen pratique et sûr d’alimenter une carte comme Arduino sans la relier à un ordinateur.',
      ],
      like: 'C’est comme une bouteille d’eau que vous remplissez chez vous pour l’emporter en voyage.',
      fact: 'La plupart des batteries externes contiennent des cellules au lithium, du même type que celles qui alimentent les téléphones et les voitures électriques.',
    },
    voltmeter: {
      about: [
        'Un voltmètre mesure la tension, c’est-à-dire la différence de potentiel entre deux points.',
        'Branchez-le aux deux bornes du composant : c’est un branchement en dérivation, ou en parallèle. Reliez sa borne + au côté le plus proche du + de la pile.',
        'Sa résistance est très élevée, environ 10 000 000 Ω. Le courant qui le traverse est donc presque nul et il ne modifie pratiquement pas le circuit.',
        'Ne le placez pas en série dans la boucle : sa très grande résistance empêcherait le courant de circuler.',
      ],
      like: 'C’est comme un manomètre installé sur une conduite d’eau : il mesure la pression sans laisser sortir l’eau.',
      fact: 'Une pile AA neuve affiche environ 1,5 V, parfois un peu plus. Une pile usée affiche une tension plus faible. Un voltmètre permet de vérifier lesquelles sont encore utilisables.',
    },
    ammeter: {
      about: [
        'Un ampèremètre mesure l’intensité du courant qui circule dans la boucle.',
        'Insérez-le dans la boucle afin que tout le courant le traverse : c’est un branchement en série.',
        'Sa résistance est presque nulle, environ 0,01 Ω : il ne freine donc pratiquement pas le courant.',
        'Ne le branchez jamais directement aux bornes d’une pile : sa très faible résistance provoquerait un courant énorme, comme lors d’un court-circuit.',
      ],
      like: 'C’est comme un compteur d’eau installé sur une conduite : toute l’eau le traverse, ce qui lui permet de mesurer le débit.',
      fact: 'L’ampère porte le nom d’André-Marie Ampère, un scientifique français qui a étudié l’électricité et le magnétisme il y a environ 200 ans.',
    },
    segment: {
      about: [
        'Un afficheur à 7 segments présente les chiffres à l’aide de sept petites barres lumineuses disposées comme un 8. En allumant différentes barres, il peut afficher tous les chiffres de 0 à 9.',
        'Chaque segment est une DEL : il lui faut environ 2 V, un faible courant de 10 à 20 mA et une résistance de limitation.',
        'Pour afficher le chiffre 8, les sept segments s’allument : le courant consommé est donc environ sept fois supérieur à celui d’un seul segment.',
      ],
      like: 'C’est comme former des chiffres avec des allumettes : déplacez les bâtonnets et vous obtenez un autre chiffre.',
      fact: 'Les horloges de four à micro-ondes, les réveils et les pompes à essence utilisent souvent des afficheurs à sept segments. Beaucoup possèdent un huitième voyant pour le point décimal.',
    },
    lcd: {
      about: [
        'Un écran LCD alphanumérique affiche des lettres et des chiffres sur plusieurs lignes, souvent deux lignes de seize caractères.',
        'Les caractères sont formés de minuscules cellules à cristaux liquides. Elles ne produisent pas de lumière : elles agissent comme de petits volets qui la bloquent. Un rétroéclairage à DEL placé derrière l’écran le rend visible.',
        'L’afficheur lui-même ne consomme qu’environ 1 mA. Le rétroéclairage consomme beaucoup plus, souvent plusieurs dizaines de milliampères. L’ensemble fonctionne généralement sous 5 V et est commandé par une carte.',
      ],
      like: 'C’est comme une fenêtre munie de nombreux petits volets : chacun se ferme pour former un point sombre devant la lumière.',
      fact: 'De nombreuses calculatrices utilisent un écran LCD sans rétroéclairage. Sa consommation est si faible qu’une minuscule cellule solaire ou une pile peut l’alimenter pendant des années.',
    },
    oled: {
      about: [
        'Un écran OLED est composé de milliers de petits points appelés pixels, chacun produisant sa propre lumière. Aucun rétroéclairage n’est nécessaire !',
        'Un petit écran OLED de 128 × 64 pixels en contient 8 192.',
        'Chaque pixel allumé consomme un peu de courant. Un écran rempli de points blancs consomme donc davantage qu’un écran presque entièrement noir : les pixels noirs sont simplement éteints.',
      ],
      like: 'C’est comme une mosaïque composée de minuscules lumières plutôt que de carreaux.',
      fact: 'De nombreux téléphones et montres connectées possèdent un écran OLED. Un fond noir économise la batterie, car les pixels noirs sont éteints.',
    },
    tft: {
      about: [
        'Un écran TFT couleur affiche des images en couleurs. Chaque pixel contient trois sous-pixels : rouge, vert et bleu. Leur combinaison permet de produire toutes les couleurs.',
        'TFT signifie « transistor à couche mince » : chaque sous-pixel possède son propre transistor qui permet de l’allumer ou de l’éteindre.',
        'Il nécessite un rétroéclairage à DEL et consomme donc davantage qu’un petit écran OLED, souvent entre 50 et 100 mA.',
      ],
      like: 'C’est comme une immense boîte de peinture contenant uniquement du rouge, du vert et du bleu, mélangés en millions de minuscules points.',
      fact: 'Déposez une goutte d’eau sur l’écran d’un téléphone et regardez de près : elle agit comme une loupe et vous pourrez peut-être distinguer les minuscules points rouges, verts et bleus !',
    },
    matrix: {
      about: [
        'Une matrice de DEL est une grille de diodes organisées en lignes et en colonnes, par exemple 8 × 8. En allumant les bons points, on dessine des lettres ; en les décalant, on crée un message défilant.',
        'Chaque point est une DEL qui consomme environ 20 mA. Si les 64 points d’une matrice 8 × 8 étaient allumés simultanément, le courant dépasserait 1 A !',
        'La carte allume donc une ligne à la fois, si rapidement que l’œil perçoit l’image complète. Les panneaux plus grands nécessitent toutefois une alimentation puissante.',
      ],
      like: 'C’est comme une ola dans un stade : chaque personne se lève un instant et l’image semble se déplacer.',
      fact: 'Les enseignes défilantes des magasins, des bus et des gares sont des matrices de DEL. Les lettres ne se déplacent pas réellement : les points s’allument et s’éteignent successivement.',
    },
    ledwall: {
      about: [
        'Un grand écran vidéo à DEL, comme un écran urbain, est constitué de nombreux panneaux contenant chacun des milliers de petites DEL rouges, vertes et bleues.',
        'Les écrans extérieurs doivent être très lumineux pour rester visibles au soleil, ce qui nécessite une intensité plus élevée.',
        'Avec autant de DEL, un grand écran peut consommer plusieurs milliers de watts, autant que plusieurs bouilloires en fonctionnement simultané. Les installations réelles sont alimentées par le secteur et doivent être réalisées par des électriciens qualifiés.',
      ],
      like: 'C’est comme un immense téléviseur construit avec des briques : chaque brique est un panneau et vous pouvez en ajouter pour agrandir l’écran.',
      fact: 'De loin, l’image paraît uniforme ; de près, on distingue chaque DEL. Vos yeux et votre cerveau fusionnent les points pour former l’image.',
    },
    powerSupply: {
      about: [
        'Une alimentation de laboratoire se branche sur le secteur et fournit la tension choisie, de 0 à 12 V. Les ingénieurs en gardent souvent une sur leur établi plutôt que d’utiliser des piles.',
        'Elle possède également une limitation de courant. Si un composant demande une intensité supérieure à la limite réglée, l’alimentation la maintient à cette valeur et son voyant CC s’allume. Cela évite notamment de griller les DEL !',
        'Son écran affiche deux valeurs : la tension fournie et l’intensité du courant délivré.',
      ],
      like: 'C’est comme un robinet que vous pouvez ouvrir plus ou moins, muni d’une soupape qui empêche un débit excessif.',
      fact: 'CV signifie « tension constante » et CC « courant constant ». Les véritables alimentations passent automatiquement de l’un à l’autre, comme celle-ci.',
    },
    potentiometer: {
      about: [
        'Un potentiomètre est un bouton doté de trois broches. À l’intérieur, une piste résistive relie A à B et un petit curseur (W) se déplace sur cette piste lorsque vous tournez le bouton.',
        'Reliez A au + et B au −. La borne W fournit alors une tension intermédiaire : en tournant dans un sens, vous obtenez 0 V ; dans l’autre, la tension maximale.',
        'C’est un diviseur de tension, idéal pour fournir une consigne à une entrée de carte ou pour régler la position d’un servomoteur.',
      ],
      like: 'C’est comme un toboggan : plus vous vous placez haut, plus la poussée est importante.',
      fact: 'Le bouton de volume d’une radio et les joysticks des manettes de jeu sont des potentiomètres !',
    },
    relay: {
      about: [
        'Un relais est un interrupteur commandé par un électroaimant. Lorsque le courant traverse sa bobine, celle-ci devient magnétique et attire une armature métallique. Clic ! Le contact entre COM et NO se ferme.',
        'La bobine nécessite environ 4 V (environ 55 mA), tandis que le contact peut supporter des courants importants pour des lampes ou des moteurs. Un faible courant permet ainsi de commander un courant plus élevé.',
        'La bobine et le contact ne sont reliés par aucun fil. Ils peuvent même être alimentés par deux piles différentes.',
      ],
      like: 'C’est comme demander à un ami très fort d’ouvrir une porte lourde à votre place : vous n’avez qu’à lui tapoter l’épaule.',
      fact: 'Les tout premiers ordinateurs étaient constitués de milliers de relais qui claquaient bruyamment !',
    },
    rgbLed: {
      about: [
        'Une DEL RVB regroupe trois petites DEL dans un même boîtier : R pour le rouge, G pour le vert et B pour le bleu. Elles partagent toutes une borne −.',
        'Alimentez chaque couleur à travers sa propre résistance. Le rouge et le vert donnent du jaune, le rouge et le bleu du rose, et les trois couleurs ensemble produisent du blanc !',
        'Chaque petite DEL ne laisse toujours passer le courant que dans un sens et nécessite une résistance, comme une DEL classique.',
      ],
      like: 'C’est comme mélanger des peintures, mais avec de la lumière : trois couleurs permettent d’en créer presque toutes les autres.',
      fact: 'Chaque point de l’écran d’un téléphone ou d’un téléviseur est composé de minuscules lumières rouges, vertes et bleues, comme celle-ci.',
    },
    speaker: {
      about: [
        'Un haut-parleur contient une membrane en papier, une bobine et un aimant. Le courant dans la bobine fait avancer et reculer la membrane, qui met l’air en vibration et produit un son.',
        'Plus la puissance est élevée, plus le son est fort. Choisissez une note grave, moyenne ou aiguë dans sa fiche.',
        'Son impédance n’est que de 8 Ω : il peut donc consommer beaucoup de courant. Une puissance excessive le fait chauffer et une alimentation de 9 V peut l’endommager.',
      ],
      like: 'C’est comme un tambour qui joue tout seul : la membrane est la peau du tambour et l’électricité est le musicien.',
      fact: 'Un haut-parleur peut fonctionner à l’envers : si vous criez dedans, il produit un faible courant. C’est le principe de fonctionnement d’un microphone !',
    },
    vibration: {
      about: [
        'Un moteur vibrant est un petit moteur muni d’une masse excentrée. Lorsqu’il tourne, cette masse entraîne des vibrations dans tout le moteur.',
        'Il fonctionne sous environ 3 V. Le sens des branchements n’a pas d’importance : il vibre de la même façon.',
        'Une tension trop élevée provoque de fortes vibrations et une surchauffe.',
      ],
      like: 'C’est comme un lave-linge qui se déplace sur le sol lorsque tout le linge s’accumule d’un seul côté.',
      fact: 'Les téléphones, les manettes de jeu et les montres connectées en possèdent un pour vibrer dans votre main.',
    },
    electromagnet: {
      about: [
        'Un électroaimant est une bobine de fil enroulée autour d’un morceau de fer. Lorsqu’un courant la traverse, elle devient un aimant. Coupez le courant et l’effet magnétique disparaît !',
        'Plus le courant est élevé, plus l’aimant est puissant. Inversez les fils et ses pôles nord (N) et sud (S) s’inversent également.',
        'La bobine possède une faible résistance : elle peut donc consommer beaucoup de courant et chauffer si l’intensité est excessive.',
      ],
      like: 'C’est comme un aimant doté d’un interrupteur marche-arrêt.',
      fact: 'Les énormes électroaimants des casses automobiles soulèvent des voitures entières, puis les relâchent lorsque l’alimentation est coupée.',
    },
    regulator: {
      about: [
        'Un régulateur de tension est un circuit intégré qui maintient sa sortie OUT à 5 V, même lorsque la tension d’entrée varie.',
        'Reliez IN au + (de 7 à 12 V) et GND au −, puis récupérez les 5 V sur OUT. La tension d’entrée doit être supérieure d’environ 2 V à la tension de sortie.',
        'La différence de tension est dissipée sous forme de chaleur. À fort courant, le composant chauffe : les modèles réels sont souvent montés sur un dissipateur métallique.',
      ],
      like: 'C’est comme un barrage sur une rivière : quelle que soit la quantité d’eau entrante, le débit sortant reste constant.',
      fact: 'Le 7805 est l’un des circuits intégrés les plus utilisés. Le nombre « 05 » dans sa référence indique une tension de sortie de 5 volts.',
    },
    notGate: {
      about: [
        'Une porte NON est un petit circuit intégré qui inverse son entrée. Si A est active (1), Y est inactive (0). Si A est inactive, Y devient active.',
        'Les circuits logiques doivent être alimentés par les bornes + et −. Une entrée est considérée comme active lorsque sa tension dépasse la moitié de la tension d’alimentation.',
        'Une entrée qui n’est reliée à rien est considérée comme inactive.',
      ],
      like: 'C’est comme un ami qui répond toujours le contraire : vous dites « oui », il dit « non ».',
      fact: 'Les ordinateurs contiennent des milliards de petites portes logiques de ce type, chacune commutant des milliards de fois par seconde.',
    },
    andGate: {
      about: [
        'Une porte ET active Y uniquement lorsque A et B sont toutes les deux actives.',
        'Reliez deux interrupteurs entre + et les entrées A et B. La DEL reliée à Y ne s’allume que lorsque les deux interrupteurs sont fermés.',
        'Comme tout circuit logique, elle doit être alimentée par les bornes + et −.',
      ],
      like: 'C’est comme une porte équipée de deux serrures : il faut les deux clés pour l’ouvrir.',
      fact: 'Un lave-linge utilise une porte ET : il ne démarre que si la porte est fermée ET si vous appuyez sur démarrer.',
    },
    orGate: {
      about: [
        'Une porte OU active Y lorsque A est active, lorsque B est active ou lorsque les deux le sont.',
        'Reliez deux boutons entre + et A et B : appuyez sur l’un ou l’autre pour allumer la DEL reliée à Y.',
        'Comme tout circuit logique, elle doit être alimentée par les bornes + et −.',
      ],
      like: 'C’est comme une maison avec deux sonnettes, à l’avant et à l’arrière : l’une ou l’autre peut faire retentir la sonnette.',
      fact: 'L’éclairage intérieur d’une voiture utilise une porte OU : il s’allume dès qu’une porte est ouverte.',
    },
    xorGate: {
      about: [
        'Une porte OU exclusif (XOR) active Y lorsque A et B ont des états différents : l’une est active et l’autre inactive.',
        'Si les deux entrées sont actives ou si elles sont toutes les deux inactives, Y reste inactive.',
        'Comme tout circuit logique, elle doit être alimentée par les bornes + et −.',
      ],
      like: 'C’est comme les interrupteurs situés en haut et en bas d’un escalier : actionnez l’un ou l’autre pour changer l’état de la lumière.',
      fact: 'Les ordinateurs utilisent des portes XOR pour effectuer des additions.',
    },
    timer555: {
      about: [
        'Le 555 est un circuit intégré très connu qui clignote de manière autonome. Sa sortie OUT s’active et se désactive en boucle.',
        'Alimentez-le avec au moins 4,5 V entre + et −. Reliez ensuite une DEL et sa résistance à OUT, puis choisissez une fréquence lente, moyenne ou rapide.',
        'Sa sortie OUT peut fournir jusqu’à 200 mA, suffisamment pour un avertisseur sonore ou une petite lampe.',
      ],
      like: 'C’est comme un petit batteur qui garde le rythme sans qu’on ait besoin de lui donner des instructions.',
      fact: 'Le circuit 555 a été créé en 1971 et il est toujours fabriqué aujourd’hui. Des milliards d’exemplaires ont été produits !',
    },
    oscilloscope: {
      about: [
        'Un oscilloscope trace la courbe d’une tension. La ligne monte lorsque la tension augmente et le tracé défile au fil du temps.',
        'Reliez + au point que vous souhaitez observer et − au pôle négatif de la pile. L’oscilloscope mesure sans modifier le circuit.',
        'Chaque division de l’écran représente un intervalle de tension. La valeur indiquée dans le coin précise le nombre de volts correspondant.',
      ],
      like: 'C’est comme un moniteur cardiaque d’hôpital, mais pour les signaux électriques.',
      fact: 'Les ingénieurs utilisent des oscilloscopes pour observer des signaux qui changent des millions de fois par seconde, bien trop rapidement pour nos yeux.',
    },
    zener: {
      about: [
        'Une diode Zener est conçue pour fonctionner en polarisation inverse. Lorsque son extrémité marquée d’une bande est reliée au +, elle bloque le courant jusqu’à ce que la tension atteigne 5,1 V.',
        'Au-delà de 5,1 V, elle laisse passer le courant nécessaire pour maintenir cette tension. Associée à une résistance, elle permet ainsi de stabiliser une alimentation de 9 ou 12 V à environ 5,1 V.',
        'Placez toujours une résistance en série avec elle. Sans cette résistance, un courant excessif la traverserait et la détruirait.',
      ],
      like: 'C’est comme le trop-plein d’une baignoire : l’eau ne peut pas dépasser le niveau de l’orifice.',
      fact: 'Les diodes Zener portent le nom de Clarence Zener, le scientifique qui a expliqué leur fonctionnement.',
    },
    pnp: {
      about: [
        'Un transistor PNP fonctionne de manière complémentaire au NPN. Son émetteur E est relié au + et la charge commandée est placée entre le collecteur C et le −.',
        'Il devient conducteur lorsqu’un faible courant quitte la base B vers le − à travers une résistance. Un courant plus important peut alors circuler de E vers C.',
        'Le transistor NPN commande donc le côté négatif d’une charge, tandis que le PNP commande son côté positif.',
      ],
      like: 'C’est comme un robinet qui s’ouvre lorsque vous abaissez la poignée au lieu de la relever.',
      fact: 'De nombreux circuits utilisent un transistor NPN et un PNP en paire : l’un pousse et l’autre tire, comme deux enfants sur une balançoire.',
    },
    mosfet: {
      about: [
        'Un MOSFET est un interrupteur commandé par une tension plutôt que par un courant. Appliquez environ 4 V sur G (grille) pour permettre à un courant important de circuler de D (drain) vers S (source).',
        'La grille se comporte comme un minuscule condensateur et consomme presque aucun courant. Une broche de carte peut ainsi commander un moteur puissant par l’intermédiaire du MOSFET.',
        'Avec seulement 2 ou 3 V sur G, le MOSFET peut rester partiellement conducteur et chauffer. Appliquez une tension de commande suffisante.',
      ],
      like: 'C’est comme un tuyau d’arrosage muni d’une pince : appuyez légèrement et l’eau coule ; appuyez complètement et le débit devient très important.',
      fact: 'Une puce informatique contient des milliards de minuscules MOSFET. Ce sont parmi les composants les plus fabriqués au monde !',
    },
    optocoupler: {
      about: [
        'Un optocoupleur contient une petite DEL et un capteur de lumière enfermés dans un boîtier opaque. Lorsque la DEL s’allume, le capteur autorise le passage du courant de C vers E.',
        'Les deux côtés ne sont reliés que par la lumière, jamais par un conducteur électrique. Un circuit peut ainsi commander un autre circuit sans liaison électrique directe.',
        'Its LED needs a resistor, just like any LED.',
      ],
      like: 'C’est comme faire un signal lumineux avec une lampe torche à un ami de l’autre côté de la rue pour lui dire de commencer.',
      fact: 'Les optocoupleurs assurent l’isolation dans les chargeurs : la haute tension du secteur n’entre jamais en contact avec la partie que vous pouvez toucher.',
    },
    laser: {
      about: [
        'Un module laser produit un faisceau lumineux fin et rectiligne, qui forme un point précis même à grande distance.',
        'Il possède sa propre résistance : vous pouvez donc le relier directement à une alimentation d’environ 5 V.',
        'La lumière laser peut être dangereuse. Ne dirigez jamais le faisceau vers les yeux d’une personne, un animal, une voiture ou un avion.',
      ],
      like: 'C’est comme un tuyau réglé sur un jet fin plutôt que sur une large pulvérisation.',
      fact: 'Les scientifiques réfléchissent des faisceaux laser sur des miroirs déposés sur la Lune pour mesurer sa distance à quelques centimètres près !',
    },
    irLed: {
      about: [
        'Une DEL infrarouge émet une lumière située au-delà du rouge, invisible à l’œil humain.',
        'Elle fonctionne comme une DEL classique : reliez le + au + et ajoutez une résistance de protection. Elle commence à émettre dès environ 1,2 V.',
        'Les appareils photo des téléphones peuvent détecter l’infrarouge : lorsque vous appuyez sur une touche, la DEL d’une télécommande peut donc apparaître violette à l’écran.',
      ],
      like: 'C’est comme un sifflet pour chien : le son existe bel et bien, mais sa fréquence est trop élevée pour que nous l’entendions.',
      fact: 'Une télécommande transmet les commandes sous forme d’une séquence rapide de flashes infrarouges que le téléviseur décode.',
    },
    solenoid: {
      about: [
        'Un solénoïde est une bobine contenant une tige de fer mobile. Lorsqu’un courant circule, la bobine devient un électroaimant et pousse la tige. Clac !',
        'Lorsque le courant s’arrête, un ressort ramène la tige à sa position initiale.',
        'Il nécessite un courant important : une broche de carte ne peut donc pas le commander directement. Utilisez un MOSFET ou un transistor de puissance.',
      ],
      like: 'C’est comme un jouet à ressort : appuyez sur l’interrupteur et la tige jaillit.',
      fact: 'Les serrures de porte, les flippers et les électrovannes des lave-linge utilisent des solénoïdes.',
    },
    pump: {
      about: [
        'Une pompe à eau contient un petit moteur qui entraîne une roue à aubes appelée turbine. En tournant, celle-ci pousse l’eau vers la sortie du tuyau.',
        'Une tension plus élevée fait tourner le moteur plus vite et permet à l’eau de monter davantage. Il faut environ 1,5 V pour commencer à pomper l’eau.',
        'Ce modèle doit être immergé. Le faire fonctionner à sec pendant une longue période risque de l’endommager.',
      ],
      like: 'C’est comme remuer une tasse de thé si vite que le liquide remonte le long des parois.',
      fact: 'Des pompes de ce type arrosent les plantes des jardins connectés et font circuler l’eau dans les aquariums.',
    },
    bell: {
      about: [
        'Une sonnette électrique contient un électroaimant qui attire un petit marteau contre une cloche métallique. Ding !',
        'En se déplaçant, le marteau ouvre son propre circuit : l’électroaimant relâche alors le marteau et un ressort le ramène. Le cycle recommence plusieurs fois par seconde.',
        'C’est ainsi qu’une pile fournit une alimentation continue tout en produisant une sonnerie répétée.',
      ],
      like: 'C’est comme un pic qui frappe un arbre : toc, retour, toc, retour, tant qu’il dispose d’énergie.',
      fact: 'Les sonneries d’école et les anciens avertisseurs d’incendie utilisent cette même astuce depuis plus de 150 ans.',
    },
    barGraph: {
      about: [
        'Un bargraphe comporte dix petits voyants alignés. Un circuit intégré mesure la tension sur IN et allume davantage de segments à mesure qu’elle augmente.',
        'Aucun segment allumé signifie que IN est au niveau −. Dix segments indiquent que IN atteint le niveau +. Cinq segments correspondent à environ la moitié de la tension.',
        'Les segments passent du vert au jaune puis au rouge, ce qui permet de repérer immédiatement une valeur élevée.',
      ],
      like: 'C’est comme la jauge de carburant d’une voiture ou les barres de batterie d’un téléphone.',
      fact: 'Les lecteurs de musique utilisent des bargraphes qui montent et descendent au rythme du son. On les appelle vu-mètres.',
    },
    trafficLight: {
      about: [
        'Ce module contient une DEL rouge, une jaune et une verte, chacune déjà équipée de sa résistance.',
        'Reliez − au −, puis R, Y ou G au + pour allumer la couleur correspondante. Le module est adapté à une commande par les broches d’une carte.',
        'Programmez la carte pour allumer les DEL l’une après l’autre : vous obtenez un véritable feu de circulation !',
      ],
      like: 'C’est comme une version miniature des feux de circulation d’un carrefour.',
      fact: 'Le premier feu de circulation électrique a été installé à Cleveland, aux États-Unis, en 1914. Il ne comportait que le rouge et le vert.',
    },
    fan: {
      about: [
        'Un ventilateur est un petit moteur muni de pales inclinées. En tournant, celles-ci déplacent l’air et permettent de refroidir les composants.',
        'Ce ventilateur contient un petit circuit électronique : respectez donc la polarité en reliant + au + et − au −.',
        'Il est conçu pour fonctionner sous 5 V. Une tension plus faible réduit sa vitesse et le bruit produit.',
      ],
      like: 'C’est comme un moulinet en papier, sauf qu’ici le moteur fait tourner les pales pour produire du vent.',
      fact: 'La plupart des ordinateurs et des consoles de jeu contiennent un ventilateur de ce type pour empêcher les puces de surchauffer.',
    },
    nandGate: {
      about: [
        'Une porte NON-ET (NAND) est une porte ET suivie d’une inversion. Y est active sauf lorsque A et B sont toutes les deux actives.',
        'Le petit cercle à l’extrémité de son symbole représente l’inversion logique.',
        'Comme tout circuit logique, elle doit être alimentée par les bornes + et −.',
      ],
      like: 'C’est comme une veilleuse qui reste allumée, sauf si la porte est fermée et que la grande lumière est allumée.',
      fact: 'Avec suffisamment de portes NAND, vous pouvez construire toutes les autres portes logiques et même un ordinateur entier !',
    },
    norGate: {
      about: [
        'Une porte NON-OU (NOR) est une porte OU suivie d’une inversion. Y est active uniquement lorsque A et B sont toutes les deux inactives.',
        'Si une seule des entrées devient active, Y devient inactive.',
        'Comme tout circuit logique, elle doit être alimentée par les bornes + et −.',
      ],
      like: 'C’est comme un panneau « silence » qui ne s’allume que lorsque personne ne parle et qu’aucune musique ne joue.',
      fact: 'L’ordinateur qui a guidé les astronautes d’Apollo vers la Lune était constitué presque entièrement de portes NOR.',
    },
    latch: {
      about: [
        'Une bascule est une petite mémoire. Une impulsion sur S (SET) active Q, qui reste active même après la disparition de l’impulsion.',
        'Une impulsion sur R (RESET) désactive Q. Lorsque les deux entrées sont inactives, la bascule conserve simplement son état.',
        'Coupez son alimentation et elle perd son état mémorisé, comme la mémoire volatile d’un ordinateur.',
      ],
      like: 'C’est comme un interrupteur : vous l’actionnez une fois et il reste dans la position choisie.',
      fact: 'La mémoire d’un ordinateur contient des milliards de minuscules bascules. Chacune mémorise un seul 1 ou 0.',
    },
    counter: {
      about: [
        'Le compteur 4017 possède plusieurs sorties, dont une seule est active à la fois. Chaque impulsion sur CLK active la sortie suivante : 0, 1, 2, 3, 4, puis retour à 0.',
        'Envoyez-lui les impulsions d’un clignoteur 555 : les voyants s’allument alors successivement le long de la rangée.',
        'Une impulsion sur RST remet le compteur à 0. Reliez une sortie à RST pour limiter le comptage à cette valeur.',
      ],
      like: 'C’est comme faire passer un ballon entre des amis en cercle : à chaque battement, le ballon avance d’une place.',
      fact: 'Les enseignes lumineuses à effets défilants et les attractions de fête foraine ont souvent été réalisées avec cette puce.',
    },
    comparator: {
      about: [
        'Un comparateur examine les tensions sur IN+ et IN−. Lorsque IN+ est supérieure, OUT s’active. Lorsqu’elle est inférieure, OUT se désactive.',
        'Branchez un capteur sur IN+ et un potentiomètre sur IN−. Le potentiomètre règle le seuil de commutation.',
        'Il ne fait que mesurer ses entrées et ne modifie donc pas les circuits qu’il surveille.',
      ],
      like: 'C’est comme un arbitre qui indique simplement lequel de deux joueurs est le plus grand.',
      fact: 'Les thermostats utilisent un comparateur pour allumer le chauffage lorsque la pièce est plus froide que la température réglée.',
    },
    hBridge: {
      about: [
        'Un pilote de moteur permet à une broche de faible puissance de commander un moteur puissant dans les deux sens.',
        'À l’intérieur, quatre interrupteurs forment un pont en H autour du moteur. Lorsque IN1 est active, le courant circule dans un sens et le moteur avance. Lorsque IN2 est active, le courant circule dans l’autre sens et le moteur recule.',
        'Le moteur reçoit son alimentation des bornes + et − du pilote, et non directement des broches de la carte.',
      ],
      like: 'C’est comme un aiguillage ferroviaire qui dirige le train à gauche ou à droite, mais pour le courant électrique.',
      fact: 'Chaque voiture robotisée et chaque drone-jouet possède des pilotes de moteur pour commander ses roues ou ses hélices.',
    },
    multimeter: {
      about: [
        'Un multimètre réunit trois appareils de mesure. Réglez le sélecteur sur V pour les volts, A pour les ampères ou Ω pour les ohms. C’est l’un des premiers outils que tout maker se procure.',
        'Pour mesurer une tension, placez les pointes de touche de part et d’autre du composant. Pour mesurer un courant, ouvrez la boucle et insérez le multimètre en série. Pour mesurer une résistance, coupez l’alimentation et touchez les deux bornes du composant.',
        'En mode continuité, le multimètre émet un bip lorsque ses deux pointes sont reliées. C’est très pratique pour repérer les fils coupés !',
      ],
      like: 'C’est comme une mallette médicale qui réunirait un thermomètre, un stéthoscope et une balance.',
      fact: 'Le premier appareil capable de mesurer les volts, les ampères et les ohms a été inventé en 1920 par un ingénieur des postes.',
    },
    logicProbe: {
      about: [
        'Une sonde logique indique l’état d’un fil dans un circuit logique. Le voyant rouge signifie HAUT et le voyant vert signifie BAS.',
        'Le voyant PULSE clignote à chaque changement d’état du fil, même lorsque ces changements sont trop rapides pour être distingués à l’œil nu.',
        'Reliez ses bornes + et − à l’alimentation du circuit, puis placez la pointe sur le fil à tester.',
      ],
      like: 'C’est comme un médecin qui écoute un battement de cœur avec un stéthoscope.',
      fact: 'Avant la miniaturisation des ordinateurs, les ingénieurs utilisaient des sondes logiques pour rechercher des pannes dans des machines aussi grandes qu’une pièce.',
    },
    ecu: {
      about: [
        'Un calculateur moteur (ECU) est l’ordinateur qui pilote le moteur d’une voiture. Un véhicule moderne en possède des dizaines pour le moteur, les freins, les airbags, l’éclairage et d’autres fonctions.',
        'Il lit un capteur sur AIN, par exemple la température du moteur, puis commande des ventilateurs, des pompes et des voyants via OUT1 à OUT6. OUT1, OUT2 et OUT3 peuvent également piloter des équipements à vitesse variable (PWM).',
        'Une voiture fonctionne sous 12 V, mais l’ECU fournit une tension stable de 5 V à ses capteurs par la broche 5V. Chaque sortie ne délivre qu’un faible courant : utilisez une résistance avec une DEL et un transistor pour commander un ventilateur ou un moteur.',
      ],
      like: 'C’est comme le cerveau d’une voiture : il perçoit le monde avec ses capteurs et commande ses sorties des milliers de fois par seconde.',
      fact: 'Un calculateur moteur peut prendre des milliers de décisions par seconde, par exemple déterminer précisément le moment où chaque cylindre doit recevoir son étincelle.',
    },
    plc: {
      about: [
        'Un automate programmable industriel (API ou PLC) est un ordinateur robuste qui commande les machines d’une usine : convoyeurs, pompes, presses et robots.',
        'Il lit un capteur sur AI0. Ses sorties relais Q0 à Q4 fonctionnent en tout ou rien, tandis que la sortie analogique AQ0 peut prendre une valeur intermédiaire.',
        'Les automates réels fonctionnent généralement sous 24 V et se programment dans des langages spécialisés comme le Structured Text. Celui-ci utilise 5 V pour rester compatible avec votre kit ; son programme en Structured Text apparaît dans le panneau de détails.',
      ],
      like: 'C’est comme le chef d’orchestre d’un ensemble : il indique à chaque machine de l’usine quand démarrer et quand s’arrêter.',
      fact: 'Le premier automate programmable industriel a été créé en 1968 pour une usine automobile afin de remplacer des rangées de relais dont le recâblage prenait des semaines à chaque nouveau modèle.',
    },
    rtu: {
      about: [
        'Une unité terminale distante (RTU) surveille un puits de pétrole ou de gaz éloigné des villes, souvent dans le désert, et transmet ses données à une salle de contrôle.',
        'Elle lit un capteur sur AI1, par exemple la pression du puits, et commande des pompes, des avertisseurs et des voyants via DO1 à DO4. AO1 et AO2 peuvent prendre une valeur intermédiaire pour transmettre une mesure à une radio ou à un indicateur.',
        'Les RTU sont conçues pour fonctionner pendant des années malgré la chaleur, la poussière et les tempêtes. Elles sont souvent alimentées par un panneau solaire et une batterie. Comme un PLC, cet équipement se programme en Structured Text.',
      ],
      like: 'C’est comme un gardien qui surveille jour et nuit un puits éloigné et prévient la salle de contrôle dès qu’un problème survient.',
      fact: 'Un grand champ pétrolier peut compter des milliers de puits répartis sur des centaines de kilomètres. Les unités terminales distantes permettent à quelques personnes de les surveiller depuis une seule salle.',
    },
    gsm: {
      about: [
        'Le module SMS est un téléphone mobile miniaturisé dans une puce. Il possède un emplacement pour carte SIM et une petite antenne hélicoïdale.',
        'Après sa mise sous tension, il lui faut quelques secondes pour trouver le réseau mobile. Ensuite, chaque passage de IN à l’état HAUT déclenche l’envoi d’un SMS au numéro configuré.',
        'Un véritable module SMS nécessite environ 4 V et peut demander des pointes de courant allant jusqu’à 2 A pendant l’envoi. Il lui faut donc une alimentation suffisamment puissante. Saisissez votre message et votre numéro dans le panneau de détails.',
      ],
      like: 'C’est comme un petit messager qui apporte une note à votre téléphone dès que le capteur détecte quelque chose.',
      fact: 'Les systèmes d’alarme des fermes, des stations de pompage et des puits de pétrole utilisent des modules SMS, car les réseaux mobiles couvrent des endroits dépourvus d’accès Internet.',
    },
    wifi: {
      about: [
        'Le module Wi-Fi se connecte à un réseau sans fil, comme le ferait un téléphone ou un ordinateur portable.',
        'Une fois connecté, il transmet chaque seconde au cloud la tension mesurée sur IN. Vous pouvez ainsi consulter cette valeur sur un téléphone, où que vous soyez.',
        'Il fonctionne sous une tension de 3 à 5 V et consomme quelques dizaines de milliampères. Le panneau de détails présente le tableau de bord cloud et un graphique des données transmises.',
      ],
      like: 'C’est comme un facteur qui transmet chaque seconde un message de votre projet vers Internet.',
      fact: 'Les maisons connectées, les stations météo et les machines industrielles utilisent des modules Wi-Fi de ce type. C’est ce qu’on appelle l’Internet des objets.',
    },
    bluetooth: {
      about: [
        'Le module Bluetooth communique sans fil avec un téléphone ou une tablette située à proximité.',
        'Il commence par s’appairer avec le téléphone, puis transmet deux fois par seconde à une application la tension mesurée sur IN.',
        'La portée du Bluetooth est d’environ 10 mètres et sa consommation est très faible. Il est donc utilisé dans les bracelets connectés, les écouteurs et les jouets.',
      ],
      like: 'C’est comme un murmure adressé à un ami juste à côté de vous : discret, rapide et privé.',
      fact: 'Le Bluetooth tire son nom de Harald à la Dent bleue, un roi viking qui a unifié les tribus du Danemark, tout comme cette technologie relie les appareils.',
    },
    lora: {
      about: [
        'LoRa (Long Range) est une technologie radio qui transmet de petits messages sur de longues distances : plusieurs kilomètres en ville et parfois plus de 10 km en terrain dégagé.',
        'Toutes les deux secondes, le module envoie la tension mesurée sur IN à une passerelle LoRa, qui la transmet ensuite à Internet.',
        'Il ne transmet que quelques octets à la fois, mais consomme si peu d’énergie qu’un capteur peut fonctionner plusieurs années sur une seule pile. Cette technologie est utilisée dans les exploitations agricoles, les villes et les sites pétroliers.',
      ],
      like: 'C’est comme un pigeon voyageur : il transporte un tout petit message, mais peut parcourir une très longue distance.',
      fact: 'Des messages LoRa ont été reçus à des centaines de kilomètres, depuis des émetteurs radio transportés très haut par des ballons.',
    },
    gps: {
      about: [
        'Le module GPS détermine sa position sur Terre en recevant les signaux de satellites en orbite.',
        'Il doit recevoir les signaux d’au moins quatre satellites pour calculer sa position. L’acquisition peut prendre un certain temps : elle est plus facile dans un endroit dégagé.',
        'Une fois la position acquise, sa broche PPS émet une impulsion au début de chaque seconde, avec une précision de l’ordre de la microseconde. Les cartes peuvent l’utiliser comme référence temporelle très précise.',
      ],
      like: 'C’est comme déterminer votre position en écoutant plusieurs amis vous appeler simultanément depuis différents endroits.',
      fact: 'Il existe environ 30 satellites GPS, à plus de 20 000 km au-dessus de nous, et chacun possède des horloges atomiques extrêmement précises.',
    },
    canBus: {
      about: [
        'Le CAN (Controller Area Network) est le réseau embarqué qui relie les calculateurs d’une voiture : moteur, freins, airbags et tableau de bord.',
        'Ce module transmet la tension présente sur IN sur le bus CAN dix fois par seconde, sous forme d’un octet dans un message identifié par son propre ID.',
        'Le bus ne nécessite que deux fils, CAN-H et CAN-L, torsadés ensemble afin de limiter les perturbations électromagnétiques produites par le moteur.',
      ],
      like: 'C’est comme une conversation de groupe dans laquelle chaque calculateur de la voiture peut lire tous les messages et sélectionner ceux qui lui sont destinés.',
      fact: 'Le bus CAN a été inventé dans les années 1980 pour l’automobile. Il est aujourd’hui également utilisé dans les camions, les tracteurs, les navires, les ascenseurs et même les équipements hospitaliers.',
    },
    rs485: {
      about: [
        'RS-485 transmet des données sur un long câble, jusqu’à environ 1 km, même dans les environnements industriels perturbés par de nombreux moteurs.',
        'Ce module écrit la tension mesurée sur IN dans le registre Modbus 40001, quatre fois par seconde, afin que la salle de contrôle puisse la lire. Modbus est un protocole de communication largement utilisé par les équipements industriels.',
        'Jusqu’à 32 équipements peuvent partager une même paire de fils, chacun possédant sa propre adresse. La salle de contrôle interroge les appareils à tour de rôle.',
      ],
      like: 'C’est comme un téléphone à ficelle qui traverserait l’usine : la salle de contrôle appelle chaque machine par son numéro.',
      fact: 'Modbus a été créé en 1979 et reste aujourd’hui l’un des protocoles les plus utilisés dans les usines, les champs pétroliers et les centrales électriques.',
    },
    pressureSensor: {
      about: [
        'Le capteur de pression mesure la pression exercée par un liquide ou un gaz dans une conduite, un réservoir ou un puits, de 0 à 200 bar.',
        'Il possède un cadran qui permet de lire directement la pression. Sa broche S fournit également un signal qui augmente avec la pression et peut être lu par une carte.',
        'Un bar correspond approximativement à la pression de l’air qui nous entoure. L’eau d’un tuyau d’arrosage atteint environ 3 bar, tandis qu’un puits pétrolier peut dépasser 200 bar.',
      ],
      like: 'C’est comme un manomètre de pneu qui mesure en permanence et transmet continuellement le résultat à un ordinateur.',
      fact: 'Les puits de pétrole sont surveillés en permanence par des capteurs de pression, car une variation soudaine peut être le premier signe d’un problème en profondeur.',
    },
    beacon: {
      about: [
        'Un gyrophare est un voyant doté d’un réflecteur rotatif. Son faisceau balaie tout l’horizon et reste visible depuis toutes les directions.',
        'Ses DEL et leurs résistances sont intégrées dans le boîtier. Vous pouvez donc le relier directement à une broche de carte ou à une alimentation de 5 V, en respectant la polarité.',
        'La couleur indique la situation : l’orange signale un véhicule lent ou une machine en fonctionnement, le rouge un danger, le bleu les services de police ou de secours, et le vert une situation normale.',
      ],
      like: 'C’est comme un phare maritime miniaturisé pour tenir sur le toit d’une voiture.',
      fact: 'Dans les champs pétroliers et les usines chimiques, un gyrophare et une sirène avertissent les travailleurs de mettre leur masque respiratoire et de s’éloigner en cas de fuite de gaz.',
    },
    atmega328: {
      about: [
        'L’ATmega328P est un microcontrôleur AVR : un petit ordinateur intégré dans une seule puce, avec de la mémoire, des temporisateurs et une entrée analogique. C’est le circuit utilisé sur l’Arduino Uno.',
        'En AVR C, chaque broche se configure à l’aide des registres du microcontrôleur : DDRB définit une broche en sortie, PORTB la met à l’état haut ou bas, et le registre OCR d’un temporisateur règle le rapport cyclique d’une sortie PWM.',
        'Il fonctionne sous 5 V. Chaque broche peut fournir en toute sécurité environ 20 mA au maximum : une DEL doit donc toujours être associée à une résistance.',
      ],
      like: 'C’est comme un moteur de voiture sorti de son véhicule : il conserve la même puissance, mais vous pouvez désormais voir et toucher chaque composant.',
      fact: 'Des milliards de puces AVR équipent les lave-linge, les jouets, les télécommandes et les voitures, où elles accomplissent discrètement leur travail pendant des années.',
    },
    atmega32: {
      about: [
        'L’ATmega32 est un microcontrôleur AVR plus grand, doté de 40 broches et de quatre ports A, B, C et D comportant chacun huit broches. L’ATmega16 possède le même brochage.',
        'Le port A peut lire des capteurs analogiques. Les broches PB3, PD4 et PD5 peuvent produire un signal PWM grâce aux temporisateurs du circuit. La programmation se fait en AVR C, par exemple avec avr-gcc ou CodeVisionAVR.',
        'Il fonctionne sous 5 V et, comme tout circuit intégré, nécessite une résistance en série avec chaque DEL.',
      ],
      like: 'C’est comme un grand établissement scolaire avec quatre couloirs (les ports), où chaque porte de classe (broche) possède son propre numéro.',
      fact: 'Depuis de nombreuses années, l’ATmega32 et l’ATmega16 font partie des premiers microcontrôleurs que les étudiants en électronique apprennent à programmer dans de nombreux pays.',
    },
    attiny85: {
      about: [
        'L’ATtiny85 est un très petit microcontrôleur AVR qui ne possède que huit broches : deux pour l’alimentation, une pour la réinitialisation et cinq broches utilisables.',
        'Ici, PB3 lit un capteur et PB0, PB1, PB2 et PB4 commandent les sorties. PB0, PB1 et PB4 peuvent faire varier l’intensité lumineuse ou ralentir un moteur grâce au PWM.',
        'Malgré sa petite taille, il possède un temporisateur, une entrée analogique et suffisamment de mémoire pour commander un appareil comme une bouilloire, un ventilateur ou un jouet.',
      ],
      like: 'C’est comme un couteau suisse : minuscule, mais doté de tous les outils nécessaires.',
      fact: 'Certaines puces ATtiny sont si petites et peu coûteuses qu’elles sont intégrées dans des cartes de vœux qui jouent une mélodie lorsqu’on les ouvre.',
    },
    stm32: {
      about: [
        'La carte STM32 Blue Pill est équipée d’un processeur ARM Cortex-M3 cadencé à 72 MHz, plusieurs fois plus rapide que celui d’un Arduino Uno.',
        'Ses broches fonctionnent sous 3,3 V et son entrée analogique convertit la tension en une valeur comprise entre 0 et 4095 (12 bits), offrant une résolution quatre fois supérieure à celle d’un AVR 10 bits.',
        'Cette carte est ici programmée avec l’environnement Arduino (STM32duino), ce qui permet de conserver un style de code familier. N’appliquez jamais directement 5 V à une broche qui n’est pas explicitement tolérante au 5 V.',
      ],
      like: 'C’est comme remplacer un vélo par une moto : les mêmes routes, mais un déplacement beaucoup plus rapide et davantage de possibilités.',
      fact: 'Les puces STM32 équipent des drones, des imprimantes 3D, des montres connectées et des trottinettes électriques.',
    },
    heater: {
      about: [
        'Un élément chauffant est une résistance en fil spécial (nichrome) qui devient très chaude lorsqu’un courant la traverse, sans fondre.',
        'Plus la puissance électrique dissipée est élevée, plus l’élément chauffe : il devient d’abord tiède, puis rouge sombre et enfin orange vif. C’est ainsi que chauffent les grille-pain, les fers, les fours et les bouilloires.',
        'Il nécessite un courant important, bien supérieur à ce qu’une broche de carte peut fournir. La carte le commande au moyen d’un transistor ou d’un relais, tandis qu’un thermostat évite toute surchauffe.',
      ],
      like: 'C’est comme se réchauffer les mains en les frottant : plus le courant traverse fortement le fil fin, plus celui-ci chauffe.',
      fact: 'Le fil d’un grille-pain devient incandescent autour de 600 °C. Il est fabriqué en nickel et en chrome afin de ne pas brûler, même après des années d’utilisation.',
    },
  },
}
