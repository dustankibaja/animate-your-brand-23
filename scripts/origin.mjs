export const preview = process.env.VERCEL_ENV === 'preview' || process.env.SITE_PREVIEW === '1' ||
  Boolean(process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH !== (process.env.SITE_PRODUCTION_BRANCH || 'main'))
export const publicOrigin = 'https://www.kbsoftwares.site'
const configured = process.env.VERCEL_ENV === 'production' ? publicOrigin : process.env.SITE_URL || publicOrigin
const url = new URL(configured)
if(url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password)
  throw new Error('SITE_URL must be an HTTPS origin without a path, query or credentials')
export const origin = url.origin
