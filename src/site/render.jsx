import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Home, Landing, NotFound, FantasticPage, BlogIndex, Article, About, ctx } from './components.jsx'
import { FoundationsIndex, FoundationsPage, FoundationsComing, BASE } from './foundations.jsx'
import { SITE, appStoreUrl, faqsOf, claimOf, osOf, platformsOf } from './theme.js'

export const setContext = ({ apps, posts }) => { ctx.apps = apps; ctx.posts = posts }

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
// JSON-LD sits in a <script>: only "</" and "<!--" could end it early.
const ldJson = (o) => JSON.stringify(o).replace(/</g, '\\u003c')

const ORG_ID = `${SITE.origin}/#organization`
const ORG = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE.name,
  url: `${SITE.origin}/`,
  logo: { '@type': 'ImageObject', url: `${SITE.origin}/logo.png`, width: 304, height: 348 },
  // The App Store sells the apps under the developer's own name; the same person runs AISixteen.
  alternateName: SITE.sellerName,
  description: 'Independent, one-person developer of offline, buy-once apps for iPhone, iPad, Mac and Apple Watch, sold on the App Store as Koreniuk Oleksandr, and of Aisixteen Fantastic, an open-source kernel of agents.',
  email: SITE.email,
  founder: { '@type': 'Person', name: SITE.founderName, alternateName: SITE.sellerName, sameAs: [SITE.developerUrl] },
  sameAs: [SITE.developerUrl, SITE.github],
}
const WEBSITE = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.origin}/#website`,
  name: SITE.name,
  url: `${SITE.origin}/`,
  inLanguage: 'en',
  publisher: { '@id': ORG_ID },
}
const publisherRef = { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: `${SITE.origin}/` }

const breadcrumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE.origin}${path}` })),
})

function doc({ title, description, canonical, ogImage, ogImageAlt, ogType = 'website', jsonld = [], robots = 'index, follow, max-image-preview:large', body, appId, extraHead = '', css = ['site.css'] }) {
  const ld = jsonld.map((o) => `<script type="application/ld+json">${ldJson(o)}</script>`).join('\n')
  const img = ogImage ? `\n<meta property="og:image" content="${ogImage}">${ogImageAlt ? `\n<meta property="og:image:alt" content="${esc(ogImageAlt)}">` : ''}\n<meta name="twitter:image" content="${ogImage}">` : ''
  // Smart App Banner: Safari on iPhone and iPad offers the app from its own page and posts.
  // Google Analytics with Consent Mode v2. Consent defaults to denied (ads always denied); a stored
  // "granted" from the cookie banner (site.js) is applied before the tag loads. The tag loads only on
  // the production host, so local builds, previews and the Playwright runs send nothing.
  const host = new URL(SITE.origin).hostname
  const ga = `\n<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}(function(){var c=null;try{c=localStorage.getItem('aisixteen-consent')}catch(e){}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:c==='granted'?'granted':'denied'});gtag('set','ads_data_redaction',true);gtag('js',new Date());gtag('config','${SITE.gaId}');window.aisApps=${JSON.stringify(Object.fromEntries((ctx.apps || []).map((a) => [String(a.appStoreId), ['appstore_' + a.slug.replace(/-/g, '_'), a.name]])))};if(location.hostname==='${host}'){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}';document.head.appendChild(s)}})()</script>`
  const banner = appId ? `\n<meta name="apple-itunes-app" content="app-id=${appId}">` : ''
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">${ga}
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${robots}">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#0b1020">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">${img}${banner}${extraHead}
<link rel="icon" type="image/png" href="/logo.png">
<link rel="apple-touch-icon" href="/logo.png">
<link rel="preload" href="/assets/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
${css.map((c) => `<link rel="stylesheet" href="/assets/${c}">`).join('\n')}
${ld}
</head>
<body>
${body}
<script src="/assets/site.js" defer></script>
</body>
</html>`
}

export function renderHome(apps, featured, { year, fantastic, posts }) {
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'AISixteen apps',
    itemListElement: apps.map((a, i) => ({
      '@type': 'ListItem', position: i + 1, name: a.storeName || a.name, url: `${SITE.origin}/${a.slug}/`,
    })),
  }
  return doc({
    title: 'AISixteen: offline, buy-once apps for iPhone, iPad, Mac and Apple Watch, and Fantastic',
    description: 'AISixteen makes small, private apps for iPhone, iPad, Mac and Apple Watch: bought once, no accounts, no tracking. Also Aisixteen Fantastic, an open-source kernel of agents.',
    canonical: `${SITE.origin}/`,
    ogImage: `${SITE.origin}/logo.png`,
    ogImageAlt: 'AISixteen logo',
    jsonld: [ORG, WEBSITE, itemList],
    // Old App Store marketing links point at home anchors (e.g. /#ephemeris-sky): forward an app's
    // anchor to that app's page before paint. Section anchors (#privacy, #apps…) are not app slugs.
    extraHead: `\n<script>(function(){var s=${JSON.stringify(apps.map((a) => a.slug))},h=location.hash.slice(1);if(s.indexOf(h)>=0)location.replace('/'+h+'/')})()</script>`,
    body: renderToStaticMarkup(<Home apps={apps} featured={featured} fantastic={fantastic} posts={posts} year={year} />),
  })
}

// No offers/price and no aggregateRating, on purpose (site rule): nothing is asserted that
// the page does not show.
const softwareAppOf = (app) => ({
  '@type': 'SoftwareApplication',
  '@id': `${SITE.origin}/${app.slug}/#app`,
  name: app.storeName || app.name,
  ...(app.storeName && app.storeName !== app.name ? { alternateName: app.name } : {}),
  description: app.blurb,
  applicationCategory: app.appCategory || (app.group === 'games' ? 'GameApplication' : 'UtilitiesApplication'),
  operatingSystem: osOf(app),
  url: `${SITE.origin}/${app.slug}/`,
  installUrl: appStoreUrl(app),
  image: `${SITE.origin}/${app.screenshot}`,
  sameAs: [appStoreUrl(app)],
  publisher: publisherRef,
})

