// Single source of truth for every app shown on the site.
// `device` picks the landing-page preview frame: 'mac' | 'ipad' | 'ios'.
// `group` drives the category filter chips on the home page.
export const apps = [
  {
    slug: 'ephemeris-sky',
    name: 'Ephemeris Sky',
    category: 'Sky & science',
    group: 'science',
    accent: '#a78bfa',
    device: 'mac',
    platforms: 'iPhone, iPad, Mac & Apple Watch',
    icloud: true,        // saved charts sync via the user's own iCloud — keep privacy copy precise
    appStoreId: '6782659268',
    icon: 'ephemeris_sky/icon.png',
    screenshot: 'ephemeris_sky/screenshot.png',
    // The App Store promise line, shown first on the app page (#247). Only claims verified in the app's code.
    promise: 'Pay once. No subscription. No account. Works offline.',
    tagline: 'The sky, computed for any moment.',
    short: 'Natal charts, transits, synastry, progressions and returns — computed on your device.',
    blurb: 'Turn any moment into a precise picture of the solar system. Ephemeris Sky computes real geocentric planetary positions, the aspects between them, and a live chart wheel for any date and time. Enter a birth place from 70,000 towns, each with its own time zone and its historical clock rules, save the natal chart and read today’s sky against it. Compare two charts with synastry that ranks every contact, or put progressions, a return or another chart on the outer ring. Lunar nodes, Part of Fortune, Vertex, Lilith, Chiron and declination are there, with essential dignities and your own orbs. Choose from six house systems — Placidus, Koch, Whole Sign and three more — and follow a timeline of stations, ingresses, lunations and synodic events.',
    features: [
      'Natal charts from 70,000 towns with their time zones, saved in your own iCloud',
      'Transits, synastry, composite, progressions, solar and lunar returns',
      'Lunar nodes, Part of Fortune, Vertex, Lilith, Chiron, declination',
      'Astrocartography map, Moon calendar with eclipses, event timeline'
    ]
  },
  {
    slug: 'overtone-lab',
    name: 'Overtone Lab',
    category: 'Creative tools',
    group: 'tools',
    accent: '#8b7cff',
    device: 'mac',
    platforms: 'iPhone, iPad, Mac & Apple Watch',
    appStoreId: '6787524729',
    icon: 'overtonelab/icon.png',
    screenshot: 'overtonelab/screenshot.png',
    // The App Store promise line, shown first on the app page (#247). Only claims verified in the app's code.
    promise: 'Pay once. No subscription. No account. Works offline.',
    tagline: 'Measure the room. Trust the number.',
    short: 'Seven live audio meters and 26 exact calculators for audio engineers, musicians and instrument builders.',
    blurb: 'Overtone Lab measures and calculates sound. Seven live meters run on the microphone: an SPL meter with A, C and Z weighting, Leq and L10 / L50 / L90; a spectrum analyzer with octave and 1/3-octave RTA, FFT and spectrogram; an RT60 meter that reads reverberation time in octave or 1/3-octave bands from a clap, a sweep or an impulse response file; a chromatic tuner and a drum tuner; frequency response with THD; and delay and polarity. The Bench shows level, spectrum, EBU R128 short-term loudness with true peak, and the tuner on one screen. Load the correction file of your microphone; every reading says how far to trust it, and a meter shows no number when it cannot measure. Alongside them are 26 reference-validated calculators, from Sabine reverberation and room modes to crossovers, SMPTE timecode, string tension and Thiele-Small boxes, in metric or US units, also on Apple Watch.',
    features: [
      'SPL meter, 1/3-octave RTA and spectrogram, RT60 from a clap, a sweep or a file',
      'EBU R128 loudness (LUFS) with true peak to ITU-R BS.1770',
      'Chromatic and drum tuners, frequency response with THD',
      '26 reference-validated calculators, metric or US units · also on Apple Watch'
    ]
  },
  {
    slug: 'indox-text',
    name: 'Indox Text',
    category: 'AI & utilities',
    group: 'ai',
    accent: '#4f8dff',
    device: 'ios',
    platforms: 'iPhone, iPad, Mac & Safari',
    appStoreId: '1603883417',
    icon: 'indoxtext/icon.jpg',
    screenshot: 'indoxtext/screenshot.png',
    promise: 'Pay once. No subscription. No account. Works offline.',
    tagline: 'The most important sentences, word for word.',
    short: 'Shortens a long English text to its most important sentences, on your device.',
    blurb: 'Indox Text shortens a long English text to its most important sentences. Every sentence in the summary is word for word from your text: nothing is rewritten and nothing is invented. Paste or type text, open a PDF, Word, RTF or plain text file, or use the Safari extension on the page you are reading. Choose Short, Medium or Long, share the result, and find earlier summaries again in the History. Everything runs on your iPhone, iPad or Mac; your texts, files and web pages are never uploaded.',
    features: [
      'Short, Medium or Long, every sentence word for word',
      'PDF, Word (.docx), RTF and plain text files',
      'Safari extension: the whole article, or only the part you select',
      'History on your device, which you can turn off or delete'
    ]
  },
  {
    slug: 'typing-mill',
    name: 'Typing Mill',
    category: 'Games',
    group: 'games',
    accent: '#35c9c0',
    device: 'ipad',
    icloud: true,        // progress syncs via the player's own private iCloud (CloudKit private database)
    privacy: {
      points: ['Plays offline, on your device', 'No account, analytics or ads', 'Progress in your own private iCloud'],
      line: 'No account, no analytics, no ads. Typing Mill keeps your progress on your device and syncs it through your own private iCloud (Apple\'s CloudKit private database) — nothing is sent to us.',
      offline: 'Yes. Every world, Zen and the whole campaign work with no internet connection. Your progress syncs through your own private iCloud whenever a connection is available.',
      data: 'None. There is no account, no analytics, no tracking and no ads, and nothing is sent to us. Your progress (stars per level, best Zen speeds, the world you chose) is saved on your device and synced through your own private iCloud, in Apple\'s CloudKit private database, which only your Apple Account can read.',
    },
    appStoreId: '1631148042',
    icon: 'typingmill/icon.png',
    screenshot: 'typingmill/screenshot.png',
    tagline: 'Learn to type in worlds that come alive as you type.',
    short: 'Typing practice as a game — three worlds that react to every key, an 80-level campaign with up to three stars per level, and Zen for typing freely.',
    blurb: 'Typing Mill turns typing practice into a game. Three worlds react to every key you press: Sky, above the clouds, where birds slow down and bank around the letter you just typed; Lagoon, a meadow with a windmill and a flock of sheep; and Reef, coral and fish that swim around each key you finish. Every world has Zen, where real English words keep coming and your best speed is kept, and a campaign. Across the three worlds there are 80 levels in 16 chapters, from your first home-row keys, F and J, to full sentences; each level has a speed goal and an accuracy goal and earns up to three stars. The on-screen keyboard lights the next key, and a pair of hands shows which finger presses it; on Mac it follows your keyboard layout when you switch it. Words per minute and accuracy are measured on every level and every Zen run. Type on your Mac\'s keyboard, or on iPhone and iPad with the on-screen keys or a hardware keyboard. English only.',
    features: [
      'Three worlds — Sky, Lagoon and Reef — that react to every key',
      '80 campaign levels from the home row to sentences, up to three stars each',
      'Zen in every world: type freely, your best WPM is kept',
      'Hands on the on-screen keyboard show which finger presses each key',
      'WPM and accuracy every run · progress synced through your own iCloud'
    ]
  },
  {
    slug: 'golden-ratio-calculator',
    name: 'Golden Ratio Calculator',
    category: 'Creative tools',
    group: 'tools',
    accent: '#e0b24a',
    device: 'mac',
    appStoreId: '1570841203',
    icon: 'goldencalc/icon.png',
    screenshot: 'goldencalc/screenshot.png',
    // The App Store promise line, shown first on the app page (#247). Only claims verified in the app's code.
    promise: 'Pay once. No subscription. No account. Works offline.',
    tagline: 'Golden ratio math, from any part.',
    short: 'For designers, architects, woodworkers and developers: your unit, your digits, and a rectangle drawn to scale.',
    blurb: 'Enter the greater part, the lesser part or the whole, and the other two appear as you type. Type 100 as the whole and read 61.8034 and 38.1966; type 16 as the lesser part and the greater part is 25.8885, the next text size up. Work in px, pt, mm, cm or inches, or with no unit at all. In pixels you also see whole numbers that add up, in inches the nearest sixteenth. Choose 4 to 15 significant digits, tap a value to copy it, and see the golden rectangle with its spiral drawn from your lengths.',
    features: [
      'Start from the greater part, the lesser part or the whole',
      'px, pt, mm, cm or inches, and inch fractions such as 28 1/4',
      'Whole pixels that add up, and the nearest sixteenth of an inch',
      '4, 6, 8, 10 or 15 significant digits, every one of them right'
    ]
  },
  {
    slug: 'golden-ratio-calculator-lite',
    name: 'Golden Ratio Calculator Lite',
    category: 'Creative tools',
    group: 'tools',
    accent: '#f0cd6f',
    device: 'ios',
    appStoreId: '1570956847',
    icon: 'goldencalclite/icon.png',
    screenshot: 'goldencalclite/screenshot.png',
    // The App Store promise line, shown first on the app page (#247). Only claims verified in the app's code.
    promise: 'Pay once. No subscription. No account. Works offline.',
    tagline: 'One length in, two golden parts out.',
    short: 'Type a length and read its two golden-ratio parts. Tap one to copy it.',
    blurb: 'Type the whole and get its two golden-ratio parts, 61.8% and 38.2%, as you type: 1080 is 667.48 and 412.52. The unit is yours, and inches can be typed as you read them, 28 1/4 or 28.25. Tap either part to copy it. Behind the numbers the whole becomes a golden rectangle, drawn to scale with its squares, its spiral and a ruler. The formula and the rounding are on the screen, and text that is not a number gets a message, never a wrong answer.',
    features: [
      'Type one length, read its greater and lesser part',
      'Tap a part to copy it',
      'Golden rectangle and spiral drawn to scale',
      'Reads 1.5, 1,5 and inch fractions such as 28 1/4'
    ]
  },
  {
    slug: 'big-pink-cat',
    name: 'Big Pink Cat',
    platforms: 'iPhone & iPad', // App Store: iOS only (the Mac version is not published)
    category: 'Games',
    group: 'games',
    accent: '#ff5c9a',
    device: 'ipad',
    appStoreId: '6497066161',
    icon: 'bigpinkcat/icon.png',
    screenshot: 'bigpinkcat/screenshot.png',
    tagline: 'A cosmic, choose-your-path story.',
    short: 'Meet the mysterious Pink Cat and uncover the secrets of the universe.',
    blurb: 'Embark on a cosmic visual adventure with Big Pink Cat. Meet the mysterious Pink Cat and uncover the secrets of the universe through an interactive story. Choose your path, shape your destiny, and discover what awaits among the stars.',
    features: [
      'Interactive, branching story',
      'Choose your path and shape your destiny',
      'Uncover secrets among the stars'
    ]
  },
  {
    slug: 'skyscraper-frog',
    name: 'Skyscraper Frog',
    category: 'Games',
    group: 'games',
    accent: '#5ad16a',
    device: 'mac',
    appStoreId: '1563057204',
    icon: 'froggo/icon.png',
    screenshot: 'froggo/screenshot.png',
    tagline: '8-bit leaping across the rooftops.',
    short: 'Pull back, let go and land on the next roof. A free 8-bit arcade game.',
    blurb: 'Pull back, aim and let go: Freddy the frog leaps from rooftop to rooftop, high above the city. A short pull is a hop, a long pull is a leap. Catch a fly in mid-air and the next jump is half as strong again. After 30 roofs the gaps grow wider and the roofs narrower. Your best score unlocks five costumes: bee, dart frog, ninja, movie star and king. The game is free, without ads; five special looks — pirate, wizard, skeleton, astronaut and robot — can be tried on and bought together. On a Mac, play with the mouse, the trackpad or the arrow keys and Space.',
    features: [
      'One gesture: pull back, aim, let go',
      'Catch a fly for a stronger jump; the city gets harder after 30 roofs',
      'Five costumes to unlock with your best score, five special looks to buy together',
      'Free, no ads, no account, works offline · keyboard play on Mac'
    ]
  },
  {
    slug: 'monstro-shooter',
    name: 'Monstro Shooter',
    category: 'Games',
    group: 'games',
    accent: '#ff6b3d',
    device: 'mac',
    appStoreId: '6752858611',
    icon: 'monstro_shooter/icon.png',
    screenshot: 'monstro_shooter/screenshot.png',
    tagline: 'Clear Mars, one map at a time.',
    short: 'A top-down arcade shooter on Mars: 57 maps, 16 kinds of monsters, seven weapons. Free.',
    blurb: 'Drop onto Mars and clear 57 maps of alien monsters: bugs, walkers and flyers. Earn credits, level up and buy better weapons and armor in the market. Play with touch, a keyboard and mouse, or a game controller.',
    playerCard: true,    // a player card in the PUBLIC iCloud database: never claim "no data collection" or "fully offline"
    privacy: {
      line: 'No account of ours, no tracking, no ads. If you are signed in to Game Center, the game publishes a player card that your friends can see; the privacy section on the home page says what it holds.',
      points: ['Rounds need no connection', 'No ads, no tracking', 'No subscription'],
      claim: 'Free, no ads, rounds need no connection.',
    },
    features: [
      '57 maps at five drop points on Mars',
      '16 kinds of monsters: bugs, walkers and flyers',
      'Seven weapons, six suits of armor, eight boosters and six masks',
      'Touch, keyboard and mouse, or a game controller',
      '39 achievements that pay crystals and boosters',
      'Game Center friends in the lobby, progress in your own iCloud',
      '18 languages'
    ]
  },
  {
    slug: 'kerf-calc',
    name: 'Kerf Calc',
    category: 'Construction',
    group: 'work',
    accent: '#c9e34a',
    device: 'ios',
    platforms: 'iPhone, iPad, Mac & Apple Watch',
    appStoreId: '6788179502',
    icon: 'kerfcalc/icon.png',
    screenshot: 'kerfcalc/screenshot.png',
    promise: 'Pay once. No subscription. No account. Works offline.',
    tagline: 'The field calculator that shows its work.',
    short: 'Feet-inch-fraction math plus 22 trade calculators, each with its formula and source.',
    blurb: 'A construction calculator for contractors, carpenters, framers, concrete crews and plumbers on US job sites. Enter dimensions the way you read them off the tape, then run rafters, stairs checked against IRC 2021, IRC 2024 or the IBC, studs and joists, concrete, rebar, roofing, masonry and pipe offsets. Every calculator shows its formula, a worked example and its source. Save results to a cut list, set quantities and check off what is done. In English and Spanish, and all 22 calculators are on Apple Watch too, in a shorter form.',
    features: [
      'Feet-inch-fraction math, read to 1/8, 1/16 or 1/32',
      'Framing: rafters, studs and joists, stairs checked against the IRC or IBC',
      'Concrete, rebar, masonry, roofing, drywall, lumber and pipe',
      'Cut list with quantities · Sunlight mode, black on white'
    ]
  },
  {
    slug: 'truecourse-e6b',
    name: 'TrueCourse E6B',
    category: 'Sky & science',
    group: 'science',
    accent: '#2fd4e8',
    device: 'ios',
    platforms: 'iPhone, iPad, Mac & Apple Watch',
    appStoreId: '6788926819',
    icon: 'truecourse/icon.png',
    screenshot: 'truecourse/screenshot.png',
    promise: 'Pay once. No subscription. No account. Works offline.',
    tagline: 'The E6B you can trust on a checkride.',
    short: 'Wind triangle, true airspeed, density altitude, fuel, and weight & balance for your own aircraft.',
    blurb: 'An E6B flight computer for student pilots, private pilots and flight instructors. Nine tools: wind triangle with true and magnetic heading, true airspeed with compressibility, density and pressure altitude, nav log, fuel with your reserve, climb and descent, weight and balance, conversions and a Zulu clock. Enter your own aircraft from its papers, with loading stations, maximum weights and CG envelope, and takeoff and zero fuel are both checked and drawn on the chart. Each tool shows its formula and where it comes from: the FAA handbooks (FAA-H-8083) and the ICAO Standard Atmosphere.',
    features: [
      'Wind triangle — true and magnetic heading, groundspeed, crosswind in gusts',
      'True airspeed, Mach, density, pressure & true altitude',
      'Weight & balance for your own aircraft, with takeoff and zero fuel on the CG chart',
      'Nav log, fuel, climb and descent · red night lighting, works offline'
    ]
  },
  {
    slug: 'earth-around',
    name: 'Earth Around',
    category: 'Sky & science',
    group: 'science',
    accent: '#4df0a0',
    device: 'ios',
    platforms: 'iPhone, iPad, Mac & Apple Watch',
    live: true,           // shows live public data — never claim it works fully offline
    liveSource: 'NOAA, GFZ and NASA',
    appStoreId: '6794748918',
    icon: 'eartharound/icon.png',
    screenshot: 'eartharound/screenshot.png',
    tagline: 'The Sun and the Earth, live in 3D.',
    short: 'Is there a geomagnetic storm right now, and how far will the aurora reach? The answer in plain words, then every number behind it.',
    blurb: 'Earth Around shows space weather as it happens. A full-screen 3D scene draws the Sun with its flares at their active regions, sunspots, corona and outgoing clouds of plasma (CMEs), and the Earth with the solar wind at its measured speed and density, the magnetic shield it presses on, the radiation belts and the aurora ovals in both hemispheres, sized for the current Kp. A glass panel answers first, in plain words: the storm level on the NOAA scales, a flare’s class and what it does to radio. Pull it up to its third size for the numbers: GFZ’s Hp30 at 30-minute resolution, planetary Kp with NOAA’s 3-day forecast, GOES X-ray flux, Bz and Bt, density and dynamic pressure. Pick one of 77 cities, type coordinates or tap a place on the globe to see NOAA’s aurora chance there; the app does not ask for your location. A timeline replays the past week and runs on into the forecast. On iPhone, iPad, Mac and Apple Watch, with widgets and watch complications.',
    features: [
      'Storm level now on the NOAA G · R · S scales, in plain words',
      'A live 3D Sun and Earth: flares, CMEs, solar wind, aurora ovals',
      'Aurora chance and alert for a place you choose, without your location',
      'Hp30 every 30 minutes, Kp with the 3-day forecast, X-ray flux, Bz · replay of the past week'
    ]
  },
  {
    slug: 'marine-nav',
    name: 'Marine Nav',
    category: 'Sky & science',
    group: 'science',
    accent: '#2e9fe0',
    device: 'ios',
    platforms: 'iPhone, iPad, Mac & Apple Watch',
    appStoreId: '6795571481',
    icon: 'marinenav/icon.png',
    screenshot: 'marinenav/screenshot.png',
    // The App Store promise line, shown first on the app page (#247). Only claims verified in the app's code.
    promise: 'Pay once. No subscription. No account. Works offline.',
    tagline: 'Celestial navigation, tides and currents.',
    short: 'Sight reduction with a built-in nautical almanac, tide and current predictions, and declination, with no signal.',
    blurb: 'A celestial navigation, tide and current app for sailors, boaters, anglers and surfers. It works the whole sight form from sextant altitude to the intercept, with a built-in nautical almanac for 2024 to 2036, and gives a fix from two or more lines or a running fix. It predicts 46 tide stations and 101 current stations on US coasts, including slack water, reads magnetic declination from the World Magnetic Model for the date you choose, and solves great circle, rhumb line and passage time. Everything is worked out on your device, with no signal needed.',
    features: [
      'Sight reduction with a built-in almanac: Sun, Moon, four planets, 57 stars and Polaris',
      '46 tide stations and 101 current stations, with slack water',
      'Magnetic declination for any date, true to magnetic and back',
      'Great circle, rhumb line and passage time · red night mode'
    ]
  },
  {
    slug: 'par',
    name: 'Par',
    category: 'Finance',
    group: 'work',
    accent: '#ffa01e',
    device: 'ios',
    appStoreId: '6795570043',
    icon: 'par/icon.png',
    screenshot: 'par/screenshot.png',
    promise: 'Pay once. No subscription. No account. Works offline.',
    tagline: 'The financial calculator that cites its sources.',
    short: 'Ten tools — time value of money, bonds, amortization, cash flow and more.',
    blurb: 'A loan and financial calculator for loan officers, real estate and finance professionals, accountants and students. Ten tools cover time value of money, amortization, cash flow, bonds, APR, depreciation, dates, percent, statistics and real estate, each with a chart. Add any answer to the tape: a document whose lines you can name, save, reopen, print or export, with lines from the same tool side by side. Par names the source or the definition behind each answer, so a number can be checked rather than taken on trust.',
    features: [
      'Ten tools: TVM, amortization, bonds, cash flow, depreciation & more',
      'Names its sources: US Treasury, CFPB Reg Z & DD, IRS, NIST',
      'A tape you can name, save, print or export, and compare line by line',
      'Amortization with extra payments, property tax and insurance'
    ]
  },
  {
    slug: 'storypole',
    name: 'Storypole',
    category: 'Construction',
    group: 'work',
    accent: '#d9431c',
    device: 'ios',
    platforms: 'iPhone, iPad, Mac & Apple Watch',
    appStoreId: '6796056413',
    icon: 'storypole/icon.png',
    screenshot: 'storypole/screenshot.png',
    promise: 'Pay once. No subscription. No account. Works offline.',
    tagline: 'Tape math, stairs and layout, on site.',
    short: 'Feet-inch-fraction math on a blade you can drag, with 17 tools for stairs, layout, takeoff, roofs and lumber.',
    blurb: 'A feet-inch-fraction calculator for carpenters, framers, woodworkers and serious DIYers. The answer sits on a tape blade you can drag, in exact fractions down to 1/64. Type the total rise of a stair and get risers, treads, total run, stringer length and the marks along the stringer, checked against IRC R311.7. Lay out equal spacing and on-center marks with the end stud counted, cut rafters with ridge and overhang, solve miters for any corner, take off concrete in cubic yards or bags, and look up board feet and dressed lumber sizes. Each tool draws the job from your numbers, and everything runs on your device — including on your wrist, right at the wall.',
    features: [
      'Exact feet-inch-fraction math on a draggable tape blade',
      'Stairs: risers, treads and stringer marks, checked against IRC R311.7',
      'Equal spacing and on-center marks, rafters, miters and crown',
      'Concrete, board feet, wire gauge · seven tools on Apple Watch'
    ]
  },
  {
    slug: 'aircore',
    name: 'AirCore',
    category: 'HVAC',
    group: 'work',
    accent: '#1e90d6',
    device: 'ios',
    platforms: 'iPhone, iPad, Mac & Apple Watch',
    appStoreId: '6799999307',
    icon: 'aircore/icon.png',
    screenshot: 'aircore/screenshot.png',
    // The App Store promise line, shown first on the app page (#247). Only claims verified in the app's code.
    promise: 'Pay once. No subscription. No account. Works offline.',
    tagline: 'The offline air-side HVAC calculator.',
    short: 'Psychrometrics, duct, fan and pipe in one app — corrected for your site elevation, not sea level.',
    blurb: 'The air-side calculator for HVAC technicians, designers and contractors. Enter any two of dry bulb, wet bulb, dew point, relative humidity, humidity ratio, enthalpy or specific volume and AirCore solves the rest, putting the point on a real psychrometric chart — type a value and the point moves, drag the point and the values follow. Site elevation sits in the toolbar of every air-side tool and every air-side number is corrected to it, or type the pressure from your own barometer. Duct sizing shows the next size made, round and rectangular, and checks the duct that is already there. Save readings from any tool under a job and share it as a PDF report. Imperial and metric switch freely without re-rounding, and the physics lives in independently tested modules checked against published reference data.',
    features: [
      'Any two knowns solve the whole air state, plotted on a real chart',
      'Corrected for your site elevation — see what the altitude costs',
      'Duct, flexible duct, fan laws by VFD frequency, and pipe in copper, steel and PEX',
      'Jobs: save readings with place and notes, share a PDF report'
    ]
  }
]

