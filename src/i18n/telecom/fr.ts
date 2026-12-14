import type { TelecomBook } from './types'

const round = (n: number) => Math.round(n)
const forms = { analog: 'analog voltage', digital: 'bits', rf: 'an RF signal', radio: 'a radio wave', light: 'light' } as const

export const frTelecom: TelecomBook = {
  title: 'Laboratoire des télécommunications',
  modes: { call: 'Déroulement d’un appel', waves: 'Ondes et physique', scope: 'Modulation', map: 'Antennes et couverture', guide: 'Générations et guide' },
  techs: {
    landline: 'Téléphone fixe',
    '2g': '2G · GSM',
    '3g': '3G · UMTS',
    '4g': '4G · LTE',
    '5g': '5G · NR',
    walkie: 'Direct radio (walkie-talkie)',
  },
  forms: {
    analog: { name: 'Analogique', hint: 'a voltage shaped like the sound wave' },
    digital: { name: 'Bits', hint: 'numbers: zeros and ones' },
    rf: { name: 'RF', hint: 'a radio-frequency signal in a cable' },
    radio: { name: 'Onde radio', hint: 'an electromagnetic wave in the air' },
    light: { name: 'Lumière', hint: 'flashes of light in a glass fibre' },
  },
  parts: {
    mic: {
      name: 'Microphone',
      does: 'Son → tension',
      inside: 'A thin membrane moves with the air; a coil, a capacitor or, in old phones, carbon grains turn that movement into a changing voltage.',
    },
    adc: {
      name: 'ADC',
      does: 'Tension → bits',
      inside: 'The analog-to-digital converter measures the voltage 8,000 times a second (enough for a voice) and writes each measurement as a number.',
    },
    codec: {
      name: 'Voice codec',
      does: 'Compresse la voix',
      inside: 'It models how a voice is made and sends only the model’s settings: about 12 kbit/s instead of 64, so far more calls fit in the air. The other side rebuilds the voice.',
    },
    modulator: {
      name: 'Modulator',
      does: 'Bits → signal radio',
      inside: 'It writes each group of bits onto a carrier wave by setting its amplitude and phase (GMSK, QPSK, QAM …). See the Modulation section.',
    },
    amplifier: {
      name: 'Amplifier',
      does: 'Amplifie le signal',
      inside: 'Sending, a power amplifier (PA) gives the signal the strength to reach the tower. Receiving, a low-noise amplifier (LNA) lifts the faint signal from the antenna without adding much noise.',
    },
    antenna: {
      name: 'Antenna',
      does: 'Signal ↔ onde radio',
      inside: 'A piece of metal sized to the frequency. Current moving in it radiates a wave; a passing wave makes a tiny current in it.',
    },
    air: {
      name: 'Air',
      does: 'The radio wave travels',
      inside: 'The wave spreads out and weakens with distance, walls, trees and rain. Higher frequencies weaken faster and get through walls worse.',
    },
    tower: {
      name: 'Antenne-relais',
      does: 'Radio ↔ network',
      inside: 'Antennas on a mast plus a base station (BTS, NodeB, eNodeB or gNodeB) that talks to every phone in its cell and to the network over the backhaul.',
    },
    fiber: {
      name: 'Fibre',
      does: 'Lumière sur de longues distances',
      inside: 'A hair-thin glass thread. Light flashes bounce along inside it (total internal reflection) for tens of kilometres with little loss.',
    },
    core: {
      name: 'Core network',
      does: 'Repère et met en relation',
      inside: 'The operator’s computers: they check the SIM, keep track of which cell each phone is in, connect calls, count them for the bill and link to the internet.',
    },
    demodulator: {
      name: 'Demodulator',
      does: 'Signal radio → bits',
      inside: 'It measures the amplitude and phase of each symbol and picks the nearest point of the constellation: those are the bits.',
    },
    dac: {
      name: 'DAC',
      does: 'Bits → tension',
      inside: 'The digital-to-analog converter turns the stream of numbers back into a smoothly changing voltage.',
    },
    speaker: {
      name: 'Speaker',
      does: 'Tension → son',
      inside: 'Current in a coil next to a magnet pushes a cone back and forth; the cone moves the air, and that is sound.',
    },
    copper: {
      name: 'Copper pair',
      does: 'La ligne téléphonique',
      inside: 'Two twisted copper wires from your home to the exchange; the twist cancels interference. The line’s power and your voice share the same two wires.',
    },
    exchange: {
      name: 'Exchange',
      does: 'Commutateur téléphonique',
      inside: 'The telephone exchange powers your line with 48 V, hears the number you dial, turns the voice into 64 kbit/s of bits and connects it to the right line.',
    },
  },
  zones: { phoneA: 'Votre téléphone', phoneB: 'Le téléphone du correspondant', network: 'Réseau de l’opérateur', line: 'Ligne téléphonique', air: 'Air' },
  walls: (n) => (n === 1 ? '1 wall' : `${n} walls`),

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
        'Lifting the handset closes the loop: the exchange’s 48 V makes a current flow through the phone, the exchange notices and plays a dial tone.',
      dial: () =>
        'Each key sends two tones at once (DTMF), for example 5 = 770 Hz + 1336 Hz. The exchange hears the number and picks a route to the other exchange.',
      ring: () =>
        'The far exchange sends about 75–90 V of alternating current at 20–25 Hz down the other line: that is what rings the bell. Picking up answers the call.',
      setup: (_tech, radio) =>
        `Your phone asks the tower (${radio.tower}) for a channel. The core network (${radio.core}) checks your SIM and looks up which cell the other phone is in.`,
      page: () =>
        'The network pages the other phone through the towers of its area. The phone answers, gets a channel of its own and starts ringing.',
      push: () =>
        'Pressing the talk button: one radio sends, every radio on the same channel hears it. No tower, no network, so only within range.',
    },
    hop: ({ hop, radio, km, walls }) => {
      switch (hop.kind) {
        case 'mic':
          return 'The microphone turns your voice, waves of air pressure, into a tiny changing voltage: an analog copy of the sound.'
        case 'copper':
          return `The copper pair carries that voltage ${km} km to the exchange. The exchange powers the phone over the same wires.`
        case 'exchange':
          return hop.from === 'analog'
            ? 'The exchange samples the voice 8,000 times a second at 8 bits (64 kbit/s), and switches those bits onto a fibre towards the other exchange.'
            : 'The other exchange turns the bits back into a voltage and sends it down the other person’s copper pair.'
        case 'adc':
          return 'The ADC measures the voltage 8,000 times a second and writes each measurement as a number: your voice is now bits.'
        case 'codec':
          return `The voice codec (${radio.codec}) packs the voice into about ${radio.kbps} kbit/s, keeping what the ear needs; on the far side the same codec rebuilds it.`
        case 'modulator':
          return `The modulator writes the bits onto a ${radio.mhz} MHz carrier with ${radio.modulation}: each group of bits becomes one amplitude and phase of the wave.`
        case 'amplifier':
          return hop.from === 'rf'
            ? 'The amplifier makes the radio signal strong enough to travel, or, after a receiving antenna, lifts the faint signal above the noise.'
            : 'The amplifier strengthens the signal.'
        case 'antenna':
          return hop.from === 'rf'
            ? 'The antenna turns the electrical signal into a radio wave that spreads out through the air.'
            : 'The antenna catches a tiny part of the radio wave and turns it back into an electrical signal.'
        case 'air':
          return `The radio wave travels ${km} km${walls ? ` through ${walls === 1 ? 'one wall' : `${walls} walls`}` : ''} and arrives at ${round(hop.dbm ?? 0)} dBm (${hop.bars ?? 0} of 4 bars). Distance and walls weaken it.`
        case 'tower':
          return hop.from === 'radio'
            ? `The tower’s base station (${radio.tower}) picks up your signal, turns it back into bits and sends them into the operator’s network over fibre.`
            : `A tower near the other person (${radio.tower}) sends the call to their phone as a radio wave.`
        case 'fiber':
          return `The fibre carries the call as flashes of light over ${km} km, at about 200,000 km per second.`
        case 'core':
          return `The core network (${radio.core}) knows which tower the other phone is under and connects the two. In 4G and 5G the voice travels as internet packets (VoLTE, VoNR).`
        case 'demodulator':
          return `The demodulator measures the amplitude and phase of each symbol and turns them back into bits (${radio.modulation}).`
        case 'dac':
          return 'The DAC turns the numbers back into a smoothly changing voltage.'
        case 'speaker':
          return 'The speaker turns the voltage into moving air: the other person hears your voice. Their reply comes back the same way, in the other direction.'
      }
    },
    problem: (p, name) => {
      switch (p.code) {
        case 'noMic':
          return 'There is no microphone: every call starts with one.'
        case 'wrongInput':
          return p.wants.length
            ? `The ${name(p.kind)} needs ${p.wants.map((f) => forms[f]).join(' or ')} but gets ${forms[p.got]}. Something that turns one into the other is missing before it.`
            : `Nothing can go into the ${name(p.kind)}: it is where a call starts.`
        case 'off':
          return `The ${name(p.kind)} is switched off or cut: the signal stops here.`
        case 'deadEnd':
          return `The signal leaves the ${name(p.kind)} as ${forms[p.form]} but goes nowhere. Wire it to the next part.`
        case 'loop':
          return 'The wires go round in a circle and never reach a speaker.'
        case 'noSignal':
          return `Too weak: ${round(p.dbm)} dBm arrives after ${p.km} km, but at least ${round(p.need)} dBm is needed. Come closer, remove walls, add an amplifier or use a lower frequency (2G reaches further than 5G).`
        case 'noCore':
          return 'Two towers cannot connect a call on their own: the core network has to find the other phone and join the two. Put the core network between them.'
        case 'longLine':
          return `${p.km} km of copper is too long: the voice fades away. Real lines stay under about 8 km; longer distances use fibre.`
      }
    },
    note: (n) => {
      switch (n.code) {
        case 'noCodec':
          return 'No voice codec: the voice takes 64 kbit/s instead of about 12, so a tower can carry about five times fewer calls.'
        case 'weak':
          return `Weak signal (${round(n.dbm)} dBm): the voice may break up.`
        case 'noAmp':
          return 'No power amplifier before the sending antenna: it is only heard very close by.'
        case 'noLna':
          return 'No amplifier after the receiving antenna: faint signals get lost in the noise.'
      }
    },
    signal: (dbm, bars) => `${round(dbm)} dBm · ${bars}/4`,
    length: 'Length',
    working: 'En fonctionnement',
    remove: 'Supprimer le composant',
    takesGives: 'Entrée → sortie',
    trayHint: 'Ajoutez un composant, puis faites glisser un fil depuis le point à droite vers le point à gauche du composant suivant.',
    connectHint: 'Sélectionnez un fil ou un composant, puis appuyez sur Suppr pour le retirer.',
  },

  scope: {
    scheme: 'Modulation',
    schemes: {
      am: { name: 'AM', used: 'AM radio (medium wave)' },
      fm: { name: 'FM', used: 'FM radio, 1G phones, walkie-talkies' },
      ask: { name: 'ASK (on–off)', used: 'remote controls, simple sensors' },
      fsk: { name: 'FSK · GMSK', used: '2G GSM uses GMSK, a smooth kind of FSK' },
      bpsk: { name: 'BPSK', used: 'GPS, links to space probes' },
      qpsk: { name: 'QPSK', used: '3G, and 4G/5G when the signal is weak' },
      '8psk': { name: '8PSK', used: 'EDGE: the “E” on 2G phones' },
      '16qam': { name: '16-QAM', used: 'HSPA (H), 4G' },
      '64qam': { name: '64-QAM', used: 'HSPA+ (H+), 4G, Wi-Fi' },
      '256qam': { name: '256-QAM', used: 'LTE-Advanced (4G+), 5G, Wi-Fi' },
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
    errors: (wrong, total) => `${wrong} of ${total} bits wrong`,
    bitsPerSymbol: (n) => `${n} bit${n === 1 ? '' : 's'} per symbol`,
    speed: (mbps) => `In a 20 MHz channel: about ${round(mbps)} Mbit/s`,
    analog:
      'AM and FM carry the sound wave itself, not bits: AM changes the wave’s strength, FM its frequency. Noise is simply heard as hiss.',
    tip: 'Each dot is one point the receiver can tell apart. More points means more bits per symbol and more speed, but they sit closer together, so less noise is enough to mix them up. Phones switch between them all the time as the signal changes.',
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
    bands: { low: 'Low · 700 MHz', mid: 'Mid · 3.5 GHz', high: 'mmWave · 28 GHz' },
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
      none: 'No tower is close enough',
      G: 'GPRS: 2G data, about 40 kbit/s',
      E: 'EDGE: faster 2G (8PSK), about 200 kbit/s',
      '3G': 'UMTS: plain 3G, about 384 kbit/s',
      H: 'HSPA: faster 3G, up to 14 Mbit/s',
      'H+': 'HSPA+: the fastest 3G, up to 42 Mbit/s',
      '4G': '4G (LTE): tens of Mbit/s',
      LTE: 'LTE: the same as 4G',
      '4G+': 'LTE-Advanced: several 4G bands at once',
      'LTE+': 'LTE-Advanced: several 4G bands at once',
      '5G': '5G on a low or mid band: hundreds of Mbit/s',
      '5G+': '5G on mmWave: over 1 Gbit/s, but only up close',
    },
  },

  waves: {
    intro:
      'Every call is physics: a wave of electric and magnetic fields that travels at the speed of light, spreads out, bounces, bends and carries information. Here are the laws behind it, each with a drawing to play with.',
    why: 'Why phones care',
    cards: {
      anatomy: {
        title: 'What is a wave?',
        law: 'Wavelength, frequency, period, amplitude',
        text: 'A wave is a pattern that repeats as it travels. The frequency f is how many times it repeats each second (hertz), the period T = 1/f is how long one repeat takes, the wavelength λ is the length of one repeat and the amplitude A is how strong it is. The speed links them: v = f·λ. Raise the frequency and the wavelength gets shorter.',
        why: 'A phone radio is given a frequency, such as 1800 MHz, and everything else follows from it: the wavelength, the size of the antenna, how far the signal reaches.',
      },
      light: {
        title: 'Frequency and wavelength',
        law: 'c = f · λ',
        text: 'Radio waves travel at the speed of light, c ≈ 300,000 km per second, so a frequency fixes the wavelength: λ = c / f. A 1 MHz wave is 300 m long, 5G at 3.5 GHz about 8.6 cm, and mmWave at 28 GHz about 1 cm.',
        why: 'An antenna works best when it is about half (or a quarter) of a wavelength long. That is why AM masts are huge and a phone hides several small antennas in its frame.',
      },
      spectrum: {
        title: 'Le spectre électromagnétique',
        law: 'Photon energy E = h · f',
        text: 'Radio, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays are all the same kind of wave with different frequencies. Every telecom band sits in the radio and microwave part, and fibre optics use infrared light. Each photon carries an energy E = h·f.',
        why: 'A 5G photon has about a million times too little energy to break a chemical bond; ionising radiation only starts in the ultraviolet. The known effect of phone signals on the body is slight warming.',
      },
      em: {
        title: 'L’onde électromagnétique',
        law: 'Maxwell’s equations',
        text: 'A changing electric field makes a magnetic field, and a changing magnetic field makes an electric field (Faraday, Ampère–Maxwell). So the two keep each other going, at right angles to each other and to the direction of travel, at c = 1/√(μ₀ε₀). The direction of the electric field is the polarisation.',
        why: 'Current running up and down an antenna starts this wave, and a receiving antenna lined up with the electric field picks up the most. Towers send on two polarisations at once (±45°) to carry two streams (MIMO).',
      },
      inverse: {
        title: 'Spreading out',
        law: 'Inverse-square law · path loss · decibels',
        text: 'From a small source the power spreads over a sphere whose area grows with the square of the distance: twice as far, a quarter of the power, which is 6 dB less for every doubling. In a city, walls, trees and the ground make it fall off even faster.',
        why: 'A tower sends tens of watts and a phone may receive a ten-trillionth of a watt (−100 dBm) and still work. It is why cell size depends on frequency and why indoors is harder.',
      },
      snell: {
        title: 'Reflection and refraction',
        law: 'Snell’s law and total internal reflection',
        text: 'When a wave meets a new material, part bounces back at the same angle (reflection) and part goes in with a new direction (refraction), because its speed changes: n₁·sin θ₁ = n₂·sin θ₂. From a denser material into a lighter one, beyond the critical angle all of it bounces back: total internal reflection.',
        why: 'Optical fibre is built on it: light in the glass core keeps bouncing off the cladding for tens of kilometres. Radio reflections off buildings bring signal to streets with no view of the tower.',
      },
      diffraction: {
        title: 'Diffraction: bending around corners',
        law: 'θ ≈ λ / a',
        text: 'A wave passing an opening or an edge spreads out behind it. The longer the wavelength compared with the opening, the more it spreads; waves much shorter than the opening go almost straight, like a beam.',
        why: '900 MHz waves (33 cm) bend around buildings and hills; mmWave (1 cm) barely does, so it needs a clear line of sight and many small cells.',
      },
      interference: {
        title: 'Interference and multipath',
        law: 'Superposition',
        text: 'Where waves meet they add up. In step they make a bigger wave (constructive); half a wavelength apart they cancel (destructive). Two sources make a pattern of strong and dead spots.',
        why: 'Reflections reach a phone by many paths at once, so moving it a few centimetres can change the signal a lot (fading). 4G and 5G turn this to their advantage: MIMO sends different streams down different paths.',
      },
      doppler: {
        title: 'The Doppler effect',
        law: 'f′ = f · c / (c − v)',
        text: 'A moving source squeezes the waves ahead of it and stretches those behind: ahead the frequency is higher, behind it is lower, like the siren of a passing ambulance. The faster the source compared with the wave, the bigger the shift.',
        why: 'Radio is so fast that a car shifts it by only a few hundred hertz, but receivers still correct it; for fast trains and low-orbit satellites the shift is large and must be followed all the time.',
      },
      fourier: {
        title: 'Every signal is a sum of sines',
        law: 'Fourier series',
        text: 'Any repeating signal can be built from sine waves at whole multiples of its frequency. A sharp square wave needs many harmonics; with only a few, its edges come out rounded.',
        why: 'Sharp, fast changes need a wide bandwidth. A channel’s bandwidth limits how fast symbols can change, so wider channels (20 MHz in 4G, 100 MHz in 5G) carry more data.',
      },
      sampling: {
        title: 'Sampling and aliasing',
        law: 'The Nyquist–Shannon sampling theorem',
        text: 'To turn a wave into numbers it is measured at regular moments. Measuring at least twice per cycle of the highest frequency (f_s ≥ 2·f_max) lets it be rebuilt exactly. Slower than that, a false lower frequency appears: aliasing, like wheels that seem to turn backwards in films.',
        why: 'Telephone voice is limited to 3.4 kHz and sampled 8,000 times a second, a little over twice. That is where the classic 64 kbit/s (8,000 × 8 bits) comes from.',
      },
      shannon: {
        title: 'Channel capacity',
        law: 'The Shannon–Hartley theorem',
        text: 'The most bits per second a channel can ever carry depends only on its bandwidth B and its signal-to-noise ratio: C = B·log₂(1 + S/N). Doubling the bandwidth doubles it; a better signal adds bits per hertz only slowly.',
        why: 'That is why each generation got wider channels (200 kHz in 2G, up to 400 MHz in mmWave 5G), and why a phone near the tower, with a clean signal, can use 256-QAM.',
      },
      beam: {
        title: 'Beamforming',
        law: 'Antenna arrays',
        text: 'Several antennas sending the same wave, each slightly delayed (phase-shifted), add up strongly in one direction and cancel in others. Changing the delays steers the beam without moving anything; more antennas make a narrower, stronger beam.',
        why: '5G towers have 64 or more antennas (massive MIMO) to aim a beam at each phone, reaching further and serving several users on the same frequency at once.',
      },
    },
    labels: {
      frequency: 'Fréquence',
      amplitude: 'Amplitude',
      wavelength: 'Longueur d’onde',
      period: 'Période',
      speed: 'Débit',
      slow: 'Slowed down: on screen the wave moves 4 cm per second',
      halfWave: 'Half-wave dipole (λ/2)',
      quarterWave: 'Quarter-wave antenna (λ/4)',
      photon: 'Photon energy',
      ionising: 'Ionising',
      nonIonising: 'Non-ionising',
      electric: 'electric field',
      magnetic: 'magnetic field',
      vertical: 'Vertical polarisation',
      horizontal: 'Horizontal polarisation',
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
    refs: { field: 'A football pitch', bus: 'A bus', person: 'A person', phone: 'A phone', coin: 'A coin', grain: 'A grain of rice' },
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
      mmwave: '5G mmWave',
      fiber: 'Fibre (infrared)',
      light: 'Lumière verte',
      xray: 'Rayons X',
    },
    media: { air: 'Air', water: 'Water', glass: 'Verre', core: 'Fibre core', cladding: 'Gaine optique' },
    dopplerCases: { car: 'Car · 120 km/h · 3.5 GHz', train: 'Train · 350 km/h · 3.5 GHz', satellite: 'LEO satellite · 2 GHz' },
    db: {
      title: 'Decibels: multiplying by adding',
      rows: [
        { db: '+3 dB', text: 'twice the power' },
        { db: '+10 dB', text: 'ten times the power' },
        { db: '−20 dB', text: 'a hundredth' },
        { db: '0 dBm', text: '1 milliwatt' },
        { db: '30 dBm', text: '1 watt' },
        { db: '43 dBm', text: '20 W: one sector of a tower' },
        { db: '−100 dBm', text: '0.1 picowatt: a usable phone signal' },
      ],
    },
  },

  guide: {
    sections: { phone: 'Le téléphone fixe', gens: 'De la 1G à la 6G', icons: 'Les lettres affichées sur votre téléphone', speeds: 'Débits', terms: 'Vocabulaire essentiel' },
    phone: {
      intro: 'Long before mobiles, a phone was a microphone, an earpiece, a bell and a switch, joined to the exchange by two copper wires.',
      steps: [
        { title: 'The line', text: 'Two copper wires run from your home to the exchange. The exchange keeps 48 V DC on them, which is why a classic phone works even in a power cut.' },
        { title: 'Décroché', text: 'Lifting the handset closes a switch: about 20–40 mA flows, the exchange notices and plays a dial tone.' },
        { title: 'Numérotation', text: 'Rotary dials broke the current into pulses (3 = three clicks). Keypads send two tones per key (DTMF): one from the row, one from the column.' },
        { title: 'Switching', text: 'Operators once joined calls by hand with plugs. Then came mechanical switches, and today digital exchanges carry every call as 64 kbit/s of bits, often over fibre.' },
        { title: 'Sonnerie', text: 'To ring, the exchange sends 75–90 V AC at 20–25 Hz down the line, enough to swing the bell’s hammer.' },
        { title: 'Talking', text: 'Your voice changes the current; the earpiece at the other end turns those changes back into sound. Both directions share the same two wires.' },
      ],
      keypad: 'Clavier DTMF',
      keypadHint: 'Appuyez sur une touche pour entendre ses deux tonalités : la ligne détermine la tonalité basse et la colonne la tonalité haute.',
      tones: { dial: 'Tonalité d’invitation à numéroter', busy: 'Occupé', ringback: 'Sonnerie' },
    },
    gens: {
      '1g': {
        name: '1G · analog',
        what: 'The first mobile phones: voice only, sent as FM radio.',
        how: 'Each call got its own frequency (FDMA). Nothing was encrypted: anyone with a scanner could listen in.',
        news: 'The cellular idea itself: many small cells reusing frequencies, and handover between them.',
      },
      '2g': {
        name: '2G · GSM',
        what: 'Digital voice, SMS and the SIM card.',
        how: 'Each 200 kHz channel is cut into 8 time slots (TDMA): eight calls take turns, 0.577 ms each, so fast nobody notices.',
        news: 'Encryption, roaming, SMS. Data came later: GPRS (G) and EDGE (E), which sends 3 bits per symbol with 8PSK.',
      },
      '3g': {
        name: '3G · UMTS',
        what: 'Mobile internet and video calls.',
        how: 'Everyone sends at the same time on the same 5 MHz, each with its own code (CDMA); the receiver picks one code out of the crowd.',
        news: 'HSPA (H) and HSPA+ (H+) added 16- and 64-QAM and made 3G fast enough for apps.',
      },
      '4g': {
        name: '4G · LTE',
        what: 'Everything is internet data, even voice (VoLTE).',
        how: 'The channel is split into hundreds of narrow subcarriers (OFDMA); each user gets blocks of them for a moment. MIMO sends several streams through several antennas.',
        news: 'Up to 256-QAM, carrier aggregation (LTE+ / 4G+), HD voice.',
      },
      '5g': {
        name: '5G · NR',
        what: 'Much faster, far less delay, up to a million devices per km².',
        how: 'Flexible OFDMA, massive MIMO antennas that aim a beam at each phone, and new bands: low (far), mid (3.5 GHz) and mmWave (very fast, very short).',
        news: 'Very low latency for machines and cars, network slicing. Early 5G (NSA) still leans on a 4G anchor; standalone 5G (SA) does not.',
      },
      '6g': {
        name: '6G · coming',
        what: 'Still in research, expected around 2030.',
        how: 'Ideas being tried: terahertz frequencies, AI-run networks, radio that also senses its surroundings, satellites as part of the network.',
        news: 'Goals: up to 1 Tbit/s and less than 0.1 ms of delay.',
      },
    },
    access: {
      FDMA: 'Each user gets a frequency of their own, like lanes on a road.',
      TDMA: 'Users take turns on the same frequency, each in its own time slot.',
      CDMA: 'Everyone talks at once, each in a different code.',
      OFDMA: 'Many narrow subcarriers; each user gets blocks of frequency × time.',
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
      { icon: 'G', text: 'GPRS: 2G data, very slow (about 40 kbit/s).' },
      { icon: 'E', text: 'EDGE: faster 2G data thanks to 8PSK (about 200 kbit/s).' },
      { icon: '3G', text: 'UMTS: plain 3G (about 384 kbit/s).' },
      { icon: 'H', text: 'HSPA: faster 3G (up to 14 Mbit/s).' },
      { icon: 'H+', text: 'HSPA+: the fastest 3G (up to 42 Mbit/s).' },
      { icon: '4G / LTE', text: 'The same thing: some phones say 4G, others LTE.' },
      { icon: '4G+ / LTE+', text: 'LTE-Advanced: several 4G channels at once (carrier aggregation).' },
      { icon: '5GE', text: 'A marketing name for LTE-Advanced. It is not 5G.' },
      { icon: '5G', text: '5G on a low or mid band.' },
      { icon: '5G+ · 5G UW', text: '5G on mmWave or a wide mid band: the fastest, shortest range.' },
      { icon: 'VoLTE · HD', text: 'Your calls go over 4G as data, in HD sound.' },
      { icon: 'R', text: 'Roaming: you are on another operator’s network.' },
      { icon: 'SOS', text: 'Only emergency calls: your operator is not in range, but another is.' },
    ],
    speedsHint: 'Typical real download speed of each generation, and how long a 5 MB song takes.',
    song: (time) => `5 MB song: ${time}`,
    terms: [
      { term: 'SIM', text: 'A tiny smart card with your subscriber identity (IMSI) and a secret key; the network uses them to check it is really you.' },
      { term: 'Base station', text: 'The radio equipment of a tower: BTS (2G), NodeB (3G), eNodeB (4G), gNodeB (5G).' },
      { term: 'Cell', text: 'The area one antenna of a tower serves. Many cells side by side make the network: that is why it is called cellular.' },
      { term: 'Handover', text: 'Passing a call from one cell to the next while you move, without dropping it.' },
      { term: 'Backhaul', text: 'The link from a tower to the operator’s network: fibre, or a microwave radio dish.' },
      { term: 'Core network', text: 'The operator’s brain: checks SIMs, knows where phones are, connects calls and the internet.' },
      { term: 'Spectre', text: 'The radio frequencies an operator is licensed to use, such as 900 MHz or 3.5 GHz.' },
      { term: 'Bande passante', text: 'How wide a channel is: 200 kHz in GSM, 20 MHz in LTE, up to 100 MHz in 5G. Wider carries more.' },
      { term: 'dBm', text: 'Power on a logarithmic scale: 0 dBm is 1 mW, and every −10 dBm is ten times weaker. Phones still work at about −110 dBm.' },
      { term: 'Latency', text: 'The time for data to go and come back. It matters for calls, games and remote control.' },
      { term: 'Modulation', text: 'Writing bits onto a radio wave by changing its amplitude, frequency or phase.' },
      { term: 'MIMO', text: 'Several antennas on both ends send several streams at once in the same channel.' },
      { term: 'Beamforming', text: 'Many small antennas working together aim the signal at one phone like a torch.' },
      { term: 'Carrier aggregation', text: 'Using several channels at once for one phone: LTE+ / 4G+.' },
      { term: 'VoLTE · VoNR', text: 'Phone calls carried as internet packets over 4G or 5G, with clearer sound.' },
      { term: 'Fibre optics', text: 'Glass threads carrying flashes of light; the light stays inside by total internal reflection.' },
      { term: 'Satellite', text: 'A relay in orbit. Geostationary ones are 36,000 km up (about a quarter of a second each way); low-orbit ones are much closer and faster.' },
    ],
    model: 'Ranges, strengths and speeds here come from a simplified model: they show how things behave, not exact real-world figures.',
  },
}