const descOf = (app) => `${app.storeName || app.name}: ${app.short} ${claimOf(app)} On the App Store for ${platformsOf(app).replace('&', 'and')}.`

export function renderLanding(app, apps, { year, fantastic }) {
  // Related apps: the hand-picked list in apps.js, then same-group apps, to four.
  const bySlug = (s) => apps.find((a) => a.slug === s)
  const more = [...(app.related || []).map(bySlug), ...apps.filter((a) => a.group === app.group)]
    .filter((a, i, arr) => a && a.slug !== app.slug && arr.indexOf(a) === i).slice(0, 4)
  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqsOf(app).map((f) => ({
      '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  return doc({
    title: app.title || `${app.storeName || app.name}: ${app.tagline.replace(/\.$/, '')} | AISixteen`,
    description: descOf(app),
    canonical: `${SITE.origin}/${app.slug}/`,
    ogImage: `${SITE.origin}/${app.screenshot}`,
    ogImageAlt: `${app.name} screenshot`,
    appId: app.appStoreId,
    jsonld: [ORG, { '@context': 'https://schema.org', ...softwareAppOf(app) }, faqPage, breadcrumbs([['Home', '/'], [app.name, `/${app.slug}/`]])],
    body: renderToStaticMarkup(<Landing app={app} more={more} year={year} />),
  })
}

export function renderBlogIndex(app, { year }) {
  const url = `${SITE.origin}/${app.slug}/blog/`
  const blog = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${url}#blog`,
    name: `${app.name} guides`,
    url,
    inLanguage: 'en',
    publisher: publisherRef,
    about: { '@id': `${SITE.origin}/${app.slug}/#app` },
    blogPost: app.posts.map((p) => ({
      '@type': 'BlogPosting', headline: p.title, url: `${SITE.origin}${p.url}`, datePublished: p.date, dateModified: p.updated,
    })),
  }
  return doc({
    title: `${app.name} guides | AISixteen`,
    description: (app.blogIntro || `Guides about the problems ${app.name} solves, with worked examples and sources.`).slice(0, 160),
    canonical: url,
    ogImage: `${SITE.origin}/${app.screenshot}`,
    ogImageAlt: `${app.name} screenshot`,
    appId: app.appStoreId,
    jsonld: [ORG, blog, breadcrumbs([['Home', '/'], [app.name, `/${app.slug}/`], ['Guides', `/${app.slug}/blog/`]])],
    body: renderToStaticMarkup(<BlogIndex app={app} year={year} />),
  })
}