// The app spotlighted in the home hero's "Featured" card.
export const featuredSlug = 'ephemeris-sky'

// Per-app page facts, checked against each app's own App Store listing (iTunes lookup, 2026-11-29):
//   storeName   — the exact App Store name, so a search for it finds this page (<title>, H1, schema).
//   title       — the page <title>, phrased the way people search; it starts with the store name.
//   appCategory — schema.org applicationCategory, from the listing's primary category.
//   updated     — the day this app's page last really changed: its sitemap <lastmod>.
//   related     — the apps shown under "Related apps", most related first.
const META = {
  'ephemeris-sky': { storeName: 'Ephemeris Sky: Astrology Chart', title: 'Ephemeris Sky: Astrology Chart – natal chart, transits and synastry calculator', appCategory: 'LifestyleApplication', updated: '2027-01-01', related: ['earth-around', 'marine-nav', 'golden-ratio-calculator'] },
  'overtone-lab': { storeName: 'Overtone Lab: Acoustics & RT60', title: 'Overtone Lab: Acoustics & RT60 – SPL meter, RTA and RT60 app for iPhone & Mac', appCategory: 'MultimediaApplication', updated: '2027-01-01', related: ['golden-ratio-calculator', 'aircore', 'kerf-calc'] },
  'indox-text': { storeName: 'Indox Text', title: 'Indox Text – summarize articles and PDFs on-device, offline, on iPhone, iPad & Mac', appCategory: 'UtilitiesApplication', updated: '2027-01-01', related: ['typing-mill', 'par'] },
  'typing-mill': { storeName: 'Typing Mill: Type Tutor', title: 'Typing Mill: Type Tutor – touch typing game for Mac, iPad and iPhone', appCategory: 'EducationalApplication', updated: '2026-11-29', related: ['indox-text', 'skyscraper-frog', 'monstro-shooter'] },
  'golden-ratio-calculator': { storeName: 'Golden Ratio Tech Calculator', title: 'Golden Ratio Tech Calculator – golden ratio calculator for designers, iPhone, iPad & Mac', appCategory: 'EducationalApplication', updated: '2027-01-01', related: ['golden-ratio-calculator-lite', 'kerf-calc', 'overtone-lab'] },
  'golden-ratio-calculator-lite': { storeName: 'Golden Ratio Calculator Lite', title: 'Golden Ratio Calculator Lite – quick golden ratio calculator for iPhone, iPad & Mac', appCategory: 'EducationalApplication', updated: '2027-01-01', related: ['golden-ratio-calculator', 'kerf-calc'] },
  'big-pink-cat': { storeName: 'Big Pink Cat', title: 'Big Pink Cat – interactive choose-your-path space story for iPhone and iPad', appCategory: 'GameApplication', updated: '2026-11-29', related: ['skyscraper-frog', 'monstro-shooter', 'typing-mill'] },
  'skyscraper-frog': { storeName: 'Skyscraper Frog', title: 'Skyscraper Frog – 8-bit rooftop jumping game for iPhone, iPad and Mac', appCategory: 'GameApplication', updated: '2027-01-01', related: ['monstro-shooter', 'big-pink-cat', 'typing-mill'] },
  'monstro-shooter': { storeName: 'Monstro Shooter', title: 'Monstro Shooter – top-down arcade shooter on Mars for iPhone, iPad and Mac', appCategory: 'GameApplication', updated: '2027-01-01', related: ['skyscraper-frog', 'big-pink-cat', 'typing-mill'] },
  'kerf-calc': { storeName: 'Kerf Construction Calculator', title: 'Kerf Construction Calculator – offline feet-inch-fraction calculator, iPhone, iPad & Mac', appCategory: 'UtilitiesApplication', updated: '2027-01-01', related: ['storypole', 'aircore', 'par'] },
  'truecourse-e6b': { storeName: 'TrueCourse E6B Flight Computer', title: 'TrueCourse E6B Flight Computer – wind triangle, density altitude and W&B app', appCategory: 'UtilitiesApplication', updated: '2027-01-01', related: ['marine-nav', 'earth-around', 'aircore'] },
  'earth-around': { storeName: 'Earth Around: Space Weather', title: 'Earth Around: Space Weather – Kp index, aurora oval, solar wind and flares, live', appCategory: 'ReferenceApplication', updated: '2027-01-01', related: ['ephemeris-sky', 'marine-nav', 'truecourse-e6b'] },
  'marine-nav': { storeName: 'Marine Nav: Tides & Currents', title: 'Marine Nav: Tides & Currents – offline tide and current predictions app', appCategory: 'UtilitiesApplication', updated: '2027-01-01', related: ['truecourse-e6b', 'earth-around', 'ephemeris-sky'] },
  par: { storeName: 'Par: Loan Financial Calculator', title: 'Par: Loan Financial Calculator – offline TVM, amortization and bond calculator', appCategory: 'FinanceApplication', updated: '2027-01-01', related: ['kerf-calc', 'aircore', 'storypole'] },
  storypole: { storeName: 'Storypole Feet Inch Calculator', title: 'Storypole Feet Inch Calculator – tape math, stud layout and board feet, offline', appCategory: 'UtilitiesApplication', updated: '2027-01-01', related: ['kerf-calc', 'aircore', 'par'] },
  aircore: { storeName: 'AirCore: HVAC Calculator', title: 'AirCore: HVAC Calculator – psychrometric chart, duct, fan and pipe sizing, offline', appCategory: 'UtilitiesApplication', updated: '2027-01-01', related: ['kerf-calc', 'storypole', 'overtone-lab'] },
}
apps.forEach((a) => Object.assign(a, META[a.slug]))

