// Small derivations shared by the components. Colors are handled in CSS via the
// single `--accent` custom property, so this only computes structural extras.

export const SITE = {
  name: 'AISixteen',
  origin: 'https://aisixteen.com',
  email: 'info@aisixteen.com',
  // Google Analytics 4 (website only; the apps never track). Loaded only on this origin's host,
  // with Consent Mode v2: analytics storage denied until the visitor accepts on the cookie banner.
  gaId: 'G-ERJCC9X0NY',
  tagline: 'Apps that keep to themselves.', // hero headline; edit here to change
  // The App Store developer page and the public GitHub organisation (Organization.sameAs).
  developerUrl: 'https://apps.apple.com/us/developer/koreniuk-oleksandr/id1563057206',
  // The App Store seller name (surname first, as Apple lists it) and the same name in the usual order.
  sellerName: 'Koreniuk Oleksandr',
  founderName: 'Oleksandr Koreniuk',
  github: 'https://github.com/aisixteen',
  // The day the home page, /about/ and /fantastic/ last really changed. Used for their sitemap
  // <lastmod>; never the build date. App pages carry `updated` in apps.js, posts their own dates.
  updated: '2026-11-30',
}

// schema.org operatingSystem, derived from the platforms line each app page shows.
export const osOf = (app) => {
  const p = platformsOf(app)
  return ['iOS', 'iPadOS', ...(p.includes('Mac') ? ['macOS'] : []), ...(p.includes('Watch') ? ['watchOS'] : [])].join(', ')
}

export const fmtDate = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

export const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'games', label: 'Games' },
  { key: 'tools', label: 'Creative tools' },
  { key: 'work', label: 'Trade & finance' },
  { key: 'ai', label: 'AI & utilities' },
  { key: 'science', label: 'Sky & science' },
]

export const appStoreUrl = (app) => `https://apps.apple.com/app/id${app.appStoreId}`

export const deviceLabel = (device) =>
  device === 'ios' ? 'iPhone' : device === 'ipad' ? 'iPad' : 'Mac'

// Folder that holds an app's media (icon/screenshot/preview.mp4 live together).
export const appFolder = (app) => app.icon.split('/')[0]

// Supported devices line (defaults unless an app overrides).
export const platformsOf = (app) => app.platforms || 'iPhone, iPad & Mac'

// `app.live` marks an app that fetches public live data (e.g. NOAA space weather). Those apps
// are still account-free and tracking-free, but they are NOT offline — never claim otherwise.
export const trustPointsOf = (app) => app.privacy?.points || (app.live
  ? [app.liveSource ? `Live ${app.liveSource} data` : 'Live public data', 'No tracking, ever', 'No account or subscription']
  : ['Runs 100% on-device', 'No tracking, ever', 'No account or subscription'])

// Short claim used in meta descriptions and CTAs. Google's generative-AI content guidance
// (updated 2026-10-01) holds titles, meta descriptions and structured data to the same
// accuracy bar as the page — so a live-data app must never be described as offline.
export const claimOf = (app) => app.privacy?.claim || (app.live
  ? `No account, no tracking — live ${app.liveSource || 'public'} data.`
  : 'On-device, no account, works offline.')

// `app.privacy` ({ line, offline, data, points, claim }) overrides the generated privacy copy for an app whose
// own words are more precise (e.g. what exactly syncs through the user's iCloud).
export const privacyLineOf = (app) => app.privacy?.line || (app.live
  ? `No account, no tracking, no data collection. ${app.name} only fetches public ${app.liveSource || 'data'} feeds — nothing about you is sent anywhere.`
  : app.icloud
    ? `No account, no tracking, no data collection. ${app.name} computes everything on your device, and anything you save syncs through your own iCloud — never our servers.`
    : `No account, no tracking, no data collection. ${app.name} works fully offline.`)

// The FAQ of an app page: buyer questions first (purchase, offline, which app to pick), then the
// app's own questions. One source for the visible accordion, FAQPage schema and llms-full.txt.
export const faqsOf = (app) => app.faqs || [...(app.buyer || []), ...(app.qa || [])]