export function renderArticle(post, { year }) {
  const app = post.app
  const url = `${SITE.origin}${post.url}`
  const posting = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#post`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated,
    inLanguage: 'en',
    wordCount: post.words,
    image: [`${SITE.origin}/${app.screenshot}`, ...post.images.map((i) => `${SITE.origin}/${i}`)],
    author: publisherRef,
    publisher: { ...publisherRef, logo: ORG.logo },
    isPartOf: { '@type': 'Blog', '@id': `${SITE.origin}/${app.slug}/blog/#blog`, name: `${app.name} guides` },
    about: softwareAppOf(app),
  }
  const jsonld = [ORG, posting, breadcrumbs([['Home', '/'], [app.name, `/${app.slug}/`], ['Guides', `/${app.slug}/blog/`], [post.title, post.url]])]
  if (post.faqs.length) {
    jsonld.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }
  const related = app.posts.filter((p) => p.slug !== post.slug).slice(0, 3)
  const full = `${post.title} | ${app.name}`
  return doc({
    title: full.length <= 68 ? full : post.title,
    description: post.description,
    canonical: url,
    ogType: 'article',
    ogImage: `${SITE.origin}/${app.screenshot}`,
    ogImageAlt: `${app.name} screenshot`,
    appId: app.appStoreId,
    extraHead: `\n<meta property="article:published_time" content="${post.date}">\n<meta property="article:modified_time" content="${post.updated}">\n<meta name="author" content="${SITE.name}">`,
    jsonld,
    body: renderToStaticMarkup(<Article app={app} post={post} related={related} year={year} />),
  })
}

// Fantastic is free, open-source developer software — not an App Store app — so it gets
// its own page and schema. Every structured-data value mirrors text visible on the page;
// no rating is asserted (Google's software-app rich result needs one, so none is expected).
export function renderFantastic(f, { year }) {
  const url = `${SITE.origin}/${f.slug}/`
  const softwareApp = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: f.fullName,
    alternateName: f.name,
    description: f.stackLead,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'macOS, Linux, Windows',
    url,
    downloadUrl: f.releases,
    sameAs: [f.repo, f.crate],
    image: `${SITE.origin}/${f.icon}`,
    license: 'https://www.gnu.org/licenses/agpl-3.0.html',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: publisherRef,
  }
  const sourceCode = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: f.fullName,
    codeRepository: f.repo,
    license: 'https://www.gnu.org/licenses/agpl-3.0.html',
    programmingLanguage: f.runtimes.map((r) => r.name),
    targetProduct: { '@type': 'SoftwareApplication', name: f.fullName, url },
  }
  const v = f.video
  const video = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: v.description,
    thumbnailUrl: `${SITE.origin}/${v.poster}`,
    contentUrl: `${SITE.origin}/${v.src}`,
    uploadDate: v.uploadDate,
    duration: v.duration,
    hasPart: v.chapters.map((c, i) => ({
      '@type': 'Clip', name: c.label, url: `${url}#t=${c.t}`,
      startOffset: Math.floor(c.t), endOffset: Math.floor(v.chapters[i + 1]?.t ?? 124),
    })),
  }
  return doc({
    title: `${f.name}: humans and AIs in one workspace, built from scratch | AISixteen`,
    description: `${f.fullName}, built from scratch layer by layer: a kernel of agents in Python, Rust, Swift and TypeScript, the fantastic CLI, a browser canvas and an MCP server. Open source (AGPL), alpha, for macOS, Linux and Windows. A desktop app and fantastic OS are on the roadmap.`,
    canonical: url,
    ogImage: `${SITE.origin}/${v.poster}`,
    ogImageAlt: v.title,
    css: ['site.css', 'fantastic.css'],
    jsonld: [ORG, softwareApp, sourceCode, video, breadcrumbs([['Home', '/'], [f.name, `/${f.slug}/`]])],
    body: renderToStaticMarkup(<FantasticPage f={f} year={year} />),
  })
}