// Buyer questions, shown first in each app page's FAQ. Every answer restates the app's App Store
// listing (2026-11-29) or its source: no app on the site has a subscription or ads; only Skyscraper Frog and Monstro Shooter have an in-app purchase (1 January 2027).
const once = (name, also = '') => ({ q: `Is ${name} a one-time purchase?`, a: `Yes. You buy ${name} once on the App Store and keep it: there is no subscription, no in-app purchase and no advertising${also}.` })
const KERF_VS_STORYPOLE = 'Both are offline feet-inch-fraction calculators for iPhone, iPad, Mac and Apple Watch, and they overlap on tape math, roof pitch, board feet and concrete. Kerf Construction Calculator (Kerf Calc) is the wider field calculator: rafters including hip, valley and jack, stairs checked against IRC/IBC limits, concrete in yards, bags and trucks, rebar, pipe offsets and drainage grade, roofing, drywall and masonry, each showing its formula and the code it cites. Storypole Feet Inch Calculator is built around a tape blade you can drag, with exact-fraction math and layout: the full list of marks for equal spacing and 16", 19.2" or 24" on center, plus dressed lumber sizes and wire gauge. Framing to code and estimating materials: Kerf. Pulling marks and doing tape math at the wall: Storypole.'
const BUYER = {
  'ephemeris-sky': [
    once('Ephemeris Sky', '. One purchase covers iPhone, iPad, Mac and Apple Watch'),
    { q: 'Does Ephemeris Sky work offline, and where are my charts kept?', a: 'Yes, it works offline: every position, aspect and house is computed on your device. Charts you save sync through your own private iCloud; nothing is sent to us, and there is no account.' },
  ],
  'overtone-lab': [
    once('Overtone Lab', '. One purchase covers iPhone, iPad, Mac and Apple Watch'),
    { q: 'Can Overtone Lab measure RT60 without a loudspeaker?', a: 'Yes. The RT60 Meter measures reverberation per octave band from a hand clap as well as from a sweep or interrupted noise played through a speaker, and reports EDT, T20 and T30. One clap at one spot is a quick check; ISO 3382-2 grades need several source and microphone positions.' },
    { q: 'Does Overtone Lab need an internet connection?', a: 'No. The meters read the microphone and the calculators compute on the device, with no account and no network.' },
  ],
  'indox-text': [
    once('Indox Text', '. One purchase covers iPhone, iPad and Mac'),
    { q: 'Does Indox Text upload what I summarize?', a: 'No. Summaries are computed on your device\'s CPU and Neural Engine, so it works offline and the text never goes to a server. There is no account.' },
    { q: 'What can Indox Text summarize?', a: 'English text you paste or type, a PDF, Word (.docx), RTF or plain text file, and, through its Safari extension, the web page you are reading or the part of it you select. A scanned PDF is a picture of text and needs text recognition first; the app tells you when a file has no text.' },
  ],
  'typing-mill': [
    once('Typing Mill', '. One purchase covers iPhone, iPad and Mac'),
    { q: 'Does Typing Mill work offline?', a: 'Yes. Every world, Zen and the whole campaign work with no internet connection. Your progress syncs through your own private iCloud whenever a connection is available, and nothing is sent to us.' },
  ],
  'golden-ratio-calculator': [
    { q: 'Golden Ratio Tech Calculator or Golden Ratio Calculator Lite: which do I need?', a: 'Golden Ratio Tech Calculator solves from any one of the three values (the lesser part, the greater part or the whole), works in px, pt, mm, cm or inches with 4 to 15 significant digits, and keeps the golden-ratio constants ready to copy. Golden Ratio Calculator Lite takes a whole and gives its two golden parts with up to 2 decimals, and nothing more.', href: '/golden-ratio-calculator-lite/', link: 'Golden Ratio Calculator Lite' },
    once('Golden Ratio Tech Calculator', '. One purchase covers iPhone, iPad and Mac'),
  ],
  'golden-ratio-calculator-lite': [
    { q: 'Golden Ratio Calculator Lite or Golden Ratio Tech Calculator: which do I need?', a: 'Lite takes a whole and gives its golden parts, the quickest way to split one length. Golden Ratio Tech Calculator also solves from the lesser or the greater part, has units and a choice of digits, and keeps the constants ready to copy.', href: '/golden-ratio-calculator/', link: 'Golden Ratio Tech Calculator' },
    once('Golden Ratio Calculator Lite', '. One purchase covers iPhone, iPad and Mac'),
  ],
  'big-pink-cat': [
    { q: 'What kind of game is Big Pink Cat?', a: 'An interactive story: you meet the Pink Cat and choose your path through a cosmic adventure, and your choices shape where the story goes.' },
    { q: 'Does Big Pink Cat have in-app purchases or ads?', a: 'No. There are no in-app purchases and no ads, and no account to create. It is on iPhone and iPad.' },
  ],
  'skyscraper-frog': [
    { q: 'What kind of game is Skyscraper Frog?', a: 'An 8-bit arcade game: you pull back, aim and let go, and Freddy the frog leaps to the next roof. Your score is the number of roofs behind you. A fly caught in mid-air makes the next jump stronger, and after 30 roofs the city gets harder.' },
    { q: 'Is Skyscraper Frog free?', a: 'Yes, on iPhone, iPad and Mac, with no advertising, no subscription and no account. One purchase is optional: five special looks for the frog, sold together. They change only how the frog looks.' },
    { q: 'Can I play Skyscraper Frog with the keyboard?', a: 'Yes, on a Mac: the arrow keys aim, Space jumps and Esc pauses. The mouse and the trackpad work too.' },
  ],
  'monstro-shooter': [
    { q: 'What kind of game is Monstro Shooter?', a: 'A top-down arcade shooter. You land on one of 57 maps at five drop points on Mars, fight until the timer runs out, and clear the monsters that are left. A cleared map pays credits and experience and opens the next one.' },
    { q: 'Does Monstro Shooter have in-app purchases or ads?', a: 'There is one in-app purchase, a pack of 10 crystals. Crystals also come from achievements. They pay for masks, two of the boosters, credits, a landing without waiting for energy, and one revive per round. There are no ads and no subscription.' },
    { q: 'Does it work without an internet connection?', a: 'Rounds run on your device and need no connection. Friends, iCloud sync and the purchase need one.' },
    { q: 'Which controls can I use?', a: 'Touch on iPhone and iPad, a keyboard and mouse on Mac, or a game controller. The keys and buttons can be changed.' },
    { q: 'What do other players see of me?', a: 'If you are signed in to Game Center, the game publishes a player card under your Game Center player ID so that your friends can see it: level, experience, progress, gear, energy, crystals and credits. The card is public. Without Game Center no card is made.' },
    { q: 'How do I get help?', a: 'Use Report a problem in the game, or the e-mail button on this page.' },
  ],
  'kerf-calc': [
    once('Kerf Calc', '. One purchase covers iPhone, iPad, Mac and Apple Watch'),
    { q: 'Does Kerf Calc work on Apple Watch and with no signal?', a: 'Yes. The Apple Watch app has all 22 calculators in a shorter form and runs on its own, with no phone and no signal; you set the main dimensions with the Digital Crown. On every device the app works fully offline.' },
    { q: 'Kerf Calc or Storypole: which do I need?', a: KERF_VS_STORYPOLE, href: '/storypole/', link: 'Storypole' },
  ],
  'truecourse-e6b': [
    once('TrueCourse E6B', '. One purchase covers iPhone, iPad, Mac and Apple Watch'),
    { q: 'Does TrueCourse E6B work without a connection?', a: 'Yes. Every calculation runs on the device with no network, so it works in the air and wherever there is no signal. There is no account.' },
    { q: 'Can I navigate with TrueCourse E6B?', a: 'No. It is a study aid for the FAA knowledge exam and a planning calculator, not a navigation system. Cross-check critical numbers and follow your POH/AFM and the regulations.' },
  ],
  'earth-around': [
    once('Earth Around', '. One purchase covers iPhone, iPad, Mac and Apple Watch'),
    { q: 'Does Earth Around need an internet connection?', a: 'Yes, for live readings. It fetches public NOAA, GFZ and NASA feeds to show current conditions, and says how old the data is and when a feed is down. It sends nothing about you.' },
  ],
  'marine-nav': [
    once('Marine Nav', '. One purchase covers iPhone, iPad, Mac and Apple Watch'),
    { q: 'Does Marine Nav cover tide stations outside the US?', a: 'No. Its tides and currents come from NOAA\'s published constants for 46 tide stations and 101 current stations on US coasts, from Anchorage, Seattle and San Francisco to Boston, New York, Charleston and Galveston, with Honolulu and Puerto Rico, not for every NOAA station. For stations worldwide, an app with a global catalogue is the better pick. Declination, distance and bearing, and sight reduction work anywhere on Earth.', href: '/marine-nav/blog/offline-tide-apps-compared/', link: 'Offline tide apps compared' },
  ],
  par: [
    once('Par', '. One purchase covers iPhone, iPad and Mac, with no "pro" tier'),
    { q: 'Does Par work offline?', a: 'Yes. Par has no network code, no analytics and no account: every calculation runs on the device.' },
  ],
  storypole: [
    once('Storypole', '. One purchase covers iPhone, iPad, Mac and Apple Watch'),
    { q: 'What does Storypole do on Apple Watch?', a: 'The watch app runs the same arithmetic: the tape calculator, the converter, roof pitch, board feet and more, with the Digital Crown for fine entry. Like the phone app, it works with no signal.' },
    { q: 'Storypole or Kerf Calc: which do I need?', a: KERF_VS_STORYPOLE, href: '/kerf-calc/', link: 'Kerf Calc' },
  ],
  aircore: [
    once('AirCore', '. One purchase covers iPhone, iPad, Mac and Apple Watch'),
    { q: 'Does AirCore work offline?', a: 'Yes. Every calculation runs on the device, so it works with no signal. There is no account.' },
  ],
}
apps.forEach((a) => { a.buyer = BUYER[a.slug] || [] })

