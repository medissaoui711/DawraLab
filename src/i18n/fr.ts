import type { GateType, PartCategory, RadioType, SensedPart } from '@/circuit/catalog'
import type { MissionId } from '@/circuit/missions'
import type { PresetCategory, PresetId, PresetLevel, PresetTexts } from '@/circuit/presets'
import type { PartStatus } from '@/circuit/solver'
import type {
  DemoId,
  DisplayMode,
  DisplayTint,
  LampColor,
  LedColor,
  MeterDial,
  PartType,
  PinMode,
  SignEffect,
  WireColor,
} from '@/circuit/types'

type PartText = { name: string; description: string; working: string }

export type Dictionary = {
  app: {
    title: string
    subtitle: string
  }
  parts: Record<PartType, PartText>
  /** the label of each sensor's control: what you change in the world around it */
  sense: Record<SensedPart, string>
  categories: Record<PartCategory, string>
  colors: Record<LampColor | LedColor | WireColor | 'auto', string>
  status: Record<PartStatus, string>
  tips: {
    lampWeak: string
    lampOver: string
    burnt: string
    ledReverse: string
    ledOver: string
    ledOff: string
    motorWeak: string
    motorOver: string
    motorReverse: string
    short: string
    resistorHot: string
    batteryIdle: string
    fuseBlown: string
    fuseNear: string
    capacitorReverse: string
    diodeReverse: string
    transistorBase: string
    arduinoPin: string
    solarDark: string
    meterReverse: string
    servoPower: string
    sensorPower: string
    followHint: string
    displayPower: string
    displayWeak: string
    displayReverse: string
    displaySignal: string
  }
  sidebar: { title: string; hint: string; search: string; noResults: string; tapToAdd: string }
  toolbar: {
    examples: string
    undo: string
    redo: string
    running: string
    paused: string
    clear: string
    soundOn: string
    soundOff: string
    language: string
    theme: string
    help: string
    more: string
    toolbox: string
    /** the Pipeline Lab page: GitHub Actions workflows simulated like circuits */
    pipelines: string
    /** its one line under the name, in the menu of labs */
    pipelinesHint: string
    /** the menu of labs behind the logo and name */
    labs: string
    /** the Telecom Lab page: phones, towers and 2G–5G */
    telecom: string
    telecomHint: string
    /** the Power Lab page: from power plant to socket */
    power: string
    powerHint: string
    /** the Hydraulics Lab page: water and oil under pressure */
    hydraulics: string
    hydraulicsHint: string
  }
  confirm: {
    clearTitle: string
    clearBody: string
    loadTitle: string
    loadBody: string
    cancel: string
    clear: string
    load: string
  }
  presets: Record<PresetId, { name: string; description: string }>
  /** the examples gallery */
  gallery: {
    title: string
    description: (count: number) => string
    all: string
    /** what the list of shelves is called, for screen readers */
    shelves: string
    categories: Record<PresetCategory, { name: string; short: string; blurb: string }>
    levels: Record<PresetLevel, string>
    /** the search box: its placeholder, its label for screen readers and its clear button */
    search: string
    searchLabel: string
    clearSearch: string
    /** the Easy / Medium / Hard filter: its label and the choice that shows every level */
    levelFilter: string
    anyLevel: string
    /** how many examples the search found */
    found: (count: number) => string
    noResults: string
    noResultsHint: string
    /** clears the search and the level filter */
    showAll: string
    /** words some examples show on their screens */
    screens: Omit<PresetTexts, 'citySign'>
  }
  inspector: {
    tab: string
    missionsTab: string
    empty: string
    emptyHint: string
    voltage: string
    current: string
    power: string
    speed: string
    brightness: string
    batteryVoltage: string
    color: string
    resistance: string
    switchState: string
    on: string
    off: string
    knob: string
    rotate: string
    duplicate: string
    delete: string
    repair: string
    wire: string
    wireColor: string
    wireCurrent: string
    deleteWire: string
    readings: string
    settings: string
    whatItDoes: string
    plusEnd: string
    minusEnd: string
    capacitance: string
    rating: string
    light: string
    charge: string
    program: string
    programHint: string
    code: string
    pinModes: Record<PinMode, string>
    a0: string
    angle: string
    signal: string
  }
  node: { on: string; off: string; press: string; replace: string }
  /** screens: the 7-segment display, LCD, OLED, colour screen, LED sign and city TV */
  display: {
    modes: Record<DisplayMode, string>
    effects: Record<SignEffect, string>
    demos: Record<DemoId, string>
    tints: Record<DisplayTint, string>
    show: string
    digits: string
    size: string
    across: string
    down: string
    backlight: string
    text: string
    number: string
    line: (n: number) => string
    effect: string
    picture: string
    upload: string
    replace: string
    remove: string
    mediaHint: string
    tooBig: string
    badFile: string
    play: string
    pause: string
    next: string
    leds: (w: number, h: number) => string
    signal: string
    noPower: string
    /** what a fresh screen shows until you type your own words */
    samples: {
      lcd: string
      oled: string
      tft: string
      matrix: string
      citySign: string
      newsTitle: string
      news: string
      ad: string
    }
  }
  statusBar: {
    complete: string
    open: string
    short: string
    noBattery: string
    empty: string
    paused: string
    count: (parts: number, wires: number) => string
    batteryCurrent: string
  }
  toasts: {
    lampBurnt: string
    ledBurnt: string
    short: string
    mission: string
    copied: string
    fuseBlown: string
    partBurnt: string
  }
  missions: {
    title: string
    progress: (done: number, total: number) => string
    reset: string
    allDone: string
    items: Record<MissionId, string>
  }
  empty: { title: string; body: string; cta: string }
  help: { title: string; intro: string; steps: string[]; shortcuts: string; keys: [string, string][] }
  drag: { drop: string }
  wirePalette: string
  controls: { zoomIn: string; zoomOut: string; fit: string }
  /** the power supply, potentiometer, relay, RGB LED, speaker, chips and oscilloscope */
  workshop: {
    tips: {
      supplyLimit: string
      potHint: string
      potHot: string
      relayWeak: string
      relayHint: string
      rgbHint: string
      speakerOver: string
      magnetHot: string
      regulatorLow: string
      regulatorHot: string
      regulatorHint: string
      chipPower: string
      chipWeak: string
      chipReverse: string
      timerWeak: string
      scopeHint: string
    }
    voltage: string
    limit: string
    limitHint: string
    knobSize: string
    wiper: string
    note: string
    /** low, middle and high */
    notes: [string, string, string]
    /** what a buzzer plays */
    sound: string
    /** beep, police siren, fast siren, two-tone: short words that fit the card */
    sounds: [string, string, string, string]
    /** one line about each sound, in the details panel */
    soundHints: [string, string, string, string]
    speed: string
    /** slow, medium and fast */
    speeds: [string, string, string]
    perSecond: (n: number) => string
    span: string
    seconds: (n: number) => string
    strength: string
    shake: string
    loudness: string
    open: string
    closed: string
    coil: string
    contactCurrent: string
    regulatorIn: string
    regulatorOut: string
    truthTable: string
    truthHint: string
    gateRules: Record<GateType, string>
    scopeReading: string
  }
  /** the new switches, the joystick and the small power sources: lemons, coin cell, crank, power bank */
  inputs: {
    tips: {
      lemonTiny: string
      lemonMore: string
      coinSag: string
      crank: string
      bankLimit: string
      slideHint: string
      microHint: string
      joystickPower: string
    }
    lemons: string
    lemonCount: (n: number) => string
    crank: string
    toA: string
    toB: string
    slideTo: string
    lever: string
    pressed: string
    stickX: string
    stickY: string
    volts: string
  }
  /** the Zener, PNP, MOSFET, optocoupler, laser, IR LED … the chips, the multimeter and the logic probe */
  lab: {
    tips: {
      zenerHint: string
      zenerLow: string
      zenerForward: string
      zenerHot: string
      pnpBase: string
      mosfetGate: string
      mosfetHalf: string
      mosfetHot: string
      optoHint: string
      laserSafety: string
      laserWeak: string
      irEyes: string
      irCamera: string
      solenoidWeak: string
      solenoidHot: string
      pumpWeak: string
      bellWeak: string
      bellHot: string
      modulePower: string
      barHint: string
      trafficHint: string
      fanReverse: string
      fanWeak: string
      latchHint: string
      counterHint: string
      comparatorHint: string
      bridgeHint: string
      bridgeHot: string
      meterVolts: string
      meterAmps: string
      meterAmpsShort: string
      meterOhms: string
      meterOutside: string
      meterReverse: string
      meterBeep: string
      probePower: string
      probeLoose: string
      beaconHint: string
      beaconHot: string
      heaterHint: string
      heaterHot: string
    }
    eyes: string
    camera: string
    /** how hot the heating element is */
    heat: string
    lookWith: string
    viewHint: string
    dial: string
    dials: Record<MeterDial, string>
    dialHints: Record<MeterDial, string>
    reading: string
    gate: string
    held: string
    push: string
    flow: string
    inVolts: string
    bars: (n: number) => string
    count: string
    forward: string
    back: string
    stop: string
    high: string
    low: string
    pulse: string
    latchTable: { title: string; hint: string; keeps: string }
    bridgeTable: { title: string; hint: string; motor: string }
  }
  /** the message modules: SMS, Wi-Fi, Bluetooth, LoRa, GPS, CAN bus and RS-485 */
  radio: {
    tips: {
      power: string
      /** while it joins its network (the GPS: while it looks for satellites) */
      joining: Record<RadioType, string>
      /** once it has joined: what it does now */
      ready: Record<RadioType, string>
      /** the SMS module, while a text is going out */
      sending: string
      /** the SMS module, after it sent one */
      sent: string
    }
    /** one word on the card while it joins: "Recherche", "Pairing" … */
    joining: Record<RadioType, string>
    /** who gets what it sends: a phone, the cloud, the control room … */
    receivers: Record<RadioType, string>
    sending: string
    ready: string
    sent: (n: number) => string
    sats: (n: number) => string
    /** the SMS module's settings */
    message: string
    phone: string
    messageHint: string
    defaultMessage: string
    noMessages: string
    delivered: string
    /** the value it is sending right now */
    now: string
    /** how many messages it has sent */
    messages: string
    distance: string
    signal: string
    position: string
    waiting: string
  }
  units: { volt: string; amp: string; milliamp: string; watt: string; ohm: string }
}