// Who makes the apps: the entity page answer engines look for (a person, a seller name, what
// AISixteen is and is not). Every claim on it is checked against the App Store listings.
export function renderAbout(apps, { year, fantastic }) {
  const url = `${SITE.origin}/about/`
  const page = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${url}#page`,
    url,
    name: 'About AISixteen',
    inLanguage: 'en',
    about: { '@id': ORG_ID },
    mainEntity: { '@id': ORG_ID },
  }
  return doc({
    title: 'About AISixteen: who makes the apps (Koreniuk Oleksandr)',
    description: 'AISixteen is one independent developer, sold on the App Store as Koreniuk Oleksandr: offline, buy-once apps for iPhone, iPad, Mac and Apple Watch, with no subscriptions.',
    canonical: url,
    ogImage: `${SITE.origin}/logo.png`,
    ogImageAlt: 'AISixteen logo',
    jsonld: [ORG, page, breadcrumbs([['Home', '/'], ['About', '/about/']])],
    body: renderToStaticMarkup(<About apps={apps} fantastic={fantastic} year={year} />),
  })
}

export function renderNotFound({ year }) {
  return doc({
    title: 'Page not found | AISixteen',
    description: 'The page you were looking for could not be found.',
    canonical: `${SITE.origin}/404.html`,
    robots: 'noindex, follow',
    jsonld: [ORG],
    body: renderToStaticMarkup(<NotFound year={year} />),
  })
}

/* ---------------- /fantastic/foundations/ ---------------- */
// Every published page is a TechArticle with a BreadcrumbList (the full tree path) and a
// VideoObject per Manim clip, referenced from the article by @id. Every value mirrors text
// visible on the page. Planned pages are noindex placeholders; old URLs get a redirect page.

const ORIGIN = SITE.origin
const FOUNDATIONS_URL = `${ORIGIN}${BASE}`
const isoDuration = (s) => { const t = Math.round(s); return `PT${t >= 60 ? `${Math.floor(t / 60)}M` : ''}${t % 60}S` }
const crumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
})
const crumbPath = (n) => [['AISixteen', `${ORIGIN}/`], ['Fantastic', `${ORIGIN}/fantastic/`], ['Foundations', FOUNDATIONS_URL],
  ...n.ancestors.map((a) => [a.title, `${ORIGIN}${a.url}`]), [n.title, `${ORIGIN}${n.url}`]]
const publisher = { '@type': 'Organization', name: SITE.name, url: ORIGIN, logo: { '@type': 'ImageObject', url: `${ORIGIN}/logo.png` } }
const videoId = (c) => `${ORIGIN}${c.files.webm}#video`

function videoLd(c, uploadDate) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': videoId(c),
    name: c.title,
    description: c.caption,
    thumbnailUrl: `${ORIGIN}${c.files.poster}`,
    contentUrl: `${ORIGIN}${c.files.webm}`,
    encodingFormat: 'video/webm',
    uploadDate,
    duration: isoDuration(c.meta.duration),
    width: c.meta.width,
    height: c.meta.height,
    isFamilyFriendly: true,
    inLanguage: 'en',
    publisher,
  }
}

export function renderFoundationsIndex(F, { year, modified }) {
  const collection = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: F.hub.headline,
    description: F.hub.description,
    url: FOUNDATIONS_URL,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: SITE.name, url: ORIGIN },
    about: { '@type': 'SoftwareApplication', name: 'Aisixteen Fantastic', url: `${ORIGIN}/fantastic/` },
    dateModified: modified,
    hasPart: F.published.map((n) => ({ '@type': 'TechArticle', headline: n.article.headline, url: `${ORIGIN}${n.url}` })),
  }
  return doc({
    title: 'Foundations — how Aisixteen Fantastic works | AISixteen',
    description: F.hub.description,
    canonical: FOUNDATIONS_URL,
    ogImage: `${ORIGIN}${F.hub.og}`,
    jsonld: [ORG, collection, crumbs([['AISixteen', `${ORIGIN}/`], ['Fantastic', `${ORIGIN}/fantastic/`], ['Foundations', FOUNDATIONS_URL]])],
    css: ['site.css', 'fantastic.css'],
    body: renderToStaticMarkup(<FoundationsIndex F={F} year={year} />),
  })
}