// App-specific questions, shown after the buyer questions in each app page's FAQ (and mirrored in FAQPage JSON-LD).
// Every answer restates the app's own store description or README — no prices, no ratings.
const QA = {
  'ephemeris-sky': [
    { q: 'Which house systems does Ephemeris Sky support?', a: 'Six: Placidus, Koch, Whole Sign, Equal, Campanus and Regiomontanus. The Ascendant, Midheaven, Descendant and IC are computed with all twelve cusps, drawn on the wheel and listed by sign and degree.' },
    { q: 'How accurate are the planetary positions?', a: 'Positions are geocentric and tropical, referred to the equinox of date. They are computed on your device from NASA/JPL’s DE440 ephemeris and agree with NASA/JPL Horizons within 5 arcseconds for every body (checked 1900–2100).' },
    { q: 'How does Ephemeris Sky handle time zones and old birth dates?', a: 'You pick the birth place from 70,000 towns stored in the app, each with its time zone, and the clock rules of that place and date are applied, births before 1970 and the war years in Germany and France included. For a town that is not in the list you confirm the zone yourself. You can also enter local mean time or your own offset, and a note appears for births under the old calendar.' },
    { q: 'Which points does it show besides the planets?', a: 'The lunar nodes, Part of Fortune, Vertex, Lilith and Chiron, plus declination, midpoints and essential dignities. Transits and progressions can use your own orbs and choice of planets.' },
    { q: 'What if the birth time is unknown?', a: 'Positions are calculated for noon at the birth place. Houses and angles are left out, with an explanation, and Moon contacts carry the range the missing time leaves open.' },
    { q: 'Does Ephemeris Sky write horoscopes or predictions?', a: 'No. It computes positions, aspects, houses, dignities, returns and cycle dates and shows the numbers. It does not interpret a chart or predict anything.' },
  ],
  'kerf-calc': [
    { q: 'How precise is the feet-inch-fraction math?', a: 'You enter dimensions as you read them off a tape, for example 8\' 4-1/2", and read the result to the nearest 1/8, 1/16 or 1/32. Area and volume work on the same tape: 10\' × 8\' is 80 sq ft, and × 4" is 26.67 cu ft.' },
    { q: 'Which calculators are in Kerf Calc?', a: '22. Framing (rafters with hip, valley, jacks and birdsmouth; stairs; studs and joists; right angle), concrete and masonry (concrete, footing, rebar, aggregate, pavers and wall block, mortar and grout), takeoff (area, volume), materials (roofing, drywall, paint, block and brick, miter, lumber), pipe (offset, rolling offset, cut length, grade, pipe weight) and unit conversion.' },
    { q: 'Does Kerf Calc replace the building code or an engineer?', a: 'No. It is a field calculator. Each tool shows its formula and the code or standard it cites, and you still verify against the code adopted where you build.' },
  ],
  'earth-around': [
    { q: 'Where does Earth Around get its data?', a: 'From public feeds: NOAA\'s Space Weather Prediction Center for the G, R and S scales, planetary Kp and its 3-day forecast, the solar wind and its magnetic field (Bz, Bt), GOES X-ray flux and flares, sunspot regions and the aurora model; GFZ Potsdam for the Hp30 index; and NASA\'s DONKI catalogue for coronal mass ejections and their arrival estimates.' },
    { q: 'Is the 3D Sun a photograph?', a: 'No. The Sun and the Earth are drawn by the app. Where a feed drives a part of the picture, it follows the data: flare positions and timing, sunspot regions, CMEs along their way, the solar wind\'s speed and density, the Kp that sizes the aurora ovals. Parts that no feed drives at that moment, such as granulation or the corona\'s streamers, are drawn from a general model and labelled as illustrative, and the scene says which distances and sizes are not to scale.' },
    { q: 'What is Hp30, and how is it different from Kp?', a: 'Kp is the planetary geomagnetic index for 3-hour intervals. Hp30 is a Kp-like index from GFZ with a 30-minute cadence and no ceiling at 9, so a short, sharp disturbance shows up sooner. When Kp still shows a storm but Hp30 has dropped below storm level, Earth Around says the storm is easing.' },
    { q: 'Does a high aurora chance mean I will see the aurora?', a: 'Not by itself. Earth Around gives the chance from NOAA\'s aurora model for the place you choose, or the highest chance on the map if you choose none, and the magnetic latitude the aurora may be seen down to. Whether you see it also depends on darkness and cloud where you stand.' },
    { q: 'Can Earth Around show the aurora chance for my town?', a: 'Yes. Choose one of 77 cities or type coordinates, and the screen and the aurora alert use NOAA\'s chance for that place. You can also turn the globe and tap a place, for now or for an hour of the past week. The app never asks for your location. The figure leaves out clouds and daylight.' },
    { q: 'What do the widgets and the Apple Watch app show?', a: 'Home Screen widgets in small, medium and large show the Sun and the Earth side by side; on medium and large, a tap on the Sun side or the Earth side opens that part of the app. Lock Screen widgets and watch complications show Kp now with the 24-hour peak, the latest flare class, or both side by side. The watch app has pages for the storm level, Hp30, X-ray flux and the solar wind.' },
  ],
  'marine-nav': [
    { q: 'How does Marine Nav predict tides with no signal?', a: 'It carries NOAA\'s published harmonic constants for its stations and runs the harmonic synthesis on the device. Times are shown in the station\'s own time zone, labelled.' },
    { q: 'Do I need a printed almanac for sight reduction?', a: 'No. GHA and declination of the Sun, the Moon, Venus, Mars, Jupiter, Saturn, the 57 navigational stars and Polaris are built in for 2024 to 2036. You can also type the figures from your printed almanac. Sight reduction and the almanac are on iPhone, iPad and Mac, not on the watch.' },
    { q: 'What are the limits of the predictions?', a: 'Tides are the astronomical tide only, with no storm surge or wind effect. Currents are along the major axis only. At NOAA subordinate stations the curve between the turns is an approximation, and the app says so. Declination is the core field of the World Magnetic Model 2025. The app is an aid to planning, not a substitute for official tide tables, charts or prudent seamanship.' },
    { q: 'What has it been checked against?', a: 'Tides and currents against NOAA\'s own published predictions, declination against the official WMM2025 test values, distance and bearing against Vincenty\'s and Karney\'s published geodesic test data, the almanac against U.S. Naval Observatory figures, and sight reduction against the worked examples in Bowditch.' },
  ],
  'truecourse-e6b': [
    { q: 'What does the wind triangle solve?', a: 'Heading, groundspeed, wind-correction angle, and the crosswind and headwind components, with a live vector diagram. With gusts it gives the crosswind for both speeds. It can also derive the wind aloft from your course, heading, airspeed and groundspeed.' },
    { q: 'Where do the formulas come from?', a: 'From published sources: the FAA-H-8083 handbooks and the ICAO Standard Atmosphere. True airspeed is computed from calibrated airspeed with pressure altitude and temperature, including compressibility.' },
    { q: 'Can I enter my own aircraft for weight and balance?', a: 'Yes. Enter the empty weight, up to 12 loading stations, the maximum weights and the CG envelope from the aircraft\'s papers. Takeoff and zero fuel are both checked and drawn on the chart, and the aircraft you choose is on your Apple Watch too. An example aircraft is included and named as an example.' },
  ],
  storypole: [
    { q: 'Does Storypole measure with the camera?', a: 'No. There is no camera and no AR ruler. Storypole does the math on a measurement you already took with a real tape.' },
    { q: 'Which on-center spacings does the layout tool mark?', a: '12", 16", 19.2" and 24", or a spacing you type, at stud edges or centers, with the end stud counted and the odd last bay stated. Equal spacing gives the full list of marks to pull, not just a count.' },
    { q: 'What does the stair calculator give?', a: 'From the total rise: risers, treads, total run, stringer length and the marks along the stringer. Riser, tread, nosing and flight height are checked against IRC R311.7 (2021). Straight flights only. It is not certified engineering: verify against your locally adopted code.' },
    { q: 'Where do the reference values come from?', a: 'The Reference tab names the standard behind each sourced value, including NIST PS 20-25 for dressed lumber sizes and NBS Handbook 100 for wire gauge. Values with no published source are labelled as derived: 19.2" on center is 96" ÷ 5.' },
  ],
  aircore: [
    { q: 'Which air properties can AirCore solve from?', a: 'Any two of seven: dry bulb, wet bulb, dew point, relative humidity, humidity ratio, enthalpy and specific volume. The rest of the moist-air state is solved and plotted on a psychrometric chart.' },
    { q: 'What does AirCore not do?', a: 'It sizes straight duct from friction. It has no fitting library and does not do load calculations, and pipe sizing is for plain water, not glycol.' },
    { q: 'What is the psychrometric math checked against?', a: 'Against CoolProp and IAPWS-95 reference values, which are independent of the relations the app implements, and against published psychrometric-table anchors.' },
  ],
  par: [
    { q: 'Which calculators are in Par?', a: 'Ten: time value of money, amortization, bonds, cash flow, day count, depreciation, percent, rate conversion, real estate and statistics.' },
    { q: 'What does “cites its sources” mean?', a: 'Par names the source or the definition behind each answer, such as the US Treasury, CFPB Regulation Z and Regulation DD, the IRS or NIST, so a number can be checked rather than taken on trust.' },
  ],
  'overtone-lab': [
    { q: 'Which meters does Overtone Lab have?', a: 'Seven, all on the microphone: SPL Meter (A, C and Z weighting, Leq, L10 / L50 / L90), Spectrum Analyzer (octave and 1/3-octave RTA, FFT, spectrogram), RT60 Meter (clap, sweep or an impulse response file, in octave and 1/3-octave bands), Chromatic Tuner (strobe and needle, to 0.1 cent), Drum Tuner (pitch, overtones, lug evenness), Frequency Response with THD, and Delay & Polarity.' },
    { q: 'How accurate is the SPL meter on a phone?', a: 'Until you calibrate an input against a reference, levels are relative to digital full scale and the meter labels them Uncalibrated. A phone or laptop microphone is not a Class 1 sound level meter; calibrate for absolute dB SPL and cross-check critical work against a measurement system. The SPL Meter, the Spectrum Analyzer and Frequency Response can also load the correction file of your microphone.' },
    { q: 'How does it measure loudness?', a: 'The Bench loudness tile reads EBU R128 short-term loudness (a 3 s window, K-weighted to ITU-R BS.1770) and true peak by 4x oversampling as BS.1770 Annex 2 specifies. The Benchmark calculator gives integrated loudness and common targets, EBU R128 −23 LUFS among them.' },
    { q: 'What runs on Apple Watch?', a: 'All 26 calculators. The live meters run on iPhone, iPad and Mac, where there is a microphone input to measure.' },
  ],
  'typing-mill': [
    { q: 'What is in the campaign?', a: '80 levels in 16 chapters across the three worlds. The Lagoon\'s campaign teaches the keyboard from the start: F and J first, then the rest of the home row, the reaches to G and H, the top row, the bottom row and the outer keys, ending with Q, X and Z. The Sky\'s campaign is real words, phrases and rhythm; the Reef\'s is short lines that grow into longer sentences. Levels drill keys, words, phrases, rhythm, accuracy or speed.' },
    { q: 'How are the three stars earned?', a: 'Every level has three speed thresholds in words per minute and three accuracy thresholds. Speed and accuracy each count the thresholds they reach, and the level gets the smaller count, so a fast run full of mistakes earns no more than its accuracy allows. One star passes the level. After a level the result shows WPM, accuracy, your best run of correct keys, and the keys you missed, with a button to practise them.' },
    { q: 'How does Typing Mill measure WPM?', a: 'As correct characters divided by five, per minute of typing. Wrong keys do not move the cursor and do not count toward speed; accuracy is correct keys as a share of all keys pressed.' },
    { q: 'Which keyboards and languages does it support?', a: 'Typing Mill is in English and practises English words. On Mac you type on your own keyboard, and the on-screen keyboard follows your keyboard layout when you switch it. On iPhone and iPad you type on the on-screen keys or a hardware keyboard.' },
    { q: 'Does my progress carry over between devices?', a: 'Yes. Stars, best Zen speeds and the world you chose sync across your iPhone, iPad and Mac through your own private iCloud. If two devices played the same level, the best result is kept.' },
  ],
  'golden-ratio-calculator': [
    { q: 'How are the three values related?', a: 'The whole is the greater part plus the lesser part. The greater part is the whole × 0.618, the lesser part is the whole × 0.382, and the whole is the greater part × 1.618. Enter any one and the other two follow.' },
    { q: 'Which units can I use?', a: 'Pixels, points, millimeters, centimeters, inches, or none. In pixels the app also shows whole numbers that add up: 1440 is 890 + 550. In inches it also shows the nearest sixteenth: 35 is 21 5/8 and 13 3/8. A copied length carries its unit, and pasting it while you work in another unit converts it.' },
    { q: 'How precise are the results?', a: 'You choose 4, 6, 8, 10 or 15 significant digits, and every digit shown is right.' },
  ],
}
apps.forEach((a) => { a.qa = QA[a.slug] || [] })

