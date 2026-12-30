import {readFile} from 'node:fs/promises'

const production = 'https://www.kbsoftwares.site'
const endpoint = 'https://api.indexnow.org/indexnow'
// Public ownership proof, served as plain text at the canonical host.
const key = '02f8d4999910302ef50c80ad85ab8758'
const keyLocation = production + '/' + key + '.txt'

// Call after checking all live pages. Opt in with a single commit-message line:
// IndexNow: / /services/websites/ /sw/huduma/tovuti/
export async function notifyChanges(urls, origin) {
  const env = process.env
  if (origin !== production || env.GITHUB_ACTIONS !== 'true' ||
      env.GITHUB_EVENT_NAME !== 'push' || env.GITHUB_REF !== 'refs/heads/main' ||
      !env.GITHUB_EVENT_PATH || !env.GITHUB_SHA) return

  const event = JSON.parse(await readFile(env.GITHUB_EVENT_PATH, 'utf8'))
  if (event.ref !== env.GITHUB_REF || event.after !== env.GITHUB_SHA ||
      event.head_commit?.id !== env.GITHUB_SHA || event.deleted ||
      typeof event.head_commit.message !== 'string') return

  const markers = event.head_commit.message.split(/\r?\n/).filter(line => line.startsWith('IndexNow: '))
  if (markers.length === 0) return
  if (markers.length !== 1) throw new Error('IndexNow requires one line of sitemap paths.')

  const sitemap = new Set(urls)
  const paths = [...new Set(markers[0].slice('IndexNow: '.length).trimEnd().split(/[ \t]+/))]
  const urlList = paths.map(path => {
    const target = production + path
    if (!path.startsWith('/') || path.startsWith('//') || /[?#\\\s]/.test(path) ||
        !sitemap.has(target) || new URL(target).href !== target) {
      throw new Error('IndexNow accepts only exact paths from the verified production sitemap.')
    }
    return target
  })
  if (urlList.length > 10000) throw new Error('IndexNow request exceeds 10,000 URLs.')

  const check = await fetch(keyLocation, {redirect:'error', signal:AbortSignal.timeout(15000)})
  if (check.status !== 200) throw new Error('IndexNow verification file returned HTTP ' + check.status)
  if ((await check.text()).trim() !== key) throw new Error('IndexNow public verification file mismatch.')

  const response = await fetch(endpoint, {
    method:'POST', redirect:'error', signal:AbortSignal.timeout(20000),
    headers:{'Content-Type':'application/json; charset=utf-8'},
    body:JSON.stringify({host:new URL(production).hostname, key, keyLocation, urlList})
  })
  if (response.status !== 200 && response.status !== 202) {
    throw new Error('IndexNow submission returned HTTP ' + response.status)
  }
  const status = response.status === 200 ? 'received' : 'accepted, key validation pending'
  console.log('IndexNow HTTP ' + response.status + ' (' + status + ') for ' + urlList.length + ' URL(s). Indexing is not guaranteed.')
}
