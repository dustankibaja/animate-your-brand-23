# KB Softwares

[KB Softwares](https://www.kbsoftwares.site/) is a software development and design studio in Dar es Salaam, Tanzania, founded by Dustan Kibaja. We build business websites, online shops, mobile apps and custom software. Our creative work includes branding, motion graphics and social media campaigns.

[Services](https://www.kbsoftwares.site/services/) · [Portfolio](https://www.kbsoftwares.site/work/) · [Company profile](https://www.kbsoftwares.site/profile/) · [Project enquiries](https://www.kbsoftwares.site/contact/)

## Selected work

| Project | Contribution | Evidence |
| --- | --- | --- |
| [Albastini](https://www.kbsoftwares.site/work/albastini/) | Website and campaign design for a Tanzanian card game | [Product website](https://albastnicardgame.vercel.app/) |
| [Gemineye](https://www.kbsoftwares.site/work/gemineye/) | Social creative, storyboard and motion preview | [Product](https://www.gemineye.app/) |
| [Winger](https://www.kbsoftwares.site/work/winger/) | Marketplace co-founded by Dustan, who leads technology | [Illustrative order flow](https://www.kbsoftwares.site/work/winger/#preview) |
| [GariLink](https://www.kbsoftwares.site/work/garilink/) | Founder contribution to a rental app | [Flutter implementation](https://github.com/dustankibaja/GariLink/tree/main/mobile_flutter) |
| [Football Intelligence](https://www.kbsoftwares.site/work/football-intelligence/) | Independent research on probability estimates | [Research documentation](https://github.com/dustankibaja/football-intelligence) |

## Studio profiles

[Clutch](https://clutch.co/profile/kb-softwares) · [GoodFirms](https://www.goodfirms.co/company/kb-softwares) · [The Manifest](https://themanifest.com/company/kb-softwares) · [Instagram](https://www.instagram.com/kbsoftwares.hq/)

## Development

Use Node.js 22 or 24. Install with `npm ci`, run `npm test` to build and validate the static output, then use `npm run preview` to view it. The static preview does not run the enquiry API.

The React pages in `flagship/` render to HTML before browser hydration. Project notes live in `flagship/cases.js`, studio identity and buyer questions in `flagship/studio.js`, and structured data in `scripts/discovery.mjs`. Keep source links public, label prototypes clearly and obtain permission before identifying private clients.

Production uses https://www.kbsoftwares.site/. Set `SITE_PREVIEW=1` to build a non-indexable preview. Run `node scripts/check-public-site.mjs https://www.kbsoftwares.site` after deployment to check the sitemap, metadata, robots rules and page responses.


## Website discovery

The English [web development page](https://www.kbsoftwares.site/services/websites/) and [Kiswahili page](https://www.kbsoftwares.site/sw/huduma/tovuti/) have their own canonical addresses and reciprocal language links. Legacy service links redirect to the matching service page.

To notify participating IndexNow engines after a meaningful update, add a standalone line such as `IndexNow: /services/websites/ /sw/huduma/tovuti/` to the main branch commit message. Only include paths that changed. The production check validates the public sitemap and verification file before submission. IndexNow acceptance confirms delivery only. Google Search Console tracks Google indexing separately.