// One line under each blog index title (also its meta description). Max 160 characters.
const BLOG_INTRO = {
  'ephemeris-sky': 'How ephemerides, house systems and chart geometry work, explained as astronomy and arithmetic. No interpretation, no predictions.',
  'typing-mill': 'How touch typing is learned, where each finger goes, and how typing speed and accuracy are measured, with the research behind the advice.',
  'kerf-calc': 'Construction math worked by hand: feet-inch fractions, stair layout to code, and the allowances a cut list needs.',
  'earth-around': 'What the space-weather numbers mean: Kp, the NOAA scales, Hp30, solar wind and Bz, and what they say about tonight\'s aurora.',
  'marine-nav': 'How tide and current predictions are computed, what they leave out, and how to read them safely.',
  'truecourse-e6b': 'The E6B calculations worked by hand: density altitude, the wind triangle and crosswind components.',
  par: 'Loan and yield arithmetic worked by hand: payments, amortization, APR, APY and day-count conventions.',
  storypole: 'Layout on the job site: on-center spacing, equal spacing, and the real sizes of lumber.',
  aircore: 'Air-side HVAC math: where the rule-of-thumb factors come from and how elevation changes them.',
  'overtone-lab': 'Audio measurement and acoustics worked through: RT60 and room modes, SPL weighting and Leq, LUFS loudness and true peak.',
  'golden-ratio-calculator': 'The golden ratio as arithmetic: the constants, the three multiplications, and honest notes on where it is and is not found.',
  'indox-text': 'On-device text summarization: how it works, what it is good for and how to verify that nothing is uploaded.',
}
apps.forEach((a) => { a.blogIntro = BLOG_INTRO[a.slug] })
