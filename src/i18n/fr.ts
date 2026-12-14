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
    /** one word on the card while it joins: "Searching", "Pairing" … */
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
      working: 'Y is on',
    },
    andGate: {
      name: 'Porte ET',
      description: 'Y s’active uniquement lorsque A et B sont toutes les deux activées.',
      working: 'Y is on',
    },
    orGate: {
      name: 'Porte OU',
      description: 'Y s’active lorsque A ou B est activée, ou lorsque les deux le sont.',
      working: 'Y is on',
    },
    xorGate: {
      name: 'Porte OU exclusif',
      description: 'Y s’active lorsqu’une seule des entrées A ou B est activée, mais pas les deux.',
      working: 'Y is on',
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
      working: 'Holds 5.1 V',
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
      working: 'Switch on',
    },
    laser: {
      name: 'Laser',
      description: 'Émet un fin faisceau rouge qui forme un point lumineux. Ne le dirigez jamais vers les yeux de qui que ce soit !',
      working: 'Beam on',
    },
    irLed: {
      name: 'IR LED',
      description: 'Émet une lumière invisible à l’œil nu, comme une télécommande de télévision. Regardez-la à travers l’appareil photo d’un téléphone !',
      working: 'Allumée',
    },
    solenoid: {
      name: 'Solénoïde',
      description: 'Une bobine contenant une tige métallique. Lorsqu’elle est alimentée, la tige est poussée vers l’extérieur. Clac !',
      working: 'Pushing',
    },
    pump: {
      name: 'Pompe à eau',
      description: 'Fait circuler l’eau dans un tuyau. Une tension plus élevée augmente la vitesse de pompage.',
      working: 'Pumping',
    },
    bell: {
      name: 'Electric bell',
      description: 'Un aimant attire un petit marteau qui frappe la cloche à répétition. Dring dring !',
      working: 'Ringing',
    },
    barGraph: {
      name: 'LED bar graph',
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
      working: 'Blowing',
    },
    nandGate: {
      name: 'Porte NON-ET',
      description: 'Y est activée, sauf lorsque A et B sont toutes les deux activées.',
      working: 'Y is on',
    },
    norGate: {
      name: 'Porte NON-OU',
      description: 'Y est activée uniquement lorsque A et B sont toutes les deux désactivées.',
      working: 'Y is on',
    },
    latch: {
      name: 'Memory latch',
      description: 'Mémorise un état. Une impulsion sur S active Q, qui reste activée jusqu’à une impulsion sur R.',
      working: 'Q is on',
    },
    counter: {
      name: '4017 counter',
      description: 'Compte les impulsions sur CLK. Chaque impulsion déplace le voyant vers la broche suivante : 0, 1, 2, 3, 4, puis recommence à 0.',
      working: 'Counting',
    },
    comparator: {
      name: 'Comparateur',
      description: 'Compare deux tensions. OUT s’active lorsque IN+ est supérieure à IN−.',
      working: 'OUT est activée',
    },
    hBridge: {
      name: 'Pilote de moteur',
      description: 'Permet à une carte de commander un moteur dans les deux sens. IN1 activée : marche avant. IN2 activée : marche arrière. Le moteur se branche sur M1 et M2.',
      working: 'Driving',
    },
    multimeter: {
      name: 'Multimètre',
      description: 'L’outil indispensable de tout maker. Tournez le sélecteur pour mesurer les volts (V), les ampères (A), les ohms (Ω) ou tester la continuité avec un signal sonore.',
      working: 'Mesure en cours',
    },
    logicProbe: {
      name: 'Sonde logique',
      description: 'Posez sa pointe sur un fil pour savoir si le signal est à l’état HAUT, BAS ou s’il pulse. Il est alimenté par votre circuit.',
      working: 'Testing',
    },
    ecu: {
      name: 'Car ECU',
      description: 'Le calculateur électronique d’une voiture. Il lit un capteur sur AIN et commande ventilateurs, éclairages et pompes via OUT1 à OUT6.',
      working: 'En cours',
    },
    plc: {
      name: 'Factory PLC',
      description: 'L’automate qui pilote les machines d’une usine. Il lit AI0, commande les relais Q0 à Q4 et règle AQ0 entre l’arrêt et la pleine puissance.',
      working: 'En cours',
    },
    rtu: {
      name: 'Oil-well RTU',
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
      name: 'SMS module',
      description: 'Un téléphone mobile intégré dans une puce, avec sa propre carte SIM. Lorsque IN passe à l’état HAUT, il envoie un SMS.',
      working: 'On network',
    },
    wifi: {
      name: 'Module Wi-Fi',
      description: 'Se connecte au Wi-Fi et transmet chaque seconde vers le cloud la tension mesurée sur IN, consultable depuis un téléphone où que vous soyez.',
      working: 'En ligne',
    },
    bluetooth: {
      name: 'Module Bluetooth',
      description: 'Communique sans fil avec un téléphone à proximité. Il lui transmet les mesures reçues sur IN.',
      working: 'Paired',
    },
    lora: {
      name: 'LoRa radio',
      description: 'Transmet de petits messages à plusieurs kilomètres avec très peu d’énergie. Cette technologie est utilisée dans les exploitations agricoles et les champs pétroliers.',
      working: 'Joined',
    },
    gps: {
      name: 'Module GPS',
      description: 'Reçoit les signaux des satellites pour déterminer sa position sur Terre. Une fois synchronisée, la sortie PPS émet une impulsion chaque seconde.',
      working: 'Fix',
    },
    canBus: {
      name: 'CAN bus module',
      description: 'Transmet la tension de IN sur le bus CAN, le réseau qui relie les calculateurs d’un véhicule.',
      working: 'On the bus',
    },
    rs485: {
      name: 'RS-485 module',
      description: 'Transmet le signal IN par un long câble jusqu’à la salle de contrôle, en utilisant Modbus, le protocole de communication des machines industrielles.',
      working: 'On the line',
    },
    pressureSensor: {
      name: 'Capteur de pression',
      description: 'Mesure la pression dans une conduite ou un puits, de 0 à 200 bar. Le signal S augmente avec la pression.',
      working: 'Mesure en cours',
    },
    beacon: {
      name: 'Warning beacon',
      description: 'Un voyant d’alerte rotatif, comme ceux des dépanneuses ou des machines industrielles. Sa résistance est intégrée : une broche de carte peut donc le commander.',
      working: 'Flashing',
    },
    heater: {
      name: 'Élément chauffant',
      description: 'La résistance chauffante d’un grille-pain, d’un fer ou d’un four. Le courant la chauffe jusqu’à ce qu’elle devienne rouge.',
      working: 'Heating',
    },
  },
  sense: {
    thermistor: 'Chaleur',
    tilt: 'Tip it over',
    reed: 'Bring the magnet',
    tempSensor: 'Chaleur',
    ultrasonic: 'Distance',
    pir: 'Wave',
    soundSensor: 'Noise',
    gasSensor: 'Smoke',
    soilSensor: 'Water',
    touchSensor: 'Touch',
    flameSensor: 'Fire',
    rainSensor: 'Rain',
    waterSensor: 'Water',
    humiditySensor: 'Damp air',
    hallSensor: 'Bring the magnet',
    irSensor: 'Wall ahead',
    lineSensor: 'Black line',
    forceSensor: 'Press',
    pulseSensor: 'Heart rate',
    knockSensor: 'Knock',
    pressureSensor: 'Pressure',
  },
  categories: {
    power: 'Puissance',
    board: 'Boards',
    control: 'Switches and knobs',
    component: 'Electronic parts',
    logic: 'Chips and logic',
    output: 'Light, sound and motion',
    sensor: 'Sensors',
    meter: 'Meters',
    display: 'Displays',
    comms: 'Messages and networks',
  },
  colors: {
    warm: 'Warm',
    yellow: 'Jaune',
    red: 'Rouge',
    green: 'Vert',
    blue: 'Bleu',
    white: 'Blanc',
    orange: 'Orange',
    pink: 'Pink',
    black: 'Black',
    auto: 'Auto',
  },
  status: {
    idle: 'Désactivé',
    weak: 'Weak',
    on: 'Activé',
    over: 'Too much!',
    reverse: 'Wrong way',
    burnt: 'Burnt out',
    short: 'Short circuit',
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
    title: 'Parts',
    hint: 'Faites glisser un composant sur la carte',
    search: 'Find a part',
    noResults: 'No parts match',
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
    pipelines: 'Pipeline Lab',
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
    clearTitle: 'Clear the board?',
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
    cityTv: { name: 'Écran géant urbain', description: 'A giant LED screen and a moving sign' },
    goldSign: { name: 'Shop sign', description: 'A gold shop sign with sparkling words' },
    counter: { name: 'Digital clock', description: 'A 4-digit clock with blinking dots' },
    rainbow: { name: 'Rainbow lights', description: 'Four colored LEDs light up together' },
    toyCar: { name: 'Toy car', description: 'One switch spins both wheels' },
    batteryTester: { name: 'Battery tester', description: 'See how strong a battery is' },
    streetLamp: { name: 'Street lamp', description: 'It turns on by itself when it gets dark' },
    fuseGuard: { name: 'Fuse guard', description: 'Flip the switch and the fuse keeps you safe' },
    solarGarden: { name: 'Solar garden light', description: 'The sun fills it up, it glows after sunset' },
    noiseLight: { name: 'Noise light', description: 'The louder it is, the brighter the lamp' },
    trafficLight: { name: 'Feu de circulation', description: 'Red, green, yellow, again and again' },
    policeLights: { name: 'Police lights', description: 'Red and blue flash with a siren' },
    partyLights: { name: 'Party lights', description: 'Colored lights chase and a sign sparkles' },
    holidayLights: { name: 'Holiday lights', description: 'Twinkling lights run by a Python program' },
    railroad: { name: 'Train crossing', description: 'Red lights flash and the gate comes down' },
    nightLight: { name: 'Auto night light', description: 'It lights up by itself in the dark' },
    smokeAlarm: { name: 'Smoke alarm', description: 'Beeps and flashes when it smells smoke' },
    parkingSensor: { name: 'Parking sensor', description: 'Beeps faster as you get closer' },
    plantAlarm: { name: 'Thirsty plant', description: 'Tells you when the plant needs water' },
    smartFan: { name: 'Smart fan', description: 'Spins faster when it gets hotter' },
    autoDoor: { name: 'Automatic door', description: 'Opens when someone walks by' },
    radar: { name: 'Radar', description: 'Sweeps around and beeps at close things' },
    doorAlarm: { name: 'Door alarm', description: 'Beeps when the door opens' },
    smartHome: { name: 'Smart home', description: 'A porch light, a fan and a welcome screen' },
    thermometer: { name: 'Digital thermometer', description: 'More heat makes a bigger number' },
    scoreboard: { name: 'Scoreboard', description: 'A big sign and a game clock' },
    doorbellScreen: { name: 'Smart doorbell', description: 'The screen says hello, the button rings' },
    busStop: { name: 'Bus stop board', description: 'Bus times and a clock, run by the sun' },
    pocketTv: { name: 'Pocket TV', description: 'A tiny color screen shows fireworks' },
    hairDryer: { name: 'Hair dryer', description: 'A fan and a hot coil, each with its own switch' },
    bikeBell: { name: 'Bike light and bell', description: 'Flip on the light, press the bell' },
    carLights: { name: 'Car lights', description: 'One switch for white lights in front and red at the back' },
    morseKey: { name: 'Morse code key', description: 'Tap the key to beep and flash secret messages' },
    knobDimmer: { name: 'Knob dimmer', description: 'Turn the knob to make the LED brighter or dimmer' },
    diodeCheck: { name: 'One-way street', description: 'A diode lets power through one way only' },
    relayLamp: { name: 'Relay switch', description: 'A small switch turns on a lamp on another battery' },
    safeShort: { name: 'Safe power supply', description: 'Make a short on purpose. The supply keeps it safe' },
    phoneCharger: { name: 'Phone charger', description: 'Turns 9 volts into the 5 volts a phone needs' },
    delayLight: { name: 'Hallway timer light', description: 'Switch it off and it stays on a little longer' },
    scopeKnob: { name: 'Draw with a knob', description: 'Turn the knob and watch the line go up and down' },
    lightMeter: { name: 'Light meter', description: 'More light makes a bigger number' },
    solarMeter: { name: 'Sun power meter', description: 'See how much power the sun gives' },
    ohmsLaw: { name: 'Ohm\'s law', description: 'Twice the volts give twice the current' },
    magnetLab: { name: 'Magnet lab', description: 'More current makes a stronger magnet' },
    scopeSquare: { name: 'Square wave', description: 'See a 555 chip switch on and off' },
    scopeCap: { name: 'Filling a capacitor', description: 'Watch it fill up fast, then slower and slower' },
    scopeBreath: { name: 'Breathing wave', description: 'A fading light drawn as a smooth wave' },
    flasher555: { name: 'Blinker chip', description: 'A 555 chip makes two lights take turns' },
    darkLamp: { name: 'Dark detector', description: 'A NOT chip turns the light on when it gets dark' },
    stairLight: { name: 'Stair light', description: 'Turn it on downstairs, off upstairs' },
    safeLock: { name: 'Two-button safe', description: 'It opens only when both buttons are pressed' },
    twoDoors: { name: 'Front and back doorbell', description: 'Either door rings the same bell' },
    halfAdder: { name: 'Adding machine', description: 'Two switches and two chips add 1 + 1' },
    seatbelt: { name: 'Seat belt beeper', description: 'Beeps until you click the belt in' },
    fireflies: { name: 'Firefly jar', description: 'Six little lights glow at different times' },
    chaser: { name: 'Light chaser', description: 'A light runs along a row of LEDs' },
    rainAlert: { name: 'Rain alarm', description: 'Beeps when the first drops fall' },
    laserAlarm: { name: 'Laser alarm', description: 'Step through the beam and it beeps' },
    babyMonitor: { name: 'Baby monitor', description: 'Beeps when the baby cries' },
    greenhouse: { name: 'Watering robot', description: 'Waters the plant when the soil is dry' },
    piano: { name: 'Three-key piano', description: 'Low, middle and high notes' },
    metronome: { name: 'Metronome', description: 'Beeps and blinks to keep the beat' },
    siren: { name: 'Fire truck siren', description: 'Nee-naw, nee-naw, made with a 555 chip' },
    musicBox: { name: 'Music box', description: 'Three notes play again and again' },
    morningBird: { name: 'Morning bird', description: 'Sings when the sun comes up' },
    ambulance: { name: 'Ambulance', description: 'Red and white lights flash and the siren never stops' },
    dingDong: { name: 'Ding-dong bell', description: 'Ding when you press, dong when you let go' },
    toothbrush: { name: 'Electric toothbrush', description: 'A tiny motor that shakes' },
    crane: { name: 'Magnet crane', description: 'Pick up steel with a magnet and lift it' },
    fanKnob: { name: 'Fan speed knob', description: 'Turn the knob to make the fan go faster' },
    robotArm: { name: 'Robot arm', description: 'Two knobs move the arm and the claw' },
    phoneBuzz: { name: 'Ringing phone', description: 'Buzz, buzz! Grandma is calling' },
    robotHead: { name: 'Robot head', description: 'Blue eyes, a turning head and a beep-boop voice' },
    conveyor: { name: 'Conveyor belt', description: 'Press START once. It keeps going until STOP' },
    gasPedal: { name: 'Gas pedal', description: 'Press further and the wheels spin faster' },
    robotCar: { name: 'Robot car', description: 'Slows down near walls and stops before it hits' },
    lighthouse: { name: 'Lighthouse', description: 'A bright flash every two seconds' },
    fridgeLight: { name: 'Fridge light', description: 'The light comes on when you open the door' },
    moodLamp: { name: 'Mood lamp', description: 'Mix any color with three knobs' },
    bikeLights: { name: 'Bike lights', description: 'White in front, flashing red at the back' },
    alarmClock: { name: 'Alarm clock', description: 'A clock with a beeping alarm switch' },
    christmasTree: { name: 'Christmas tree', description: 'Twinkling lights and a color-changing star' },
    crossing: { name: 'Crossing button', description: 'Hold the button so people can cross' },
    gardenLamp: { name: 'Garden lamp', description: 'A relay turns on a big lamp at night' },
    stopwatch: { name: 'Stopwatch', description: 'Switch it on and it counts the seconds' },
    steadyHand: { name: 'Steady hands', description: 'Don\'t tip it, or it buzzes!' },
    quizBoard: { name: 'Quiz board', description: 'Press the right answer to hear the bell' },
    shoutMeter: { name: 'Shout meter', description: 'Who can make the biggest number?' },
    disco: { name: 'Disco party', description: 'Color lights and a boom-tick beat' },
    reactionGame: { name: 'Catch the light', description: 'Press while the light is on to win' },
    openSign: { name: 'Open sign', description: 'Flip the switch to open the shop' },
    pharmacySign: { name: 'Pharmacy sign', description: 'A green sign that glows all night' },
    newsDesk: { name: 'News studio', description: 'The news on screen and a moving ticker' },
    cafeMenu: { name: 'Café menu', description: 'A menu screen and a sparkly sign' },
    elevator: { name: 'Elevator screen', description: 'The floor number counts up. Ding!' },
    weatherStation: { name: 'Weather station', description: 'A temperature graph and the forecast' },
    airportBoard: { name: 'Airport board', description: 'Flights, times and a big clock' },
    cinemaSign: { name: 'Cinema sign', description: 'Bulbs run around a moving sign' },
    aiSmartHome: { name: 'Talking smart home', description: 'Ask the board to run the fan, ring the bell or light the lamp' },
    aiTrafficLight: { name: 'AI traffic light', description: 'Tell the lights how to change, in your own words' },
    aiPartyLights: { name: 'AI party lights', description: 'Ask for a new light dance and watch it start' },
    aiPlantHelper: { name: 'AI plant helper', description: 'The pump waters dry soil. Ask it to change the rules' },
    aiRobotPet: { name: 'AI robot pet', description: 'A wagging tail and blue eyes. Teach it to beep when touched' },
    ecuCooling: { name: 'Engine cooling fan', description: 'The hotter the engine, the faster the ECU spins the radiator fan' },
    ecuHeadlights: { name: 'Automatic headlights', description: 'The ECU turns the headlights on at dusk' },
    ecuWipers: { name: 'Rain-sensing wipers', description: 'Rain on the glass starts the wiper; heavy rain sweeps faster' },
    ecuParking: { name: 'Parking radar', description: 'Reversing: the closer the wall, the more bars and the faster the beeps' },
    ecuCanDash: { name: 'CAN bus dashboard', description: 'The gas pedal sets the engine, and the CAN bus tells the dashboard' },
    ecuAlarm: { name: 'Car alarm with SMS', description: 'A knock on the glass: siren, hazard lights and a text to the owner' },
    ecuTracker: { name: 'GPS car tracker', description: 'The GPS finds the car and LoRa reports where it is' },
    plcConveyor: { name: 'Conveyor belt', description: 'The belt runs until a box reaches the sensor at its end' },
    plcTank: { name: 'Tank filling', description: 'The PLC runs the pump until the tank is full' },
    plcAndon: { name: 'Machine stack light', description: 'Green runs, yellow changes over, red stops with a horn' },
    plcSafety: { name: 'Guard door interlock', description: 'Open the guard door and the press stops at once' },
    plcModbus: { name: 'Furnace over Modbus', description: 'The furnace’s temperature goes to the control room on RS-485' },
    plcHydraulic: { name: 'Hydraulic power pack', description: 'The pump builds the pressure, and Wi-Fi sends it to the plant' },
    plcBurner: { name: 'Burner flame safety', description: 'The gas valve stays open only while the flame is seen' },
    plcCounter: { name: 'Batch counter', description: 'Every box that passes moves the counter on by one' },
    plcBottling: { name: 'Bottle filling', description: 'The pump fills only while a bottle is under the nozzle' },
    plcMixer: { name: 'Batch mixer', description: 'Fill, mix and drain: one second each, again and again' },
    plcSorter: { name: 'Metal sorter', description: 'A metal part on the belt fires the pusher' },
    plcTwoHand: { name: 'Two-hand press', description: 'The press comes down only while both hands hold a button' },
    plcCrane: { name: 'Magnet crane', description: 'The lifting magnet holds the steel while the beacon turns' },
    plcBoiler: { name: 'Boiler thermostat', description: 'The heater glows until the water is hot enough' },
    plcColdRoom: { name: 'Cold room', description: 'The compressor runs until the room is cold again' },
    plcSilo: { name: 'Grain silo', description: 'The auger fills the silo until the grain reaches the top' },
    plcScale: { name: 'Bag-filling scale', description: 'The feeder pours until the bag weighs enough' },
    plcPaintBooth: { name: 'Paint booth extractor', description: 'More fumes, faster fan; too many sound the horn' },
    plcRobotArm: { name: 'Pick-and-place robot', description: 'The arm swings and its magnet grips the parts' },
    plcLightCurtain: { name: 'Laser light curtain', description: 'A hand in the beam stops the machine at once' },
    plcForklift: { name: 'Forklift crossing', description: 'A forklift turns the blue beacon and shows walkers red' },
    rtuWellhead: { name: 'Wellhead pressure', description: 'The well’s pressure goes out by LoRa; too high sets off the alarm' },
    rtuGasLeak: { name: 'Gas leak alarm', description: 'Poisonous gas at the well: beacon, horn and a text to the supervisor' },
    rtuPumpJack: { name: 'Pump jack', description: 'Lifts oil into the tank and stops when the tank is full' },
    rtuFlare: { name: 'Flare watchdog', description: 'If the flare goes out, the horn sounds and a text goes out' },
    rtuTankFarm: { name: 'Oil tank level', description: 'The tank’s level on a bar gauge and in the cloud' },
    rtuPipeline: { name: 'Pipeline booster pump', description: 'Keeps the pipeline’s pressure up and reports it over Modbus' },
    smsFireAlarm: { name: 'SMS fire alarm', description: 'A flame makes it beep and send a text to your phone' },
    wifiWeather: { name: 'Wi-Fi weather station', description: 'Sends the temperature to the cloud every second' },
    btHeartBand: { name: 'Bluetooth heart band', description: 'Beats with your heart and sends each beat to the phone' },
    loraFarm: { name: 'LoRa farm sensor', description: 'Sends the soil’s wetness kilometres away, far from any Wi-Fi' },
    wifiDoorbell: { name: 'Wi-Fi doorbell', description: 'Rings inside and tells your phone someone is at the door' },
    gpsBike: { name: 'GPS bike computer', description: 'Finds the bike with GPS and sends it to the phone by Bluetooth' },
    ecuHazard: { name: 'Hazard lights', description: 'Both orange lights flash together while the relay ticks' },
    ecuBrakeLights: { name: 'Brake lights', description: 'Press the pedal and all three brake lights come on' },
    ecuSeatbelt: { name: 'Seatbelt reminder', description: 'Not buckled up? The belt light blinks and the chime sounds' },
    ecuDomeLight: { name: 'Interior light', description: 'Open the door and the light inside comes on' },
    ecuFuelGauge: { name: 'Fuel gauge', description: 'The bars show the tank; the orange light warns when it is low' },
    ecuBattery: { name: 'Battery warning light', description: 'The ECU watches the 12 V battery and warns when it runs flat' },
    ecuHorn: { name: 'Car horn', description: 'The steering-wheel button sounds the horn through a transistor' },
    ecuLaneAssist: { name: 'Lane assist', description: 'Drifting over the line shakes the steering wheel and beeps' },
    ecuClimate: { name: 'Climate control', description: 'Air conditioning when it is hot, the heater when it is cold' },
    ecuCrash: { name: 'Crash call', description: 'A crash unlocks the doors and texts for help with the car’s place' },
    ecuShiftLight: { name: 'Shift light', description: 'The rev bars climb and a blue light says when to change gear' },
    ecuEvCooling: { name: 'EV battery cooling', description: 'The warmer the battery pack, the faster the coolant pump' },
    ecuDefog: { name: 'Windscreen demister', description: 'Damp air starts the blower to clear the glass' },
    ecuChildAlert: { name: 'Child left in the car', description: 'Movement in a locked car: horn, lights, a fan and a text' },
    rtuSolarSite: { name: 'Solar wellhead', description: 'The sun powers a pressure sensor and its LoRa radio' },
    rtuSeparator: { name: 'Oil and water separator', description: 'The dump valve lets water out when it rises too high' },
    rtuChoke: { name: 'Choke valve', description: 'The valve closes further as the well’s pressure rises' },
    rtuEsp: { name: 'Submersible pump', description: 'The pump in the well stops if its motor gets too hot' },
    rtuDeluge: { name: 'Fire-water deluge', description: 'Fire: red beacon, wailing horn and the fire-water pump' },
    rtuPigging: { name: 'Pipeline pig detector', description: 'When the pig arrives, the beacon turns and a text goes out' },
    aiCarLights: { name: 'AI car lights', description: 'Headlights in the dark. Ask for the hazards or the horn' },
    aiFactoryLine: { name: 'AI factory line', description: 'The belt runs. Teach it to stop when a box arrives' },
    aiWellGuard: { name: 'AI well guard', description: 'Green while the air is clean. Teach it to warn and text you' },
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
    description: (count) => `${count} ready-made projects. Pick one to open it on your board.`,
    all: 'All',
    shelves: 'Catégories d’exemples',
    categories: {
      first: { name: 'Premiers circuits', short: 'Bases', blurb: 'Une pile, quelques fils et vos premiers voyants et moteurs.' },
      electronics: { name: 'Électronique', short: 'Électronique', blurb: 'Les transistors, condensateurs, diodes et fusibles en action.' },
      boards: { name: 'Cartes et programmation', short: 'Code', blurb: 'De petits ordinateurs qui font clignoter, défiler et varier les lumières.' },
      smart: { name: 'Objets connectés', short: 'Smart', blurb: 'Les capteurs renseignent la carte, qui réagit en conséquence.' },
      screens: { name: 'Écrans et afficheurs', short: 'Screens', blurb: 'Des nombres, des mots, des horloges et des animations lumineuses.' },
      science: { name: 'Laboratoire scientifique', short: 'Science', blurb: 'Les appareils de mesure et l’oscilloscope révèlent le comportement de l’électricité.' },
      logic: { name: 'Logique et circuits intégrés', short: 'Chips', blurb: 'De petites puces qui prennent des décisions, comptent et mesurent le temps.' },
      sound: { name: 'Son et musique', short: 'Son', blurb: 'Bips, notes, sirènes et mélodies.' },
      motion: { name: 'Mouvement et robotique', short: 'Robots', blurb: 'Des moteurs, aimants et servomoteurs qui mettent les objets en mouvement.' },
      home: { name: 'Maison et ville', short: 'Home', blurb: 'Des dispositifs pour votre maison et votre quartier.' },
      games: { name: 'Jeux et divertissement', short: 'Games', blurb: 'Jouez avec vos amis et mettez vos compétences à l’épreuve.' },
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
    found: (count) => (count === 1 ? '1 example' : `${count} examples`),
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
      matrix: 'Welcome!\nGold 18K • Best price today',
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
    perSecond: (n) => (n < 1 ? `1 blink every ${1 / n} seconds` : n === 1 ? '1 clignotement par seconde' : `${n} blinks a second`),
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
    lemonCount: (n) => (n === 1 ? '1 citron' : `${n} lemons`),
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
    sent: (n) => `${n} sent`,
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