export function renderFoundationsPage(F, n, { year, modified }) {
  const a = n.article
  const url = `${ORIGIN}${n.url}`
  const published = `${F.hub.published}T00:00:00+00:00`
  const parent = n.ancestors[n.ancestors.length - 1]
  const article = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: a.headline,
    name: n.title,
    description: a.description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: `${ORIGIN}${n.og}`,
    datePublished: F.hub.published,
    dateModified: modified,
    author: { '@type': 'Organization', name: SITE.name, url: ORIGIN },
    publisher,
    inLanguage: 'en',
    isPartOf: parent
      ? { '@type': 'WebPage', name: parent.title, url: `${ORIGIN}${parent.url}` }
      : { '@type': 'CollectionPage', name: F.hub.headline, url: FOUNDATIONS_URL },
    about: a.about.map((name) => ({ '@type': 'Thing', name })),
    video: n.clips.map((c) => ({ '@id': videoId(c) })),
  }
  const seen = new Set()
  const clips = n.clips.filter((c) => !seen.has(c.key) && seen.add(c.key)).map((c) => videoLd(c, published))
  return doc({
    title: `${n.title} — Foundations of Aisixteen Fantastic | AISixteen`,
    description: a.description,
    canonical: url,
    ogImage: `${ORIGIN}${n.og}`,
    ogType: 'article',
    extraHead: `\n<meta property="article:published_time" content="${F.hub.published}">\n<meta property="article:modified_time" content="${modified}">\n<meta property="article:section" content="Foundations">`,
    jsonld: [ORG, article, crumbs(crumbPath(n)), ...clips],
    css: ['site.css', 'fantastic.css'],
    body: renderToStaticMarkup(<FoundationsPage F={F} n={n} year={year} modified={modified} />),
  })
}

export function renderFoundationsComing(F, n, { year }) {
  return doc({
    title: `${n.title} (coming) — Foundations of Aisixteen Fantastic | AISixteen`,
    description: `${n.title}: a planned page of Foundations, the series on how Aisixteen Fantastic works. Not written yet.`,
    canonical: `${ORIGIN}${n.url}`,
    ogImage: `${ORIGIN}${n.pillar.og || F.hub.og}`,
    robots: 'noindex, follow',
    jsonld: [ORG, crumbs(crumbPath(n))],
    css: ['site.css', 'fantastic.css'],
    body: renderToStaticMarkup(<FoundationsComing F={F} n={n} year={year} />),
  })
}

// An old URL: a static redirect page (meta refresh, canonical to the new place, noindex).
export function renderMoved(to, title) {
  const href = `${ORIGIN}${to}`
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Moved: ${esc(title)} | AISixteen</title>
<link rel="canonical" href="${href}">
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=${to}">
<style>body{margin:0;padding:40px 20px;background:#0b1020;color:#e6e9f2;font:16px/1.6 system-ui,sans-serif}a{color:#55d3ff}</style>
</head>
<body>
<p>This page has moved to <a href="${to}">${esc(title)}</a>.</p>
</body>
</html>
`
}

// A media folder that shares its name with an old app URL (/eartharound/, /ephemeris_sky/…)
// gets a tiny page that sends visitors and crawlers to the app page, instead of a 404.
export function renderRedirect(app) {
  const to = `${SITE.origin}/${app.slug}/`
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(app.name)} | AISixteen</title>
<link rel="canonical" href="${to}">
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=/${app.slug}/">
</head>
<body>
<p><a href="/${app.slug}/">${esc(app.name)} has moved here.</a></p>
</body>
</html>`
}

// A retired URL (no app page of its own any more): a noindex stub that forwards to `toPath`.
export function renderForward(name, toPath) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)} | AISixteen</title>
<link rel="canonical" href="${SITE.origin}${toPath}">
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=${toPath}">
</head>
<body>
<p><a href="${toPath}">${esc(name)} is no longer here. Continue to AISixteen.</a></p>
</body>
</html>
`
}