/** French locale dictionary. */
export const fr: Dictionary = {
  app: { title: 'DawraLab', subtitle: 'Laboratoire 3D de circuits et de robotique' },
  parts: {
    battery: {
      name: 'Batterie',
      description: 'Fournit l’énergie à votre circuit. Elle possède une borne + et une borne −.',
      working: 'Alimente le circuit',
    },
    switch: {
      name: 'Interrupteur',
      description: 'Ouvre et ferme le circuit pour couper ou rétablir le courant.',
      working: 'Activé',
    },
    button: {
      name: 'Bouton-poussoir',
      description: 'Laisse passer le courant uniquement pendant que vous maintenez le bouton enfoncé.',
      working: 'Enfoncé',
    },
    dimmer: {
      name: 'Variateur',
      description: 'Tournez-le pour augmenter ou diminuer la luminosité.',
      working: 'En fonctionnement',
    },
    resistor: {
      name: 'Résistance',
      description: 'Limite le courant afin de protéger les composants fragiles.',
      working: 'En fonctionnement',
    },
    lamp: {
      name: 'Lampe',
      description: 'Produit de la lumière. Une puissance excessive peut la griller !',
      working: 'Allumée',
    },
    led: {
      name: 'DEL',
      description: 'Un petit voyant qui ne fonctionne que dans un seul sens : le + vers le +.',
      working: 'Allumée',
    },
    motor: {
      name: 'Moteur',
      description: 'Tourne sur lui-même. Inversez ses fils pour changer le sens de rotation.',
      working: 'En rotation',
    },
    buzzer: {
      name: 'Avertisseur sonore',
      description: 'Émet un bip. Plus la puissance est élevée, plus le son est fort.',
      working: 'Émet un bip',
    },
    solar: {
      name: 'Panneau solaire',
      description: 'Transforme la lumière du soleil en électricité. Plus l’ensoleillement est fort, plus la production augmente.',
      working: 'Produit de l’énergie',
    },
    arduino: {
      name: 'Arduino Uno',
      description: 'Un petit ordinateur. Programmez chaque broche pour l’allumer, la faire clignoter ou varier progressivement.',
      working: 'Exécute le programme',
    },
    nano: {
      name: 'Arduino Nano',
      description: 'Un Arduino compact qui possède les mêmes broches que l’Uno. Idéal pour les petits projets.',
      working: 'Exécute le programme',
    },
    mega: {
      name: 'Arduino Mega',
      description: 'Un Arduino de grande taille doté de nombreuses broches pour les projets complexes.',
      working: 'Exécute le programme',
    },
    esp32: {
      name: 'ESP32',
      description: 'Une carte rapide avec Wi-Fi et Bluetooth. Ses broches fonctionnent en 3,3 volts.',
      working: 'Exécute le programme',
    },
    esp8266: {
      name: 'ESP8266 NodeMCU',
      description: 'Une petite carte Wi-Fi dont les broches fonctionnent en 3,3 volts.',
      working: 'Exécute le programme',
    },
    pico: {
      name: 'Raspberry Pi Pico',
      description: 'Une petite carte programmable en MicroPython. Ses broches fonctionnent en 3,3 volts.',
      working: 'Exécute le programme',
    },
    microbit: {
      name: 'micro:bit',
      description: 'Une carte éducative de poche avec des voyants et des boutons. Ses broches fonctionnent en 3,3 volts.',
      working: 'Exécute le programme',
    },
    raspberrypi: {
      name: 'Raspberry Pi',
      description: 'Un véritable mini-ordinateur programmable en Python. Ses broches fonctionnent en 3,3 volts.',
      working: 'Exécute le programme',
    },
    aiBoard: {
      name: 'Carte IA',
      description: 'Une carte à laquelle vous pouvez parler. Décrivez votre besoin et l’IA configure ses broches pour vous.',
      working: 'Prêt',
    },
    capacitor: {
      name: 'Condensateur',
      description: 'Stocke temporairement de l’énergie, puis la restitue.',
      working: 'En fonctionnement',
    },
    diode: {
      name: 'Diode',
      description: 'Laisse passer le courant dans un seul sens, comme une porte à sens unique.',
      working: 'Laisse passer le courant',
    },
    transistor: {
      name: 'Transistor',
      description: 'Un petit interrupteur électronique : un faible courant sur B commande un courant plus important entre C et E.',
      working: 'Activé',
    },
    fuse: {
      name: 'Fusible',
      description: 'Se coupe volontairement lorsqu’un courant trop important circule afin de protéger le reste du circuit.',
      working: 'En fonctionnement',
    },
    ldr: {
      name: 'Capteur de lumière',
      description: 'Laisse passer davantage de courant lorsqu’il reçoit plus de lumière.',
      working: 'Détecte la lumière',
    },
    voltmeter: {
      name: 'Voltmètre',
      description: 'Mesure la tension entre ses deux bornes. Branchez-le en parallèle avec un composant.',
      working: 'Mesure en cours',
    },
    ammeter: {
      name: 'Ampèremètre',
      description: 'Mesure l’intensité du courant qui le traverse. Placez-le en série dans la boucle.',
      working: 'Mesure en cours',
    },
    servo: {
      name: 'Servomoteur',
      description: 'Tourne jusqu’à l’angle demandé et le maintient. Alimentez-le, puis envoyez un signal sur S.',
      working: 'Tourne',
    },
    thermistor: {
      name: 'Thermistance',
      description: 'Un capteur thermique qui laisse passer davantage de courant lorsque sa température augmente.',
      working: 'Détecte la chaleur',
    },
    tilt: {
      name: 'Interrupteur d’inclinaison',
      description: 'Se déclenche lorsque vous l’inclinez.',
      working: 'Incliné',
    },
    reed: {
      name: 'Interrupteur magnétique',
      description: 'Se déclenche lorsqu’un aimant s’approche.',
      working: 'Aimant détecté',
    },
    tempSensor: {
      name: 'Capteur de température',
      description: 'Mesure la température. Plus il fait chaud, plus le signal sur S augmente.',
      working: 'Détection en cours',
    },
    ultrasonic: {
      name: 'Capteur de distance',
      description: 'Utilise des ultrasons inaudibles pour mesurer une distance. Plus l’objet est proche, plus le signal est élevé.',
      working: 'Détection en cours',
    },
    pir: {
      name: 'Détecteur de mouvement',
      description: 'Détecte les mouvements à proximité et envoie un signal sur S.',
      working: 'Surveillance',
    },
    soundSensor: {
      name: 'Capteur sonore',
      description: 'Détecte les sons. Plus le bruit est fort, plus le signal augmente.',
      working: 'Écoute',
    },
    gasSensor: {
      name: 'Détecteur de fumée',
      description: 'Détecte la fumée et les gaz présents dans l’air. Une concentration plus élevée produit un signal plus fort.',
      working: 'Détection',
    },
    soilSensor: {
      name: 'Capteur d’humidité du sol',
      description: 'Indique si la terre d’une plante est sèche ou humide. Plus elle est humide, plus le signal augmente.',
      working: 'Détection en cours',
    },
    touchSensor: {
      name: 'Capteur tactile',
      description: 'Envoie un signal lorsque vous le touchez.',
      working: 'Prêt',
    },
    flameSensor: {
      name: 'Détecteur de flamme',
      description: 'Détecte les flammes. Une flamme plus grande ou plus proche augmente le signal sur S.',
      working: 'Surveillance',
    },
    rainSensor: {
      name: 'Capteur de pluie',
      description: 'Détecte les gouttes de pluie sur sa plaque striée. Plus la pluie est abondante, plus le signal augmente.',
      working: 'Détection en cours',
    },
    waterSensor: {
      name: 'Capteur d’eau',
      description: 'Plongez sa sonde dans l’eau. Plus le niveau d’eau monte, plus le signal augmente.',
      working: 'Détection en cours',
    },
    humiditySensor: {
      name: 'Capteur d’humidité',
      description: 'Mesure l’humidité de l’air. Un air plus humide produit un signal plus élevé.',
      // short, so the long name still fits on the card next to it
      working: 'Activé',
    },
    hallSensor: {
      name: 'Capteur magnétique',
      description: 'Détecte un aimant sans contact. La sortie S s’active lorsqu’un aimant s’approche.',
      working: 'Détection en cours',
    },
    irSensor: {
      name: 'Détecteur d’obstacles',
      description: 'Émet une lumière invisible. Lorsqu’un objet se trouve devant lui, la lumière est réfléchie et la sortie S s’active.',
      working: 'Activé',
    },
    lineSensor: {
      name: 'Capteur de ligne',
      description: 'Observe le sol. La sortie S s’active au-dessus d’une ligne noire afin qu’un robot puisse la suivre.',
      working: 'Détection',
    },
    forceSensor: {
      name: 'Capteur de pression',
      description: 'Une surface plate qui détecte la pression. Plus vous appuyez fort, plus le signal augmente.',
      working: 'Détection tactile',
    },
    pulseSensor: {
      name: 'Capteur de rythme cardiaque',
      description: 'Posez votre doigt dessus pour mesurer votre pouls. Le signal S augmente à chaque battement.',
      working: 'Activé',
    },
    knockSensor: {
      name: 'Capteur de choc',
      description: 'Détecte les chocs et les secousses. La sortie S s’active lorsque vous le tapotez.',
      working: 'Détection tactile',
    },
    slideSwitch: {
      name: 'Va-et-vient',
      description: 'Relie COM à A ou à B. Utilisez deux va-et-vient pour commander une lumière d’escalier depuis les deux extrémités.',
      working: 'Activé',
    },
    microSwitch: {
      name: 'Micro-interrupteur',
      description: 'Un minuscule interrupteur à levier. Appuyez dessus pour faire passer COM de NC à NO. Les robots l’utilisent pour détecter un obstacle.',
      working: 'Enfoncé',
    },
    joystick: {
      name: 'Manette',
      description: 'Un manche orientable comme sur une manette de jeu. Poussez-le vers la droite ou vers le haut pour augmenter la tension sur X ou Y.',
      working: 'Activé',
    },
    lemon: {
      name: 'Pile au citron',
      description: 'Des citrons associés à une pièce de cuivre et à un clou de zinc produisent un peu d’électricité. Trois citrons en série peuvent allumer une DEL rouge !',
      working: 'Activé',
    },
    coinCell: {
      name: 'Pile bouton',
      description: 'Une pile plate de 3 V, comme celle d’une montre. Elle peut allumer une DEL, mais sa puissance est insuffisante pour un moteur.',
      working: 'Alimente le circuit',
    },
    dynamo: {
      name: 'Dynamo manuelle',
      description: 'Tournez la manivelle pour produire de l’électricité. Plus vous tournez vite, plus la tension augmente.',
      working: 'Activé',
    },
    powerBank: {
      name: 'Batterie externe',
      description: 'La batterie que vous rechargez pour votre téléphone. Elle fournit une tension stable de 5 V, comme un port USB.',
      working: 'Activé',
    },
    segment: {
      name: 'Afficheur 7 segments',
      description: 'Affiche des chiffres à l’aide de petites barres lumineuses. Il peut compter, indiquer l’heure ou afficher la tension sur S.',
      working: 'Affichage',
    },
    lcd: {
      name: 'Écran LCD',
      description: 'Affiche deux ou quatre lignes de texte. Saisissez le message à afficher.',
      working: 'Affichage',
    },
    oled: {
      name: 'Écran OLED',
      description: 'Un petit écran très net qui affiche du texte, l’heure, une image ou la tension sur S.',
      working: 'Affichage',
    },
    tft: {
      name: 'Écran couleur',
      description: 'Un petit écran couleur qui affiche vos photos, vidéos et animations.',
      working: 'Lecture en cours',
    },
    matrix: {
      name: 'Panneau à DEL',
      description: 'Un afficheur composé de nombreuses petites lumières, comme les enseignes de magasin. Les mots peuvent y défiler.',
      working: 'Affichage',
    },
    ledwall: {
      name: 'Écran géant urbain',
      description: 'Un grand écran composé de panneaux à DEL, comme ceux des façades d’immeubles. Assemblez les panneaux pour obtenir la taille souhaitée et afficher des photos ou des vidéos.',
      working: 'Lecture en cours',
    },
    powerSupply: {
      name: 'Alimentation',
      description: 'Un bloc d’alimentation à brancher sur le secteur. Réglez la tension de 0 à 12 V ; la limitation de courant protège vos composants.',
      // short, so the card title still fits next to it
      working: 'Activé',
    },
    potentiometer: {
      name: 'Potentiomètre',
      description: 'Un bouton rotatif à trois broches. Reliez A au + et B au − ; la broche W fournit alors une tension réglable entre les deux.',
      // short, so the long name still fits on the card next to it
      working: 'Activé',
    },
    relay: {
      name: 'Relais',
      description: 'Un interrupteur commandé par un électroaimant. Un faible courant dans la bobine ferme le contact de puissance entre COM et NO. Clic !',
      working: 'Contact fermé',
    },
    rgbLed: {
      name: 'DEL RVB',
      description: 'Trois petites lumières réunies : rouge, vert et bleu. Mélangez-les pour obtenir presque toutes les couleurs !',
      working: 'Allumée',
    },
    speaker: {
      name: 'Haut-parleur',
      description: 'Émet une note de musique. Plus la puissance augmente, plus le son est fort. Choisissez la note dans sa fiche.',
      working: 'Lecture en cours',
    },
    vibration: {
      name: 'Moteur vibrant',
      description: 'Un minuscule moteur plat qui vibre, comme celui qui fait vibrer un téléphone.',
      working: 'Vibration',
    },
    electromagnet: {
      name: 'Électroaimant',
      description: 'Une bobine de fil enroulée autour d’un noyau de fer. Lorsqu’un courant la traverse, elle devient un aimant !',
      working: 'Aimant activé',
    },
    regulator: {
      name: 'Régulateur de tension',
      description: 'Un circuit intégré qui convertit une tension de 7 à 12 V en une tension stable de 5 V. Ses broches sont IN, GND et OUT.',
      working: 'Fournit 5 V',
    },
    notGate: {
      name: 'Porte NON',
      description: 'Inverse son entrée : lorsque A est désactivée, Y est activée. Lorsque A est activée, Y est désactivée.',
      working: 'Y est activée',
    },
    andGate: {
      name: 'Porte ET',
      description: 'Y s’active uniquement lorsque A et B sont toutes les deux activées.',
      working: 'Y est activée',
    },
    orGate: {
      name: 'Porte OU',
      description: 'Y s’active lorsque A ou B est activée, ou lorsque les deux le sont.',
      working: 'Y est activée',
    },
    xorGate: {
      name: 'Porte OU exclusif',
      description: 'Y s’active lorsqu’une seule des entrées A ou B est activée, mais pas les deux.',
      working: 'Y est activée',
    },
    timer555: {
      name: 'Clignoteur 555',
      description: 'Un circuit intégré célèbre qui fait clignoter sa sortie OUT automatiquement. Choisissez la fréquence.',
      working: 'Clignotement',
    },
    oscilloscope: {
      name: 'Oscilloscope',
      description: 'Représente l’évolution de la tension dans le temps. Observez les clignotements, les variations et la charge !',
      working: 'Surveillance',
    },
    zener: {
      name: 'Diode Zener',
      description: 'Une diode qui maintient une tension stable de 5,1 V. Reliez son côté repéré à la borne + à travers une résistance, et son côté − à la borne −.',
      working: 'Maintient 5,1 V',
    },
    pnp: {
      name: 'Transistor PNP',
      description: 'Le complément du transistor NPN. Reliez E au +. Un faible courant sortant de B permet à un courant plus important de circuler de E vers C.',
      working: 'Activé',
    },
    mosfet: {
      name: 'MOSFET',
      description: 'Un interrupteur commandé par une tension. Quelques volts sur G permettent à un courant important de circuler de D vers S. La grille G consomme presque aucun courant.',
      working: 'Activé',
    },
    optocoupler: {
      name: 'Optocoupleur',
      description: 'Une DEL et un interrupteur optique réunis dans une puce. Allumez la DEL pour fermer le contact entre C et E. Aucun fil ne relie les deux côtés !',
      working: 'Activer',
    },
    laser: {
      name: 'Laser',
      description: 'Émet un fin faisceau rouge qui forme un point lumineux. Ne le dirigez jamais vers les yeux de qui que ce soit !',
      working: 'Faisceau activé',
    },
    irLed: {
      name: 'IR LED',
      description: 'Émet une lumière invisible à l’œil nu, comme une télécommande de télévision. Regardez-la à travers l’appareil photo d’un téléphone !',
      working: 'Allumée',
    },
    solenoid: {
      name: 'Solénoïde',
      description: 'Une bobine contenant une tige métallique. Lorsqu’elle est alimentée, la tige est poussée vers l’extérieur. Clac !',
      working: 'Poussée',
    },
    pump: {
      name: 'Pompe à eau',
      description: 'Fait circuler l’eau dans un tuyau. Une tension plus élevée augmente la vitesse de pompage.',
      working: 'Pompage',
    },
    bell: {
      name: 'Cloche électrique',
      description: 'Un aimant attire un petit marteau qui frappe la cloche à répétition. Dring dring !',
      working: 'Sonnerie',
    },
    barGraph: {
      name: 'Bargraphe à DEL',
      description: 'Dix voyants alignés. Plus la tension sur IN est élevée, plus les segments s’allument.',
      working: 'Affichage',
    },
    trafficLight: {
      name: 'Feu de circulation',
      description: 'Des voyants rouge, jaune et vert avec leurs résistances intégrées. Reliez R, Y ou G au + et le − au −.',
      working: 'Allumée',
    },
    fan: {
      name: 'Ventilateur',
      description: 'Souffle de l’air pour refroidir les composants. Il ne tourne que si le + est relié au + et le − au −.',
      working: 'Souffle',
    },
    nandGate: {
      name: 'Porte NON-ET',
      description: 'Y est activée, sauf lorsque A et B sont toutes les deux activées.',
      working: 'Y est activée',
    },
    norGate: {
      name: 'Porte NON-OU',
      description: 'Y est activée uniquement lorsque A et B sont toutes les deux désactivées.',
      working: 'Y est activée',
    },
    latch: {
      name: 'Bascule mémoire',
      description: 'Mémorise un état. Une impulsion sur S active Q, qui reste activée jusqu’à une impulsion sur R.',
      working: 'Q est activée',
    },
    counter: {
      name: 'Compteur 4017',
      description: 'Compte les impulsions sur CLK. Chaque impulsion déplace le voyant vers la broche suivante : 0, 1, 2, 3, 4, puis recommence à 0.',
      working: 'Comptage',
    },
    comparator: {
      name: 'Comparateur',
      description: 'Compare deux tensions. OUT s’active lorsque IN+ est supérieure à IN−.',
      working: 'OUT est activée',
    },
    hBridge: {
      name: 'Pilote de moteur',
      description: 'Permet à une carte de commander un moteur dans les deux sens. IN1 activée : marche avant. IN2 activée : marche arrière. Le moteur se branche sur M1 et M2.',
      working: 'Commande',
    },
    multimeter: {
      name: 'Multimètre',
      description: 'L’outil indispensable de tout maker. Tournez le sélecteur pour mesurer les volts (V), les ampères (A), les ohms (Ω) ou tester la continuité avec un signal sonore.',
      working: 'Mesure en cours',
    },
    logicProbe: {
      name: 'Sonde logique',
      description: 'Posez sa pointe sur un fil pour savoir si le signal est à l’état HAUT, BAS ou s’il pulse. Il est alimenté par votre circuit.',
      working: 'Test',
    },
    ecu: {
      name: 'Car ECU',
      description: 'Le calculateur électronique d’une voiture. Il lit un capteur sur AIN et commande ventilateurs, éclairages et pompes via OUT1 à OUT6.',
      working: 'En cours',
    },
    plc: {
      name: 'API industriel',
      description: 'L’automate qui pilote les machines d’une usine. Il lit AI0, commande les relais Q0 à Q4 et règle AQ0 entre l’arrêt et la pleine puissance.',
      working: 'En cours',
    },
    rtu: {
      name: 'RTU de puits pétrolier',
      description: 'L’unité distante installée sur un puits de pétrole, loin des villes. Elle surveille le capteur AI1 et commande de manière autonome les pompes et les alarmes.',
      working: 'En cours',
    },
    atmega328: {
      name: 'ATmega328P',
      description: 'La puce qui équipe l’Arduino Uno, utilisée seule. Vous la programmez directement au niveau de ses registres en langage C pour AVR.',
      working: 'Exécute le programme',
    },
    atmega32: {
      name: 'ATmega32',
      description: 'Une puce AVR à 40 broches avec quatre ports, de A à D, utilisée dans de nombreux cours. L’ATmega16 possède le même brochage.',
      working: 'Exécute le programme',
    },
    attiny85: {
      name: 'ATtiny85',
      description: 'Une minuscule puce AVR à 8 broches, avec quatre sorties et une entrée : assez petite pour un jouet et assez intelligente pour une bouilloire.',
      working: 'Exécute le programme',
    },
    stm32: {
      name: 'STM32 Blue Pill',
      description: 'Une puce ARM 32 bits rapide montée sur une petite carte bleue. Ses broches fonctionnent en 3,3 V.',
      working: 'Exécute le programme',
    },
    gsm: {
      name: 'Module SMS',
      description: 'Un téléphone mobile intégré dans une puce, avec sa propre carte SIM. Lorsque IN passe à l’état HAUT, il envoie un SMS.',
      working: 'Connecté au réseau',
    },
    wifi: {
      name: 'Module Wi-Fi',
      description: 'Se connecte au Wi-Fi et transmet chaque seconde vers le cloud la tension mesurée sur IN, consultable depuis un téléphone où que vous soyez.',
      working: 'En ligne',
    },
    bluetooth: {
      name: 'Module Bluetooth',
      description: 'Communique sans fil avec un téléphone à proximité. Il lui transmet les mesures reçues sur IN.',
      working: 'Appairé',
    },
    lora: {
      name: 'Radio LoRa',
      description: 'Transmet de petits messages à plusieurs kilomètres avec très peu d’énergie. Cette technologie est utilisée dans les exploitations agricoles et les champs pétroliers.',
      working: 'Connecté',
    },
    gps: {
      name: 'Module GPS',
      description: 'Reçoit les signaux des satellites pour déterminer sa position sur Terre. Une fois synchronisée, la sortie PPS émet une impulsion chaque seconde.',
      working: 'Fix',
    },
    canBus: {
      name: 'Module de bus CAN',
      description: 'Transmet la tension de IN sur le bus CAN, le réseau qui relie les calculateurs d’un véhicule.',
      working: 'Sur le bus',
    },
    rs485: {
      name: 'Module RS-485',
      description: 'Transmet le signal IN par un long câble jusqu’à la salle de contrôle, en utilisant Modbus, le protocole de communication des machines industrielles.',
      working: 'Sur la ligne',
    },
    pressureSensor: {
      name: 'Capteur de pression',
      description: 'Mesure la pression dans une conduite ou un puits, de 0 à 200 bar. Le signal S augmente avec la pression.',
      working: 'Mesure en cours',
    },
    beacon: {
      name: 'Gyrophare d’alerte',
      description: 'Un voyant d’alerte rotatif, comme ceux des dépanneuses ou des machines industrielles. Sa résistance est intégrée : une broche de carte peut donc le commander.',
      working: 'Clignotement',
    },
    heater: {
      name: 'Élément chauffant',
      description: 'La résistance chauffante d’un grille-pain, d’un fer ou d’un four. Le courant la chauffe jusqu’à ce qu’elle devienne rouge.',
      working: 'Chauffage',
    },
  },
  sense: {
    thermistor: 'Chaleur',
    tilt: 'Incliner',
    reed: 'Approcher l’aimant',
    tempSensor: 'Chaleur',
    ultrasonic: 'Distance',
    pir: 'Onde',
    soundSensor: 'Bruit',
    gasSensor: 'Fumée',
    soilSensor: 'Eau',
    touchSensor: 'Toucher',
    flameSensor: 'Feu',
    rainSensor: 'Pluie',
    waterSensor: 'Eau',
    humiditySensor: 'Air humide',
    hallSensor: 'Approcher l’aimant',
    irSensor: 'Mur devant',
    lineSensor: 'Ligne noire',
    forceSensor: 'Appuyer',
    pulseSensor: 'Rythme cardiaque',
    knockSensor: 'Choc',
    pressureSensor: 'Pression',
  },
  categories: {
    power: 'Puissance',
    board: 'Cartes électroniques',
    control: 'Interrupteurs et boutons',
    component: 'Composants électroniques',
    logic: 'Puces et logique',
    output: 'Lumière, son et mouvement',
    sensor: 'Capteurs',
    meter: 'Appareils de mesure',
    display: 'Afficheurs',
    comms: 'Messages et réseaux',
  },
  colors: {
    warm: 'Chaud',
    yellow: 'Jaune',
    red: 'Rouge',
    green: 'Vert',
    blue: 'Bleu',
    white: 'Blanc',
    orange: 'Orange',
    pink: 'Rose',
    black: 'Noir',
    auto: 'Automatique',
  },
  status: {
    idle: 'Désactivé',
    weak: 'Faible',
    on: 'Activé',
    over: 'Trop élevé !',
    reverse: 'À l’envers',
    burnt: 'Grillé',
    short: 'Court-circuit',
  },
  tips: {
    lampWeak: 'La lumière est faible. Essayez une pile plus puissante ou branchez les lampes en parallèle.',
    lampOver: 'La lumière est très vive et le composant très chaud. Il risque de griller !',
    burnt: 'Le composant a grillé parce que la puissance était trop élevée. Utilisez une pile moins puissante, puis remplacez-le.',
    ledReverse: 'La DEL est branchée à l’envers. Reliez sa borne + à la borne + de la pile.',
    ledOver: 'La DEL reçoit trop de puissance. Ajoutez une résistance en série.',
    ledOff: 'La DEL a besoin d’un peu plus de tension pour s’allumer. Essayez une pile plus puissante.',
    motorWeak: 'La tension est insuffisante pour faire tourner le moteur. Essayez une pile plus puissante.',
    motorOver: 'Le moteur tourne très vite et commence à chauffer !',
    motorReverse: 'Il tourne dans l’autre sens parce que les bornes + et − sont inversées.',
    short: 'Court-circuit ! Les deux bornes de la pile sont reliées par un fil nu. La pile est en train de chauffer.',
    resistorHot: 'La résistance chauffe ! Choisissez une valeur en ohms plus élevée.',
    batteryIdle: 'Le courant ne circule que dans une boucle fermée : de la borne + jusqu’à la borne −.',
    fuseBlown: 'Le fusible a fondu pour protéger les autres composants. Trouvez la cause de la surintensité, puis remplacez le fusible.',
    fuseNear: 'Le courant approche de la limite de ce fusible !',
    capacitorReverse: 'Le condensateur est branché à l’envers. Reliez sa borne + au côté positif.',
    diodeReverse: 'La diode bloque le courant. Retournez-la pour le laisser passer.',
    transistorBase: 'Aucun courant n’arrive sur B : le transistor reste donc bloqué. Faites passer un faible courant vers B à travers une résistance.',
    arduinoPin: 'Le courant est trop élevé pour une broche Arduino ! Ajoutez une résistance.',
    solarDark: 'L’ensoleillement est insuffisant. Déplacez le soleil vers le haut.',
    meterReverse: 'L’appareil de mesure est branché à l’envers. Inversez ses deux fils.',
    servoPower: 'Le servomoteur nécessite environ 5 V. Reliez son + à 5V et son − à GND.',
    sensorPower: 'Ce capteur doit être alimenté. Reliez son + à 5V et son − à GND.',
    followHint: 'Réglez une broche sur « Suivre le capteur », puis reliez la sortie S du capteur à une entrée de la carte (par exemple A0).',
    displayPower: 'Cet écran doit être alimenté. Reliez son + au + et son − au −.',
    displayWeak: 'L’alimentation de cet écran est insuffisante. Essayez une pile plus puissante.',
    displayReverse: 'L’écran est branché à l’envers. Inversez ses fils + et −.',
    displaySignal: 'Reliez S au fil dont vous souhaitez mesurer le signal.',
  },
  sidebar: {
    title: 'Composants',
    hint: 'Faites glisser un composant sur la carte',
    search: 'Trouver un composant',
    noResults: 'Aucun composant correspondant',
    tapToAdd: 'Touchez un composant pour l’ajouter',
  },
  toolbar: {
    examples: 'Exemples',
    undo: 'Annuler',
    redo: 'Rétablir',
    running: 'En cours',
    paused: 'En pause',
    clear: 'Effacer la carte',
    soundOn: 'Activer le son',
    soundOff: 'Désactiver le son',
    language: 'Langue',
    theme: 'Mode sombre',
    help: 'Aide',
    more: 'Plus',
    toolbox: 'Boîte à outils',
    pipelines: 'Laboratoire des pipelines',
    pipelinesHint: 'Suivre l’exécution d’un workflow GitHub Actions',
    labs: 'Laboratoires',
    telecom: 'Laboratoire télécoms',
    telecomHint: 'Comment les téléphones et les antennes-relais transmettent la voix de la 2G à la 5G',
    power: 'Laboratoire d’énergie',
    powerHint: 'De la centrale à la prise : réseau électrique, courant alternatif et sécurité',
    hydraulics: 'Laboratoire hydraulique',
    hydraulicsHint: 'L’eau au quotidien, les lois des fluides, les vérins, les freins et les châteaux d’eau',
  },
  confirm: {
    clearTitle: 'Effacer la carte ?',
    clearBody: 'Tous les composants et les fils seront retirés. Vous pourrez les récupérer avec Annuler.',
    loadTitle: 'Ouvrir cet exemple ?',
    loadBody: 'Cet exemple remplacera le contenu actuel de votre carte. Vous pourrez retrouver votre montage avec Annuler.',
    cancel: 'Conserver ma carte',
    clear: 'Effacer',
    load: 'Ouvrir',
  },
  presets: {
    flashlight: { name: 'Lampe torche', description: 'Une pile, un interrupteur et une lampe' },
    fan: { name: 'Ventilateur', description: 'Un moteur et un interrupteur. Observez sa rotation !' },
    doorbell: { name: 'Sonnette', description: 'Maintenez le bouton pour émettre un bip' },
    led: { name: 'Éclairage à DEL', description: 'Une DEL protégée par une résistance' },
    series: { name: 'Deux lampes en série', description: 'Les deux lampes deviennent moins lumineuses' },
    parallel: { name: 'Deux lampes en parallèle', description: 'Les deux lampes restent lumineuses' },
    dimmer: { name: 'Veilleuse', description: 'Tournez le variateur pour régler la luminosité' },
    short: { name: 'Court-circuit (oups !)', description: 'Observez les effets d’un fil nu' },
    arduino: { name: 'Clignotement Arduino', description: 'La broche 13 fait clignoter une DEL rouge et la broche 9 fait varier l’intensité d’une DEL bleue' },
    transistor: { name: 'Commande par transistor', description: 'Un faible courant de commande allume une lampe puissante' },
    capacitor: { name: 'Éclairage avec condensateur', description: 'Coupez l’interrupteur et observez la DEL s’éteindre progressivement' },
    solar: { name: 'Ventilateur solaire', description: 'La lumière du soleil fait tourner le moteur' },
    meters: { name: 'Mesurer', description: 'Mesurez le courant et la tension d’une lampe' },
    servo: { name: 'Balayage du servomoteur', description: 'La broche 9 fait osciller le bras du servomoteur' },
    motion: { name: 'Éclairage à détection de mouvement', description: 'Faites un geste devant le capteur pour allumer la DEL' },
    cityTv: { name: 'Écran géant urbain', description: 'Un écran géant à DEL et une enseigne défilante' },
    goldSign: { name: 'Enseigne de magasin', description: 'Une enseigne dorée avec des mots scintillants' },
    counter: { name: 'Horloge numérique', description: 'Une horloge à quatre chiffres avec des points clignotants' },
    rainbow: { name: 'Lumières arc-en-ciel', description: 'Quatre DEL colorées s’allument ensemble' },
    toyCar: { name: 'Toy car', description: 'Un interrupteur fait tourner les deux roues' },
    batteryTester: { name: 'Testeur de piles', description: 'Vérifier l’état d’une pile' },
    streetLamp: { name: 'Lampadaire', description: 'Il s’allume automatiquement à la tombée de la nuit' },
    fuseGuard: { name: 'Protection par fusible', description: 'Actionnez l’interrupteur : le fusible vous protège' },
    solarGarden: { name: 'Lampe solaire de jardin', description: 'Le soleil la recharge et elle s’allume après le coucher du soleil' },
    noiseLight: { name: 'Lampe réactive au bruit', description: 'Plus le son est fort, plus la lampe brille' },
    trafficLight: { name: 'Feu de circulation', description: 'Rouge, vert, jaune, encore et encore' },
    policeLights: { name: 'Feux de police', description: 'Les feux rouges et bleus clignotent avec une sirène' },
    partyLights: { name: 'Lumières de fête', description: 'Les lumières colorées défilent et une enseigne scintille' },
    holidayLights: { name: 'Lumières de fête', description: 'Des lumières scintillantes pilotées par un programme Python' },
    railroad: { name: 'Passage à niveau', description: 'Les feux rouges clignotent et la barrière s’abaisse' },
    nightLight: { name: 'Veilleuse automatique', description: 'Elle s’allume automatiquement dans l’obscurité' },
    smokeAlarm: { name: 'Détecteur de fumée', description: 'Il émet un bip et clignote lorsqu’il détecte de la fumée' },
    parkingSensor: { name: 'Capteur de stationnement', description: 'Les bips accélèrent à mesure que vous vous rapprochez' },
    plantAlarm: { name: 'Plante assoiffée', description: 'Vous indique quand la plante a besoin d’eau' },
    smartFan: { name: 'Ventilateur intelligent', description: 'Il tourne plus vite lorsque la température augmente' },
    autoDoor: { name: 'Porte automatique', description: 'Elle s’ouvre lorsqu’une personne passe' },
    radar: { name: 'Radar', description: 'Il balaie son environnement et émet un bip près des obstacles' },
    doorAlarm: { name: 'Alarme de porte', description: 'Elle émet un bip lorsque la porte s’ouvre' },
    smartHome: { name: 'Maison connectée', description: 'Un éclairage extérieur, un ventilateur et un écran d’accueil' },
    thermometer: { name: 'Thermomètre numérique', description: 'Une température plus élevée affiche une valeur plus grande' },
    scoreboard: { name: 'Tableau de score', description: 'Une grande enseigne et une horloge de match' },
    doorbellScreen: { name: 'Sonnette connectée', description: 'L’écran affiche un message d’accueil et le bouton déclenche la sonnerie' },
    busStop: { name: 'Panneau d’arrêt de bus', description: 'Horaires des bus et horloge alimentés par le soleil' },
    pocketTv: { name: 'Télévision de poche', description: 'Un petit écran couleur affiche des feux d’artifice' },
    hairDryer: { name: 'Sèche-cheveux', description: 'Un ventilateur et une résistance chauffante, chacun avec son interrupteur' },
    bikeBell: { name: 'Éclairage et sonnette de vélo', description: 'Allumez le phare et appuyez sur la sonnette' },
    carLights: { name: 'Feux de voiture', description: 'Un interrupteur commande les feux blancs à l’avant et les feux rouges à l’arrière' },
    morseKey: { name: 'Manipulateur Morse', description: 'Appuyez sur la touche pour émettre des bips et transmettre des messages secrets par flashes' },
    knobDimmer: { name: 'Variateur rotatif', description: 'Tournez le bouton pour augmenter ou réduire la luminosité de la DEL' },
    diodeCheck: { name: 'Sens unique', description: 'Une diode ne laisse passer le courant que dans un seul sens' },
    relayLamp: { name: 'Commande par relais', description: 'Un petit interrupteur commande une lampe alimentée par une autre pile' },
    safeShort: { name: 'Alimentation protégée', description: 'Provoquez un court-circuit : l’alimentation maintient la sécurité' },
    phoneCharger: { name: 'Chargeur de téléphone', description: 'Convertit 9 volts en 5 volts, la tension nécessaire à un téléphone' },
    delayLight: { name: 'Éclairage temporisé de couloir', description: 'Après extinction de l’interrupteur, la lumière reste allumée un peu plus longtemps' },
    scopeKnob: { name: 'Tracer avec un potentiomètre', description: 'Tournez le bouton et observez la ligne monter et descendre' },
    lightMeter: { name: 'Luxmètre', description: 'Une lumière plus intense donne une valeur plus élevée' },
    solarMeter: { name: 'Mesure de puissance solaire', description: 'Mesurez la puissance fournie par le soleil' },
    ohmsLaw: { name: 'Ohm\'s law', description: 'Deux fois plus de tension donnent deux fois plus de courant' },
    magnetLab: { name: 'Laboratoire des aimants', description: 'Un courant plus élevé produit un aimant plus puissant' },
    scopeSquare: { name: 'Signal carré', description: 'Observez une puce 555 commuter entre marche et arrêt' },
    scopeCap: { name: 'Charge d’un condensateur', description: 'Observez sa charge rapide, puis de plus en plus lente' },
    scopeBreath: { name: 'Onde respiratoire', description: 'Une lumière qui varie progressivement, représentée par une onde lisse' },
    flasher555: { name: 'Circuit clignoteur', description: 'Une puce 555 fait clignoter deux lumières à tour de rôle' },
    darkLamp: { name: 'Détecteur d’obscurité', description: 'Une porte NON allume la lumière lorsqu’il fait sombre' },
    stairLight: { name: 'Éclairage d’escalier', description: 'Allumez en bas et éteignez en haut' },
    safeLock: { name: 'Coffre à deux boutons', description: 'Il ne s’ouvre que lorsque les deux boutons sont actionnés' },
    twoDoors: { name: 'Sonnette avant et arrière', description: 'Chaque porte déclenche la même sonnette' },
    halfAdder: { name: 'Additionneur', description: 'Deux interrupteurs et deux puces effectuent 1 + 1' },
    seatbelt: { name: 'Avertisseur de ceinture', description: 'Il émet un bip jusqu’à ce que la ceinture soit bouclée' },
    fireflies: { name: 'Bocal de lucioles', description: 'Six petites lumières s’allument à des moments différents' },
    chaser: { name: 'Chenillard lumineux', description: 'Une lumière se déplace le long d’une rangée de DEL' },
    rainAlert: { name: 'Alarme de pluie', description: 'Elle émet un bip dès les premières gouttes' },
    laserAlarm: { name: 'Alarme laser', description: 'Traversez le faisceau et l’alarme émet un bip' },
    babyMonitor: { name: 'Babyphone', description: 'Il émet un bip lorsque le bébé pleure' },
    greenhouse: { name: 'Robot arroseur', description: 'Il arrose la plante lorsque le sol est sec' },
    piano: { name: 'Piano à trois touches', description: 'Notes graves, moyennes et aiguës' },
    metronome: { name: 'Métronome', description: 'Il émet des bips et clignote pour garder le rythme' },
    siren: { name: 'Sirène de camion de pompiers', description: 'Une sirène alternée produite par une puce 555' },
    musicBox: { name: 'Boîte à musique', description: 'Trois notes se répètent en boucle' },
    morningBird: { name: 'Oiseau du matin', description: 'Il chante au lever du soleil' },
    ambulance: { name: 'Ambulance', description: 'Les feux rouges et blancs clignotent et la sirène retentit sans arrêt' },
    dingDong: { name: 'Sonnette ding-dong', description: 'Ding lorsque vous appuyez, dong lorsque vous relâchez' },
    toothbrush: { name: 'Brosse à dents électrique', description: 'Un petit moteur qui vibre' },
    crane: { name: 'Grue électromagnétique', description: 'Soulevez des objets en acier à l’aide d’un aimant' },
    fanKnob: { name: 'Variateur de vitesse du ventilateur', description: 'Tournez le bouton pour accélérer le ventilateur' },
    robotArm: { name: 'Bras robotisé', description: 'Deux boutons commandent le bras et la pince' },
    phoneBuzz: { name: 'Téléphone qui sonne', description: 'Bzz, bzz ! Mamie appelle' },
    robotHead: { name: 'Tête de robot', description: 'Des yeux bleus, une tête mobile et une voix électronique' },
    conveyor: { name: 'Convoyeur', description: 'Appuyez une fois sur DÉMARRER. Le convoyeur continue jusqu’à ARRÊT' },
    gasPedal: { name: 'Accélérateur', description: 'Appuyez davantage pour faire tourner les roues plus vite' },
    robotCar: { name: 'Voiture robotisée', description: 'Elle ralentit près des murs et s’arrête avant de les heurter' },
    lighthouse: { name: 'Phare maritime', description: 'Un puissant flash toutes les deux secondes' },
    fridgeLight: { name: 'Éclairage de réfrigérateur', description: 'La lumière s’allume lorsque vous ouvrez la porte' },
    moodLamp: { name: 'Lampe d’ambiance', description: 'Mélangez les couleurs à l’aide de trois boutons' },
    bikeLights: { name: 'Éclairages de vélo', description: 'Blanc à l’avant, rouge clignotant à l’arrière' },
    alarmClock: { name: 'Réveil', description: 'Une horloge avec un interrupteur d’alarme sonore' },
    christmasTree: { name: 'Sapin de Noël', description: 'Des lumières scintillantes et une étoile qui change de couleur' },
    crossing: { name: 'Bouton de passage piéton', description: 'Maintenez le bouton pour permettre aux piétons de traverser' },
    gardenLamp: { name: 'Lampe de jardin', description: 'Un relais allume une grande lampe pendant la nuit' },
    stopwatch: { name: 'Chronomètre', description: 'Activez-le pour compter les secondes' },
    steadyHand: { name: 'Mains stables', description: 'Ne l’inclinez pas, sinon il vibre !' },
    quizBoard: { name: 'Tableau de quiz', description: 'Appuyez sur la bonne réponse pour entendre la sonnette' },
    shoutMeter: { name: 'Mesureur de cris', description: 'Qui peut produire la valeur la plus élevée ?' },
    disco: { name: 'Soirée disco', description: 'Des lumières colorées et un rythme entraînant' },
    reactionGame: { name: 'Attrapez la lumière', description: 'Appuyez lorsque la lumière est allumée pour gagner' },
    openSign: { name: 'Enseigne ouverte', description: 'Actionnez l’interrupteur pour ouvrir le magasin' },
    pharmacySign: { name: 'Enseigne de pharmacie', description: 'Une enseigne verte qui brille toute la nuit' },
    newsDesk: { name: 'Studio d’actualités', description: 'Les actualités à l’écran et un bandeau défilant' },
    cafeMenu: { name: 'Menu de café', description: 'Un menu à l’écran et une enseigne scintillante' },
    elevator: { name: 'Écran d’ascenseur', description: 'Le numéro d’étage augmente. Ding !' },
    weatherStation: { name: 'Station météo', description: 'Un graphique de température et les prévisions' },
    airportBoard: { name: 'Panneau d’aéroport', description: 'Vols, horaires et grande horloge' },
    cinemaSign: { name: 'Enseigne de cinéma', description: 'Des ampoules défilent autour d’une enseigne animée' },
    aiSmartHome: { name: 'Maison connectée interactive', description: 'Demandez à la carte de démarrer le ventilateur, de faire sonner la sonnette ou d’allumer la lampe' },
    aiTrafficLight: { name: 'Feu de circulation piloté par IA', description: 'Décrivez avec vos propres mots comment les feux doivent changer' },
    aiPartyLights: { name: 'Éclairage de fête piloté par IA', description: 'Demandez une nouvelle animation lumineuse et regardez-la démarrer' },
    aiPlantHelper: { name: 'Assistant IA pour plantes', description: 'La pompe arrose le sol sec. Demandez-lui de modifier les règles' },
    aiRobotPet: { name: 'Animal robotisé piloté par IA', description: 'Une queue qui remue et des yeux bleus. Apprenez-lui à émettre un bip lorsqu’on le touche' },
    ecuCooling: { name: 'Ventilateur de refroidissement moteur', description: 'Plus le moteur chauffe, plus le calculateur accélère le ventilateur du radiateur' },
    ecuHeadlights: { name: 'Phares automatiques', description: 'Le calculateur allume les phares à la tombée de la nuit' },
    ecuWipers: { name: 'Essuie-glaces à détection de pluie', description: 'La pluie sur le pare-brise déclenche les essuie-glaces ; en cas de forte pluie, ils accélèrent' },
    ecuParking: { name: 'Radar de stationnement', description: 'En marche arrière, plus le mur est proche, plus les barres s’affichent et plus les bips accélèrent' },
    ecuCanDash: { name: 'Tableau de bord sur bus CAN', description: 'L’accélérateur commande le moteur et le bus CAN transmet les informations au tableau de bord' },
    ecuAlarm: { name: 'Alarme automobile avec SMS', description: 'Un choc sur la vitre déclenche la sirène, les feux de détresse et un SMS au propriétaire' },
    ecuTracker: { name: 'Traceur GPS pour voiture', description: 'Le GPS localise la voiture et LoRa transmet sa position' },
    plcConveyor: { name: 'Convoyeur', description: 'Le convoyeur fonctionne jusqu’à ce qu’une boîte atteigne le capteur situé à son extrémité' },
    plcTank: { name: 'Remplissage de réservoir', description: 'L’automate commande la pompe jusqu’à ce que le réservoir soit plein' },
    plcAndon: { name: 'Colonne lumineuse de machine', description: 'Le vert indique la marche, le jaune un changement d’état et le rouge l’arrêt accompagné d’une sirène' },
    plcSafety: { name: 'Interverrouillage de porte de sécurité', description: 'L’ouverture de la porte de protection arrête immédiatement la presse' },
    plcModbus: { name: 'Four piloté par Modbus', description: 'La température du four est transmise à la salle de contrôle via RS-485' },
    plcHydraulic: { name: 'Groupe hydraulique', description: 'La pompe établit la pression et le Wi-Fi transmet sa valeur à l’installation' },
    plcBurner: { name: 'Sécurité de flamme du brûleur', description: 'La vanne de gaz reste ouverte uniquement tant que la flamme est détectée' },
    plcCounter: { name: 'Compteur de lots', description: 'Chaque boîte qui passe incrémente le compteur d’une unité' },
    plcBottling: { name: 'Remplissage de bouteilles', description: 'La pompe remplit uniquement lorsqu’une bouteille se trouve sous la buse' },
    plcMixer: { name: 'Mélangeur par lots', description: 'Remplir, mélanger et vidanger : une seconde pour chaque étape, en boucle' },
    plcSorter: { name: 'Trieur de métaux', description: 'Une pièce métallique sur le convoyeur déclenche le poussoir' },
    plcTwoHand: { name: 'Presse à commande bimanuelle', description: 'La presse descend uniquement lorsque les deux mains maintiennent les boutons' },
    plcCrane: { name: 'Grue électromagnétique', description: 'L’électroaimant maintient l’acier pendant que le gyrophare tourne' },
    plcBoiler: { name: 'Thermostat de chaudière', description: 'La résistance chauffe jusqu’à ce que l’eau atteigne la température souhaitée' },
    plcColdRoom: { name: 'Chambre froide', description: 'Le compresseur fonctionne jusqu’à ce que la pièce soit de nouveau froide' },
    plcSilo: { name: 'Silo à grains', description: 'La vis sans fin remplit le silo jusqu’à ce que les grains atteignent le haut' },
    plcScale: { name: 'Balance de remplissage de sacs', description: 'Le doseur remplit le sac jusqu’à atteindre le poids requis' },
    plcPaintBooth: { name: 'Extracteur de cabine de peinture', description: 'Plus les fumées augmentent, plus le ventilateur accélère ; un niveau excessif déclenche la sirène' },
    plcRobotArm: { name: 'Robot de prélèvement et de placement', description: 'Le bras se déplace et son aimant saisit les composants' },
    plcLightCurtain: { name: 'Barrière immatérielle laser', description: 'Une main qui traverse le faisceau arrête immédiatement la machine' },
    plcForklift: { name: 'Passage de chariot élévateur', description: 'Le passage d’un chariot élévateur active le gyrophare bleu et affiche un feu rouge pour les piétons' },
    rtuWellhead: { name: 'Pression en tête de puits', description: 'La pression du puits est transmise par LoRa ; une valeur excessive déclenche l’alarme' },
    rtuGasLeak: { name: 'Alarme de fuite de gaz', description: 'Gaz toxique détecté au puits : gyrophare, sirène et SMS au superviseur' },
    rtuPumpJack: { name: 'Unité de pompage à balancier', description: 'Elle remonte le pétrole vers le réservoir et s’arrête lorsque celui-ci est plein' },
    rtuFlare: { name: 'Surveillance de la torchère', description: 'Si la torchère s’éteint, la sirène retentit et un SMS est envoyé' },
    rtuTankFarm: { name: 'Niveau du réservoir de pétrole', description: 'Le niveau du réservoir s’affiche sur un bargraphe et dans le cloud' },
    rtuPipeline: { name: 'Pompe de surpression de pipeline', description: 'Maintient la pression dans le pipeline et la transmet via Modbus' },
    smsFireAlarm: { name: 'Alarme incendie par SMS', description: 'Une flamme détectée déclenche un bip et envoie un SMS à votre téléphone' },
    wifiWeather: { name: 'Station météo Wi-Fi', description: 'Elle transmet la température au cloud chaque seconde' },
    btHeartBand: { name: 'Bracelet cardiaque Bluetooth', description: 'Il suit les battements du cœur et les transmet au téléphone' },
    loraFarm: { name: 'Capteur agricole LoRa', description: 'Il transmet l’humidité du sol sur plusieurs kilomètres, loin de tout réseau Wi-Fi' },
    wifiDoorbell: { name: 'Sonnette Wi-Fi', description: 'Elle sonne à l’intérieur et avertit votre téléphone qu’une personne est à la porte' },
    gpsBike: { name: 'Compteur GPS pour vélo', description: 'Il localise le vélo par GPS et transmet sa position au téléphone via Bluetooth' },
    ecuHazard: { name: 'Feux de détresse', description: 'Les deux feux orange clignotent ensemble pendant que le relais claque' },
    ecuBrakeLights: { name: 'Feux stop', description: 'Appuyez sur la pédale pour allumer les trois feux stop' },
    ecuSeatbelt: { name: 'Rappel de ceinture de sécurité', description: 'Ceinture non bouclée ? Le voyant clignote et le signal sonore retentit' },
    ecuDomeLight: { name: 'Éclairage intérieur', description: 'Ouvrez la porte pour allumer l’éclairage intérieur' },
    ecuFuelGauge: { name: 'Jauge de carburant', description: 'Les barres indiquent le niveau du réservoir ; le voyant orange signale un niveau faible' },
    ecuBattery: { name: 'Voyant d’alerte de batterie', description: 'Le calculateur surveille la batterie 12 V et avertit lorsque sa charge devient trop faible' },
    ecuHorn: { name: 'Klaxon', description: 'Le bouton du volant commande le klaxon par l’intermédiaire d’un transistor' },
    ecuLaneAssist: { name: 'Aide au maintien dans la voie', description: 'Lorsque le véhicule franchit la ligne, le volant vibre et un bip retentit' },
    ecuClimate: { name: 'Climatisation automatique', description: 'La climatisation fonctionne lorsqu’il fait chaud et le chauffage lorsqu’il fait froid' },
    ecuCrash: { name: 'Appel d’urgence après accident', description: 'Un accident déverrouille les portes et envoie un SMS de demande de secours avec la position du véhicule' },
    ecuShiftLight: { name: 'Voyant de changement de vitesse', description: 'Les barres de régime montent et un voyant bleu indique quand changer de vitesse' },
    ecuEvCooling: { name: 'Refroidissement de batterie de véhicule électrique', description: 'Plus la batterie chauffe, plus la pompe de refroidissement accélère' },
    ecuDefog: { name: 'Désembuage de pare-brise', description: 'L’humidité déclenche le ventilateur pour désembuer la vitre' },
    ecuChildAlert: { name: 'Enfant oublié dans la voiture', description: 'Un mouvement détecté dans une voiture verrouillée déclenche le klaxon, les feux, un ventilateur et un SMS' },
    rtuSolarSite: { name: 'Tête de puits alimentée par énergie solaire', description: 'Le soleil alimente un capteur de pression et sa radio LoRa' },
    rtuSeparator: { name: 'Séparateur eau-hydrocarbures', description: 'La vanne de vidange évacue l’eau lorsque son niveau devient trop élevé' },
    rtuChoke: { name: 'Vanne d’étranglement', description: 'La vanne se ferme davantage lorsque la pression du puits augmente' },
    rtuEsp: { name: 'Pompe submersible', description: 'La pompe du puits s’arrête si son moteur chauffe excessivement' },
    rtuDeluge: { name: 'Système de déluge incendie', description: 'En cas d’incendie : gyrophare rouge, sirène et pompe d’eau incendie' },
    rtuPigging: { name: 'Détecteur de racleur de pipeline', description: 'À l’arrivée du racleur, le gyrophare s’active et un SMS est envoyé' },
    aiCarLights: { name: 'Éclairage automobile piloté par IA', description: 'Phares dans l’obscurité. Demandez les feux de détresse ou le klaxon' },
    aiFactoryLine: { name: 'Ligne industrielle pilotée par IA', description: 'Le convoyeur fonctionne. Configurez-le pour qu’il s’arrête à l’arrivée d’une boîte' },
    aiWellGuard: { name: 'Surveillance de puits pilotée par IA', description: 'Le voyant reste vert lorsque l’air est sain. Configurez les alertes et l’envoi de SMS' },
    aiWeatherCloud: { name: 'Station météo IA', description: 'Rouge quand il fait chaud, bleu quand il fait froid. Demandez-lui d’envoyer les données vers le cloud.' },
    aiNightGuard: { name: 'Surveillance nocturne IA', description: 'Le voyant bleu reste en veille. Demandez l’activation du projecteur.' },
    aiMoodLamp: { name: 'Lampe d’ambiance IA', description: 'Une DEL RVB : demandez la couleur de votre choix ou un arc-en-ciel.' },
    avrBlink: { name: 'Clignotement et variation AVR', description: 'PB5 clignote et PB1 varie : programmation AVR en C, registre par registre.' },
    tinyCandle: { name: 'Bougie ATtiny85', description: 'Trois voyants sur une puce à 8 broches vacillent comme une flamme.' },
    mega32Chaser: { name: 'Chenillard ATmega32', description: 'Six voyants défilent sur les ports B et D.' },
    stm32Dimmer: { name: 'Variateur STM32', description: 'Le potentiomètre règle la lumière et les barres en 3,3 V.' },
    appWasher: { name: 'Lave-linge', description: 'Remplissage, lavage et vidange en boucle, porte verrouillée.' },
    appFridge: { name: 'Réfrigérateur', description: 'Le thermostat démarre le compresseur lorsque la température intérieure devient trop élevée.' },
    appMicrowave: { name: 'Four à micro-ondes', description: 'À l’ouverture de la porte, le magnétron s’arrête immédiatement.' },
    appKettle: { name: 'Bouilloire électrique', description: 'Chauffe l’eau, puis s’éteint et émet un bip.' },
    appCooler: { name: 'Rafraîchisseur évaporatif', description: 'Des filtres humides et un ventilateur : plus il fait chaud, plus la ventilation accélère.' },
    appCeilingFan: { name: 'Variateur de ventilateur de plafond', description: 'Le bouton mural règle la vitesse du ventilateur par modulation PWM.' },
    appWaterTank: { name: 'Réservoir d’eau sur le toit', description: 'La pompe remplit le réservoir jusqu’à ce que le flotteur détecte le niveau maximal.' },
    appGarageDoor: { name: 'Porte de garage', description: 'L’interrupteur ouvre la porte tandis que le gyrophare clignote.' },
    appAirCon: { name: 'Climatiseur', description: 'Le compresseur et le ventilateur s’adaptent à la température ; le téléphone affiche les données.' },
    appKitchenHood: { name: 'Hotte de cuisine', description: 'Plus la fumée de cuisson augmente, plus le ventilateur accélère.' },
    appVacuum: { name: 'Aspirateur', description: 'Le bouton règle le moteur ; plus le ventilateur tourne vite, plus l’aspiration est forte.' },
    appRobotVacuum: { name: 'Aspirateur robot', description: 'Il aspire en avançant, puis ralentit et émet un bip à l’approche d’un mur.' },
    appJuicer: { name: 'Extracteur de jus', description: 'La lame ne tourne que lorsque le couvercle est correctement verrouillé.' },
    appMixer: { name: 'Batteur électrique', description: 'Vitesse lente avec une résistance, vitesse rapide lorsque TURBO en ajoute une deuxième.' },
    appToaster: { name: 'Grille-pain', description: 'Abaissez le levier : les résistances chauffantes deviennent rouges.' },
    appIron: { name: 'Fer à vapeur', description: 'Chauffe la semelle ; la vapeur n’est produite que lorsque le fer est suffisamment chaud.' },
    appOven: { name: 'Four électrique', description: 'Réduit le chauffage à mesure que la température augmente, avec ventilateur et éclairage intérieur.' },
    appHeater: { name: 'Radiateur d’appoint', description: 'Réchauffe la pièce, mais s’arrête et émet un bip s’il bascule.' },
    appSamovar: { name: 'Samovar électrique', description: 'Ne chauffe que lorsqu’il contient de l’eau, pour éviter toute chauffe à sec.' },
    appCoffee: { name: 'Cafetière', description: 'Chauffe l’eau, la fait passer dans le café, puis maintient la boisson au chaud.' },
    appDishwasher: { name: 'Lave-vaisselle', description: 'Remplit la cuve, pulvérise l’eau avec la pompe et sèche avec la résistance.' },
    appHumidifier: { name: 'Humidificateur', description: 'L’air sec déclenche la production de brume jusqu’à atteindre le taux d’humidité souhaité.' },
    appAirPurifier: { name: 'Purificateur d’air', description: 'Plus l’air est pollué, plus le ventilateur accélère ; le téléphone affiche sa qualité.' },
    appDeskFan: { name: 'Ventilateur de bureau', description: 'Le bouton règle la vitesse et un servomoteur fait osciller la tête.' },
    appSewing: { name: 'Machine à coudre', description: 'Plus vous appuyez sur la pédale, plus la machine coud vite.' },
  },
  gallery: {
    title: 'Exemples',
    description: (count) => `${count} projets prêts à l’emploi. Choisissez-en un pour l’ouvrir sur votre carte.`,
    all: 'All',
    shelves: 'Catégories d’exemples',
    categories: {
      first: { name: 'Premiers circuits', short: 'Bases', blurb: 'Une pile, quelques fils et vos premiers voyants et moteurs.' },
      electronics: { name: 'Électronique', short: 'Électronique', blurb: 'Les transistors, condensateurs, diodes et fusibles en action.' },
      boards: { name: 'Cartes et programmation', short: 'Code', blurb: 'De petits ordinateurs qui font clignoter, défiler et varier les lumières.' },
      smart: { name: 'Objets connectés', short: 'Intelligent', blurb: 'Les capteurs renseignent la carte, qui réagit en conséquence.' },
      screens: { name: 'Écrans et afficheurs', short: 'Écrans', blurb: 'Des nombres, des mots, des horloges et des animations lumineuses.' },
      science: { name: 'Laboratoire scientifique', short: 'Sciences', blurb: 'Les appareils de mesure et l’oscilloscope révèlent le comportement de l’électricité.' },
      logic: { name: 'Logique et circuits intégrés', short: 'Puces', blurb: 'De petites puces qui prennent des décisions, comptent et mesurent le temps.' },
      sound: { name: 'Son et musique', short: 'Son', blurb: 'Bips, notes, sirènes et mélodies.' },
      motion: { name: 'Mouvement et robotique', short: 'Robots', blurb: 'Des moteurs, aimants et servomoteurs qui mettent les objets en mouvement.' },
      home: { name: 'Maison et ville', short: 'Maison', blurb: 'Des dispositifs pour votre maison et votre quartier.' },
      games: { name: 'Jeux et divertissement', short: 'Jeux', blurb: 'Jouez avec vos amis et mettez vos compétences à l’épreuve.' },
      ai: { name: 'Parler à l’IA', short: 'IA', blurb: 'Indiquez à la carte IA ce qu’elle doit faire : elle configure elle-même ses broches.' },
      iot: { name: 'Connecté', short: 'En ligne', blurb: 'SMS, Wi-Fi, Bluetooth, LoRa et GPS : des projets qui communiquent.' },
      car: { name: 'Automobile', short: 'Automobile', blurb: 'Le calculateur moteur (ECU) et les réseaux électroniques d’un véhicule.' },
      factory: { name: 'Industrie', short: 'Industrie', blurb: 'L’automate programmable commande les convoyeurs, pompes, presses et brûleurs.' },
      oil: { name: 'Pétrole et gaz', short: 'Pétrole', blurb: 'L’unité terminale distante surveille un puits éloigné et transmet les données à la salle de contrôle.' },
      appliances: { name: 'Appareils domestiques', short: 'Appareils domestiques', blurb: 'Découvrez le fonctionnement interne d’un lave-linge, d’un réfrigérateur, d’un micro-ondes et d’autres appareils.' },
    },
    levels: { 1: 'Facile', 2: 'Moyen', 3: 'Difficile' },
    search: 'Rechercher un exemple',
    searchLabel: 'Rechercher dans les exemples',
    clearSearch: 'Effacer la recherche',
    levelFilter: 'Niveau de difficulté',
    anyLevel: 'Tous les niveaux',
    found: (count) => (count === 1 ? '1 example' : `${count} exemples`),
    noResults: 'Aucun exemple ne correspond',
    noResultsHint: 'Essayez un autre mot ou sélectionnez « Tous les niveaux ».',
    showAll: 'Tout afficher',
    screens: {
      party: 'C’est la fête !',
      holiday: 'Joyeuses fêtes !',
      score: 'BUT !\nDOMICILE 2 : 1 EXTÉRIEUR',
      doorbell: 'Bienvenue !\nAppuyez sur la sonnette',
      busStop: 'Arrêt rue du Parc\nBus 12      3 min\nBus 7       8 min\nBus 21     15 min',
      smartHome: 'Bienvenue !\nTout va bien',
      charging: 'Chargement\n80 %',
      calling: 'Mamie\nappelle',
      tree: 'Joyeux Noël !',
      quiz: 'Quel astre est une étoile ?\nA : la Lune\nB : le Soleil\nC : Mars',
      cinema: 'À L’AFFICHE : Robots dans l’espace',
      departures: 'DÉPARTS\nParis       10:45\nTokyo       11:20\nLe Caire    12:05',
      pharmacy: 'PHARMACIE\nOuverte jour et nuit',
      elevator: 'Montée en cours\nVeuillez patienter',
      weather: 'Ensoleillé et doux\nPluie vendredi',
      menu: 'MENU DU CAFÉ\nChocolat chaud 2,50\nCrêpes         4,00\nJus de pomme   1,80',
      open: 'OUVERT',
      news: 'Spectacle de cerfs-volants au parc vendredi • La nouvelle bibliothèque ouvre aujourd’hui • Soleil toute la semaine',
      disco: 'Dansez !',
      baby: 'Chambre de bébé\nÉcoute en cours…',
      smsCar: 'Alarme voiture ! Quelqu’un se trouve près de votre véhicule.',
      smsGas: 'ALERTE GAZ au puits 7 ! Évacuez la zone.',
      smsFlare: 'Puits 7 : la torchère est éteinte ! Vérifiez la situation.',
      smsFire: 'Incendie à domicile ! Appelez les secours.',
      smsCrash: 'Accident détecté ! Véhicule à 23,588 N, 58,383 E. Secours demandés.',
      smsChild: 'Un enfant se trouve encore dans votre voiture ! Revenez immédiatement.',
      smsPig: 'Pipeline : le racleur est arrivé à la station de réception.',
    },
  },
  inspector: {
    tab: 'Détails',
    missionsTab: 'Missions',
    empty: 'Aucun élément sélectionné',
    emptyHint: 'Touchez un composant ou un fil pour afficher plus d’informations.',
    voltage: 'Tension',
    current: 'Courant',
    power: 'Puissance',
    speed: 'Vitesse',
    brightness: 'Luminosité',
    batteryVoltage: 'Tension de la pile',
    color: 'Couleur',
    resistance: 'Résistance',
    switchState: 'Interrupteur',
    on: 'Activé',
    off: 'Désactivé',
    knob: 'Bouton',
    rotate: 'Tourner',
    duplicate: 'Copier',
    delete: 'Supprimer',
    repair: 'Réparer',
    wire: 'Fil',
    wireColor: 'Couleur du fil',
    wireCurrent: 'Courant dans ce fil',
    deleteWire: 'Supprimer le fil',
    readings: 'Mesure',
    settings: 'Modifier',
    whatItDoes: 'À quoi sert-il ?',
    plusEnd: 'Point rouge : borne +',
    minusEnd: 'Point noir : borne −',
    capacitance: 'Taille',
    rating: 'Se déclenche au-dessus de',
    light: 'Lumière',
    charge: 'Charge',
    program: 'Fonction de chaque broche',
    programHint: 'Touchez une broche pour modifier sa fonction.',
    code: 'Code exécuté',
    pinModes: {
      off: 'Désactivé',
      on: 'Activé',
      blink: 'Clignoter',
      blink2: 'Clignotement alterné',
      step1: 'Étape 1 sur 3',
      step2: 'Étape 2 sur 3',
      step3: 'Étape 3 sur 3',
      fade: 'Variation progressive',
      follow: 'Suivre le capteur',
      invert: 'Inverse du capteur',
      alarm: 'Alarme du capteur',
    },
    a0: 'Valeur lue par le capteur',
    angle: 'Angle',
    signal: 'Signal',
  },
  node: { on: 'Activé', off: 'Désactivé', press: 'Maintenir appuyé', replace: 'Réparer' },
  display: {
    modes: {
      number: 'Nombre',
      counter: 'Compteur',
      clock: 'Horloge',
      volts: 'Volts',
      text: 'Texte',
      scroll: 'Défilement',
      graph: 'Graphique',
      picture: 'Image',
      demo: 'Démonstration',
    },
    effects: {
      scrollLeft: 'Défiler vers la gauche',
      scrollRight: 'Défiler vers la droite',
      static: 'Rester immobile',
      blink: 'Clignoter',
      sparkle: 'Scintiller',
    },
    demos: {
      reel: 'Toutes les animations',
      cityAd: 'Grande enseigne',
      fireworks: 'Feux d’artifice',
      rainbow: 'Arc-en-ciel',
      news: 'Actualités',
      clock: 'Horloge',
      bars: 'Barres de couleur',
    },
    tints: {
      red: 'Rouge',
      green: 'Vert',
      blue: 'Bleu',
      yellow: 'Jaune',
      white: 'Blanc',
      rainbow: 'Arc-en-ciel',
      yellowBlue: 'Jaune et bleu',
    },
    show: 'Contenu affiché',
    digits: 'Chiffres',
    size: 'Taille',
    across: 'Largeur',
    down: 'Hauteur',
    backlight: 'Couleur du rétroéclairage',
    text: 'Texte',
    number: 'Nombre',
    line: (n) => `Line ${n}`,
    effect: 'Défilement du texte',
    picture: 'Votre photo ou vidéo',
    upload: 'Ajouter une photo ou vidéo',
    replace: 'Choisir un autre fichier',
    remove: 'Retirer',
    mediaHint: 'Le fichier reste sur cet appareil. Les vidéos sont lues sans son.',
    tooBig: 'Ce fichier est trop volumineux. Choisissez un fichier de moins de 200 Mo.',
    badFile: 'Impossible d’afficher ce fichier. Choisissez une photo ou une vidéo.',
    play: 'Lire',
    pause: 'Pause',
    next: 'Animation suivante',
    leds: (w, h) => `${w} × ${h} lights`,
    signal: 'Valeur de S',
    noPower: 'Pas d’alimentation',
    samples: {
      lcd: 'Bonjour !\nJ’ai construit ceci !\nDawraLab\nBonne journée',
      oled: 'Bonjour !',
      tft: 'Bonjour !',
      matrix: 'Bienvenue !\nOr 18 carats • Meilleur prix aujourd’hui',
      citySign: 'Bienvenue dans notre ville ! • Bonne journée',
      newsTitle: 'Actualités de la ville',
      news: 'Grand spectacle de cerfs-volants au parc vendredi • Soleil et douceur toute la semaine • La nouvelle bibliothèque ouvre aujourd’hui',
      ad: 'Bonne journée !',
    },
  },
  statusBar: {
    complete: 'Ça fonctionne ! Le courant circule',
    open: 'Le circuit n’est pas encore fermé',
    short: 'Court-circuit !',
    noBattery: 'Ajouter une pile',
    empty: 'La carte est vide',
    paused: 'En pause',
    count: (parts, wires) =>
      `${parts} ${parts === 1 ? 'composant' : 'composants'} · ${wires} ${wires === 1 ? 'fil' : 'fils'}`,
    batteryCurrent: 'Courant',
  },
  toasts: {
    lampBurnt: 'La lampe a grillé ! La puissance était trop élevée.',
    ledBurnt: 'La DEL a grillé ! Elle a besoin d’une résistance.',
    short: 'Court-circuit ! Retirez le fil nu.',
    mission: 'Mission accomplie !',
    copied: 'Copié',
    fuseBlown: 'Le fusible a fondu ! Il a interrompu un courant trop élevé.',
    partBurnt: 'Un composant a grillé ! La puissance était trop élevée.',
  },
  missions: {
    title: 'Missions',
    progress: (done, total) => `${done} of ${total} done`,
    reset: 'Recommencer',
    allDone: 'Vous avez terminé toutes les missions. Bravo, ingénieur !',
    items: {
      light: 'Allumer une lampe',
      flashlight: 'Fabriquer une lampe torche avec un interrupteur et l’allumer',
      motor: 'Faire tourner le moteur',
      reverse: 'Faire tourner le moteur dans les deux sens',
      led: 'Allumer une DEL sans la griller',
      doorbell: 'Faire biper le buzzer avec un bouton-poussoir',
      parallel: 'Allumer deux lampes avec une forte luminosité en même temps',
      dimmer: 'Régler la luminosité d’une lampe avec le variateur',
      meter: 'Mesurer la tension d’un composant avec le voltmètre',
      blink: 'Faire clignoter une DEL avec Arduino',
      transistor: 'Commander un composant avec un transistor',
      capacitor: 'Maintenir une lumière allumée uniquement avec un condensateur',
      servo: 'Commander un servomoteur avec Arduino',
      sensor: 'Utiliser un capteur et Arduino pour allumer une lumière',
      screen: 'Afficher une photo ou une vidéo sur un écran',
    },
  },
  empty: {
    title: 'Votre carte est prête !',
    body: 'Ajoutez des composants, puis reliez leurs bornes avec des fils pour faire circuler le courant.',
    cta: 'Montrez-moi une lampe torche',
  },
  help: {
    title: 'Comment utiliser le laboratoire',
    intro: 'Le courant ne circule que dans une boucle fermée : il part de la borne + de la pile, traverse les composants et revient à la borne −.',
    steps: [
      'Faites glisser un composant sur la carte ou touchez-le simplement.',
      'Faites glisser un point d’un composant vers un point d’un autre pour créer un fil.',
      'Touchez un interrupteur pour l’activer. Maintenez un bouton-poussoir enfoncé.',
      'Touchez un composant pour afficher ses valeurs.',
      'Terminez les missions et devenez ingénieur !',
    ],
    shortcuts: 'Raccourcis clavier',
    keys: [
      ['Supprimer', 'Supprimer'],
      ['R', 'Faire pivoter le composant'],
      ['Ctrl + D', 'Copier le composant'],
      ['Ctrl + Z', 'Annuler'],
      ['Ctrl + Shift + Z', 'Rétablir'],
      ['Space', 'Actionner l’interrupteur'],
    ],
  },
  drag: { drop: 'Déposez-le ici' },
  wirePalette: 'Couleur du fil',
  controls: { zoomIn: 'Zoom avant', zoomOut: 'Zoom arrière', fit: 'Tout afficher' },
  workshop: {
    tips: {
      supplyLimit: 'La limitation de courant est activée (voyant CC). L’alimentation maintient le courant à cette valeur pour éviter de griller les composants. Augmentez la limite ou ajoutez une résistance.',
      potHint: 'Reliez A au + et B au −. La broche W fournit alors une tension intermédiaire. Tournez le bouton pour la régler.',
      potHot: 'Le courant dans le potentiomètre est trop élevé ! Ne reliez pas directement W au + ou au −.',
      relayWeak: 'La bobine nécessite environ 4 V pour actionner le contact. Une broche de carte est trop faible : utilisez un transistor pour commander la bobine.',
      relayHint: 'Alimentez la bobine (+ et −). Le contact entre COM et NO se ferme alors.',
      rgbHint: 'Reliez R, G ou B au + à travers une résistance, puis la broche − au −.',
      speakerOver: 'Le son est très fort et le composant chauffe ! Utilisez une pile moins puissante ou ajoutez une résistance.',
      magnetHot: 'La bobine chauffe ! Utilisez une pile moins puissante ou ajoutez une résistance.',
      regulatorLow: 'L’entrée IN doit recevoir au moins 7 V pour fournir une tension stable de 5 V. Essayez une pile de 9 V.',
      regulatorHot: 'Le régulateur chauffe : il transforme la tension excédentaire en chaleur. Réduisez la tension sur IN ou la consommation de courant.',
      regulatorHint: 'Reliez IN au + (de 7 à 12 V) et GND au −. La sortie OUT fournit alors 5 V.',
      chipPower: 'Cette puce doit être alimentée. Reliez son + au + et son − au −.',
      chipWeak: 'L’alimentation de cette puce est insuffisante. Essayez une pile plus puissante.',
      chipReverse: 'La puce est branchée à l’envers. Inversez ses fils + et −.',
      timerWeak: 'Le circuit 555 nécessite au moins 4,5 V. Essayez une pile de 9 V ou la broche 5V.',
      scopeHint: 'Reliez + au point que vous souhaitez observer et − à la borne − de la pile.',
    },
    voltage: 'Tension',
    limit: 'Limitation de courant',
    limitHint: 'Intensité maximale fournie. Une limite faible protège les DEL.',
    knobSize: 'Taille',
    wiper: 'Tension sur W',
    note: 'Note',
    notes: ['Bas', 'Moyen', 'Haut'],
    sound: 'Son',
    sounds: ['Bip', 'Sirène', 'Rapide', 'Aigu-grave'],
    soundHints: [
      'Un bip continu, comme celui d’un réveil.',
      'Monte et descend lentement, comme la sirène d’une voiture de police : ou-ou-i-ou.',
      'Monte et descend très rapidement. Les voitures de police l’utilisent dans la circulation dense.',
      'Deux notes alternées : ni-na, ni-na.',
    ],
    speed: 'Vitesse de clignotement',
    speeds: ['Lent', 'Moyen', 'Rapide'],
    perSecond: (n) => (n < 1 ? `1 blink every ${1 / n} seconds` : n === 1 ? '1 clignotement par seconde' : `${n} clignotements par seconde`),
    span: 'Durée affichée à l’écran',
    seconds: (n) => `${n} seconds`,
    strength: 'Force de l’aimant',
    shake: 'Secouer',
    loudness: 'Volume sonore',
    open: 'Ouvert',
    closed: 'Fermé',
    coil: 'Bobine',
    contactCurrent: 'Courant dans l’interrupteur',
    regulatorIn: 'Entrée',
    regulatorOut: 'Sortie',
    truthTable: 'Table de vérité',
    truthHint: 'Chaque ligne représente une combinaison des entrées. 1 signifie activé et 0 désactivé. La ligne éclairée indique l’état actuel.',
    gateRules: {
      notGate: 'Y est l’inverse de A.',
      andGate: 'Y est activée uniquement lorsque A et B sont toutes les deux activées.',
      orGate: 'Y est activée lorsque A ou B est activée.',
      xorGate: 'Y est activée lorsque A et B sont différentes.',
      nandGate: 'Y est désactivée uniquement lorsque A et B sont toutes les deux activées.',
      norGate: 'Y est activée uniquement lorsque A et B sont toutes les deux désactivées.',
    },
    scopeReading: 'Tension actuelle',
  },
  inputs: {
    tips: {
      lemonTiny: 'Les citrons fournissent un courant très faible. Il suffit pour allumer une DEL, mais pas une lampe ni un moteur.',
      lemonMore: 'Un citron fournit environ 1 volt. Alignez plusieurs citrons : trois peuvent suffire à allumer une DEL rouge.',
      coinSag: 'La pile bouton possède une faible capacité. Une charge importante fait chuter sa tension et elle ne peut donc pas faire tourner un moteur.',
      crank: 'Tournez la manivelle pour produire de l’électricité. Faites glisser le réglage vers le haut pour accélérer.',
      bankLimit: 'La batterie externe fournit au maximum 2 A et limite donc le courant. Un composant consomme trop.',
      slideHint: 'COM est relié soit à A, soit à B. Reliez deux interrupteurs de ce type avec A à A et B à B pour commander un éclairage d’escalier depuis les deux extrémités.',
      microHint: 'Maintenez le levier enfoncé : COM se sépare de NC et rejoint NO.',
      joystickPower: 'La manette doit être alimentée. Reliez son + à 5V et son − à GND, puis lisez X et Y.',
    },
    lemons: 'Citrons',
    lemonCount: (n) => (n === 1 ? '1 citron' : `${n} citrons`),
    crank: 'Vitesse de la manivelle',
    toA: 'Vers A',
    toB: 'Vers B',
    slideTo: 'Faire glisser vers',
    lever: 'Appuyer sur le levier',
    pressed: 'Enfoncé',
    stickX: 'Gauche et droite',
    stickY: 'Bas et haut',
    volts: 'Tension actuelle',
  },
  lab: {
    tips: {
      zenerHint: 'Reliez sa borne + au + à travers une résistance, et sa borne − au −. Elle maintient alors 5,1 V.',
      zenerLow: 'Elle nécessite une tension supérieure à 5,1 V pour commencer à réguler. Essayez une pile de 9 V avec une résistance.',
      zenerForward: 'Elle est branchée dans l’autre sens et laisse passer le courant comme une diode ordinaire. Retournez-la pour stabiliser la tension à 5,1 V.',
      zenerHot: 'Le courant est trop élevé : elle chauffe ! Ajoutez une résistance de valeur plus élevée en amont.',
      pnpBase: 'Reliez E au +. Pour activer le transistor, reliez ensuite B au − à travers une résistance.',
      mosfetGate: 'Appliquez quelques volts sur G pour l’activer. Reliez S au − et placez le composant commandé entre le + et D.',
      mosfetHalf: 'La tension sur G est trop faible : le MOSFET n’est que partiellement passant. Appliquez au moins 4 V sur G.',
      mosfetHot: 'Le MOSFET est partiellement passant et chauffe ! Augmentez la tension sur G pour le saturer complètement.',
      optoHint: 'Allumez sa DEL : reliez + au + à travers une résistance et − au −. Le contact entre C et E se ferme alors.',
      laserSafety: 'Ne dirigez jamais un laser vers les yeux de qui que ce soit, pas même les vôtres !',
      laserWeak: 'Le faisceau est faible. Il nécessite environ 5 V.',
      irEyes: 'Le capteur émet de la lumière, mais nos yeux ne peuvent pas la voir. Touchez Caméra pour l’observer avec l’appareil photo d’un téléphone !',
      irCamera: 'L’appareil photo d’un téléphone peut détecter l’infrarouge, qui apparaît comme une lueur violette. C’est ainsi qu’une télécommande communique avec un téléviseur.',
      solenoidWeak: 'Le courant est insuffisant pour pousser la tige. Une broche de carte est trop faible : utilisez un MOSFET ou un transistor pour la commander.',
      solenoidHot: 'La bobine chauffe ! Réduisez la tension et ne l’activez que brièvement.',
      pumpWeak: 'La puissance est insuffisante pour faire monter l’eau. Essayez une tension plus élevée.',
      bellWeak: 'Le courant est insuffisant pour faire sonner la cloche. Essayez une pile plus puissante.',
      bellHot: 'Les bobines chauffent ! Réduisez la tension.',
      modulePower: 'Ce module doit être alimenté. Reliez son + au + et son − au −.',
      barHint: 'Reliez IN à la tension que vous souhaitez afficher, par exemple à la broche W d’un potentiomètre.',
      trafficHint: 'Reliez R, Y ou G au + (une broche de carte convient) et − au −.',
      fanReverse: 'Le ventilateur ne tourne que dans un sens. Inversez ses fils + et −.',
      fanWeak: 'La puissance est insuffisante pour le faire tourner. Il nécessite environ 5 V.',
      latchHint: 'Appuyez sur un bouton reliant + à S : Q s’active et reste activée. Un bouton reliant + à R la désactive.',
      counterHint: 'Envoyez des impulsions sur CLK depuis un bouton ou un clignoteur 555. Chaque impulsion fait avancer le voyant.',
      comparatorHint: 'OUT s’active lorsque IN+ est supérieure à IN−. Essayez un capteur de lumière sur IN+ et un potentiomètre sur IN−.',
      bridgeHint: 'Activez IN1 ou IN2 (une broche de carte convient) pour faire tourner le moteur relié à M1 et M2. Si les deux sont activées ou désactivées, le moteur s’arrête.',
      bridgeHot: 'Le courant est trop élevé : le pilote chauffe ! Utilisez un moteur plus petit ou réduisez la tension.',
      meterVolts: 'Placez la pointe rouge sur une borne du composant et la pointe noire (COM) sur l’autre borne.',
      meterAmps: 'Pour mesurer l’intensité, le courant doit traverser l’appareil : ouvrez le circuit et insérez le multimètre dans l’interruption.',
      meterAmpsShort: 'En mode A, le multimètre se comporte presque comme un fil nu. Ne le branchez jamais directement aux bornes d’une pile !',
      meterOhms: 'Placez les deux pointes sur les deux extrémités du composant. OL indique qu’aucune liaison n’est détectée.',
      meterOutside: 'Mesurez les ohms hors tension : retirez d’abord la pile du circuit.',
      meterReverse: 'Le signe moins indique que les pointes sont inversées. Ce n’est pas grave : la valeur mesurée reste correcte !',
      meterBeep: 'Bip ! Les pointes sont reliées par un chemin conducteur : le courant peut circuler.',
      probePower: 'Reliez + et − aux bornes + et − du circuit à tester. Touchez ensuite un fil avec TIP.',
      probeLoose: 'Aucun voyant : la pointe ne touche rien ou la tension se trouve à un niveau intermédiaire.',
      beaconHint: 'Ce gyrophare possède une résistance intégrée : reliez + à une broche de la carte (ou au 5 V) et − au −.',
      beaconHot: 'La tension est trop élevée : le composant chauffe ! Il est conçu pour fonctionner sous 5 V.',
      heaterHint: 'Il nécessite un courant important : utilisez un transistor pour le commander depuis sa propre alimentation. Une broche de carte seule est beaucoup trop faible.',
      heaterHot: 'La puissance est excessive : la bobine surchauffe ! Réduisez la tension.',
    },
    eyes: 'Yeux',
    camera: 'Caméra',
    heat: 'Chaleur',
    lookWith: 'Observer avec',
    viewHint: 'Nos yeux ne voient pas l’infrarouge, mais l’appareil photo d’un téléphone peut le détecter.',
    dial: 'Sélecteur',
    dials: { volts: 'Volts', amps: 'Ampères', ohms: 'Ohms', beep: 'Bip' },
    dialHints: {
      volts: 'V : différence de potentiel entre les deux pointes. Placez les pointes de chaque côté d’un composant.',
      amps: 'A : intensité du courant qui traverse le multimètre. Insérez l’appareil en série dans le circuit.',
      ohms: 'Ω : résistance au passage du courant. Effectuez la mesure hors tension.',
      beep: 'Bip : l’appareil émet un son lorsque les deux pointes sont reliées, ce qui permet de repérer les fils coupés.',
    },
    reading: 'Mesure',
    gate: 'Tension sur G',
    held: 'Tension à ses bornes',
    push: 'Poussée',
    flow: 'Débit d’eau',
    inVolts: 'Tension sur IN',
    bars: (n) => `${n} of 10 bars`,
    count: 'Compteur',
    forward: 'Marche avant',
    back: 'Marche arrière',
    stop: 'Arrêt',
    high: 'Haut',
    low: 'Bas',
    pulse: 'Impulsion',
    latchTable: {
      title: 'Table de mémoire',
      hint: 'S place Q à 1 et R le remet à 0. Lorsque les deux entrées sont désactivées, Q conserve son état. Si les deux sont activées, R est prioritaire.',
      keeps: 'mémorise',
    },
    bridgeTable: {
      title: 'Sens de rotation du moteur',
      hint: 'IN1 commande M1 et IN2 commande M2. Le moteur tourne uniquement lorsque les deux états sont différents.',
      motor: 'Moteur',
    },
  },
  radio: {
    tips: {
      power: 'Ce module doit être alimenté : reliez + à + et − à − avec une tension d’au moins 3 V. La broche 5V d’une carte convient parfaitement.',
      joining: {
        gsm: 'Recherche du réseau mobile. Comme un téléphone que vous venez d’allumer, le module a besoin de quelques secondes.',
        wifi: 'Connexion au réseau Wi-Fi…',
        bluetooth: 'Appairage avec le téléphone…',
        lora: 'Connexion au réseau LoRa…',
        gps: 'Recherche des satellites. Le module doit en recevoir au moins quatre pour déterminer sa position. En espace dégagé, il peut en capter davantage.',
        canBus: 'Connexion au bus…',
        rs485: 'Connexion à la ligne…',
      },
      ready: {
        gsm: 'Prêt ! Faites passer IN à l’état HAUT (avec une broche de carte ou un capteur) pour envoyer le message au téléphone.',
        wifi: 'En ligne : chaque seconde, le module envoie la tension sur IN vers le cloud. Vous pouvez la consulter depuis un téléphone, où que vous soyez.',
        bluetooth: 'Appairé : deux fois par seconde, le module transmet au téléphone voisin la tension mesurée sur IN.',
        lora: 'Toutes les deux secondes, il transmet la tension sur IN jusqu’à 10 km, avec une consommation inférieure à celle d’une petite DEL.',
        gps: 'Position déterminée ! Le module connaît sa position. La sortie PPS émet une impulsion au début de chaque seconde, avec une précision allant jusqu’à la microseconde.',
        canBus: 'Dix fois par seconde, il transmet la tension sur IN au bus du véhicule sous la forme d’un octet dans un message CAN.',
        rs485: 'Quatre fois par seconde, il écrit la tension sur IN dans le registre Modbus 40001 à destination de la salle de contrôle.',
      },
      sending: 'Envoi du message… Un véritable module SMS nécessite quelques secondes et peut demander de brèves pointes de courant allant jusqu’à 2 A.',
      sent: 'Envoyé ! IN doit repasser à l’état BAS, puis à l’état HAUT, avant l’envoi d’un nouveau message.',
    },
    joining: {
      gsm: 'Recherche',
      wifi: 'Connexion',
      bluetooth: 'Appairage',
      lora: 'Connexion',
      gps: 'Recherche',
      canBus: 'Démarrage',
      rs485: 'Démarrage',
    },
    receivers: {
      gsm: 'Téléphone',
      wifi: 'Tableau de bord cloud',
      bluetooth: 'Application mobile',
      lora: 'Passerelle LoRa',
      gps: 'Position',
      canBus: 'Tableau de bord du véhicule',
      rs485: 'Salle de contrôle',
    },
    sending: 'Envoi en cours',
    ready: 'Prêt',
    sent: (n) => `${n} envoyé(s)`,
    sats: (n) => `${n} satellites`,
    message: 'Message',
    phone: 'Numéro de téléphone',
    messageHint: 'Ce texte est envoyé chaque fois que IN passe à l’état HAUT.',
    defaultMessage: 'Alarme ! Veuillez vérifier le capteur.',
    noMessages: 'Aucun message pour le moment',
    delivered: 'Distribué',
    now: 'Envoi en cours',
    messages: 'Messages envoyés',
    distance: 'Distance',
    signal: 'Signal',
    position: 'Position',
    waiting: 'En attente du réseau…',
  },
  units: { volt: 'V', amp: 'A', milliamp: 'mA', watt: 'W', ohm: 'Ω' },
}
