// Tell IndexNow engines (Bing → ChatGPT search and Copilot, Yandex, Seznam, Naver) which URLs
// changed in the deploy that just went live. Run on main after the deploy is live:
//   npm run indexnow                 changed URLs since the previous deploy (HEAD's first parent)
//   npm run indexnow -- --since <ref> changed URLs since <ref>
//   npm run indexnow -- --all        every sitemap URL
//   npm run indexnow -- --dry-run    list the URLs, ping nothing
//
// "Changed" comes from git, not from a state file: main is protected, so a state file written
// after a ping could not be committed. docs/ is committed with every deploy, so the sitemap of
// the previous deploy is `git show <ref>:docs/sitemap.xml`. A URL is pinged when it is new, when
// its <lastmod> moved, or when its lastmod is the same day as the previous deploy and its page
// changed since (a second deploy on one day keeps the day but changes the page).
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'

const args = process.argv.slice(2)
const flag = (name) => args.includes(name)
const since = args.includes('--since') ? args[args.indexOf('--since') + 1] : 'HEAD^1'
const root = new URL('..', import.meta.url).pathname
const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })

const entries = (xml) => new Map([...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?<\/url>/g)].map((m) => [m[1], m[2]]))
const now = entries(fs.readFileSync(new URL('../docs/sitemap.xml', import.meta.url), 'utf8'))

let urlList
if (flag('--all')) urlList = [...now.keys()]
else {
  // The deploy being announced must be the committed one, or the diff means nothing.
  if (git('status', '--porcelain', '--', 'docs').trim()) {
    console.error('[indexnow] docs/ has uncommitted changes: ping from the deployed commit (git checkout main && git pull).')
    process.exit(1)
  }
  const before = entries(git('show', `${since}:docs/sitemap.xml`))
  const sinceDay = git('log', '-1', '--format=%cs', since).trim()
  const pageOf = (url) => `docs${new URL(url).pathname}index.html`
  const pageChanged = (url) => { try { git('diff', '--quiet', since, 'HEAD', '--', pageOf(url)); return false } catch { return true } }
  urlList = [...now].filter(([url, lastmod]) => {
    const old = before.get(url)
    if (old === undefined || old !== lastmod) return true
    return lastmod >= sinceDay && pageChanged(url)
  }).map(([url]) => url)
}

console.log(`[indexnow] ${urlList.length} of ${now.size} URLs${flag('--all') ? '' : ` changed since ${since}`}:`)
urlList.forEach((u) => console.log(`  ${u}`))
if (!urlList.length || flag('--dry-run')) process.exit(0)

const key = fs.readFileSync(new URL('../indexnow-key.txt', import.meta.url), 'utf8').trim()
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'aisixteen.com', key, keyLocation: `https://aisixteen.com/${key}.txt`, urlList }),
})
console.log(`[indexnow] ${res.status} ${res.statusText} — ${urlList.length} URLs`)
if (!res.ok && res.status !== 202) process.exit(1)
