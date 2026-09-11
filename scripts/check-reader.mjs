#!/usr/bin/env node
/**
 * check-reader.mjs — regression guard for the reader's markdown cleanup.
 *
 * cleanReaderMarkdown() decides where a scraped page's navigation ends and its
 * body begins. That boundary is a heuristic, and it has broken in both
 * directions: too eager and a link-dense homepage is wiped down to its footer;
 * too shy and a short page keeps its entire sidebar. Both shapes are pinned
 * below so neither can come back unnoticed.
 *
 * Offline and deterministic — the cases are hand-written, not fetched. For the
 * live acceptance test against real URLs see verify-samples.mjs.
 *
 * Usage: node --experimental-strip-types scripts/check-reader.mjs
 * Exit code: 0 if every case passes, 1 otherwise.
 */

import assert from 'node:assert/strict'

const { cleanReaderMarkdown } = await import('../src/core/content.ts')

const lines = (markdown) =>
  cleanReaderMarkdown(markdown)
    .split('\n')
    .filter((line) => line.trim())

/** A wiki sidebar: dozens of short links, the article's own H1 dropped in the
 *  middle of it, then the skin's appearance panel — and a body too short to
 *  contain a single long paragraph to anchor on. */
const WIKI_SHORT = `Title: Moyu
URL Source: https://en.wikipedia.org/wiki/Moyu

Markdown Content:
- [x] Main menu

*   [Main page](https://en.wikipedia.org/wiki/Main_Page)
*   [Contents](https://en.wikipedia.org/wiki/Wikipedia:Contents)
*   [Current events](https://en.wikipedia.org/wiki/Portal:Current_events)
*   [Random article](https://en.wikipedia.org/wiki/Special:Random)
*   [About Wikipedia](https://en.wikipedia.org/wiki/Wikipedia:About)
*   [Contact us](https://en.wikipedia.org/wiki/Wikipedia:Contact_us)

[![Image 2](https://en.wikipedia.org/static/images/icons/enwiki.svg)![Image 3: Wikipedia](https://en.wikipedia.org/static/images/wordmark.svg)](https://en.wikipedia.org/wiki/Main_Page)

[Search](https://en.wikipedia.org/wiki/Special:Search)

Search

# Moyu

- [x] Tools

*   [What links here](https://en.wikipedia.org/wiki/Special:WhatLinksHere/Moyu)
*   [Permanent link](https://en.wikipedia.org/w/index.php?title=Moyu&oldid=1)
*   [Page information](https://en.wikipedia.org/w/index.php?title=Moyu&action=info)
*   [Cite this page](https://en.wikipedia.org/wiki/Special:CiteThisPage)

Appearance

Text

*   Small  Standard  Large

This page always uses small font size

Width

*   Standard  Wide

The content is as wide as possible for your browser window.

From Wikipedia, the free encyclopedia

**Moyu** may refer to:

*   Moyu, the edible corm of the konjac plant
*   [Karakax County](https://en.wikipedia.org/wiki/Karakax_County), in Xinjiang, China
`

/** A link-dense homepage: every headline is a link, so the first "paragraph"
 *  lives down in the footer. Trimming to it would delete the whole page. */
const HOMEPAGE = `Title: BBC News

Markdown Content:
## [The student behind the protests that forced an Indian minister to quit, after weeks of unrest](https://www.bbc.com/news/articles/a1)
## [New hurricane season record as a historic El Nino leaves the Atlantic eerily quiet this year](https://www.bbc.com/news/articles/a2)
## [Hong Kong activists sentenced to up to seven years in prison over the annual vigil they held](https://www.bbc.com/news/articles/a3)
## [Coach crash kills several people in the Swiss Alps as rescuers work through the night to help](https://www.bbc.com/news/articles/a4)
## [Princess Diana's revenge dress goes up for auction with bids expected to reach seven figures](https://www.bbc.com/news/articles/a5)
`

/** A 404 page: the same site menu, but what follows it is the body, announced
 *  by a heading. The heading must survive — it is the whole message. */
const ERROR_PAGE = `Title: Try searching for it instead

Markdown Content:
*   [Home](https://www.bbc.com/)
*   [News](https://www.bbc.com/news)
*   [Sport](https://www.bbc.com/sport)
*   [Business](https://www.bbc.com/business)
*   [Technology](https://www.bbc.com/technology)
*   [Culture](https://www.bbc.com/culture)

Site search

## Error 404 - Oops, the page you're looking for is no longer here

We can't find the page you're looking for. If you typed the address by hand, check it for typos and try again.
`

/** Nothing but menu. There is no body to find, so the page stays whole rather
 *  than being trimmed away to nothing. */
const LINK_LIST = `Title: Sitemap

Markdown Content:
*   [Home](https://example.com/)
*   [About](https://example.com/about)
*   [Blog](https://example.com/blog)
*   [Careers](https://example.com/careers)
*   [Contact](https://example.com/contact)
*   [Privacy](https://example.com/privacy)
`

const cases = [
  [
    'wiki sidebar is dropped from a page with no long paragraph',
    () => {
      const out = lines(WIKI_SHORT)
      assert.equal(out[0], 'From Wikipedia, the free encyclopedia')
      assert.ok(
        out.some((line) => line.includes('may refer to')),
        'the body survived',
      )
      assert.ok(
        !out.some((line) => line.includes('Main page') || line.includes('Permanent link')),
        'no menu item survived',
      )
      assert.ok(
        !out.some((line) => line.startsWith('Appearance') || line.startsWith('Width')),
        'no appearance-panel chrome survived',
      )
    },
  ],
  [
    'a link-dense homepage keeps every headline',
    () => {
      const headlines = lines(HOMEPAGE).filter((line) => line.startsWith('## ['))
      assert.equal(headlines.length, 5, 'all five headlines survived')
    },
  ],
  [
    "a 404 page keeps the heading that carries its message",
    () => {
      const out = lines(ERROR_PAGE)
      assert.ok(out[0].startsWith('## Error 404'), `body starts at the heading, got: ${out[0]}`)
      assert.ok(out.some((line) => line.startsWith("We can't find the page")))
      assert.ok(!out.some((line) => line.includes('[Business]')), 'the menu is gone')
    },
  ],
  [
    'a page that is nothing but links is left alone',
    () => {
      const out = lines(LINK_LIST)
      assert.ok(
        out.some((line) => line.includes('[Privacy]')),
        'the link list survived',
      )
    },
  ],
]

let failed = 0
for (const [name, run] of cases) {
  try {
    run()
    console.log(`  ok    ${name}`)
  } catch (err) {
    failed++
    console.log(`  FAIL  ${name}\n        ${err.message.split('\n').join('\n        ')}`)
  }
}
console.log(`\n${cases.length - failed}/${cases.length} passed`)
process.exit(failed ? 1 : 0)
