import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const root = new URL('.', import.meta.url)
const pkg = JSON.parse(await readFile(new URL('package.json', root), 'utf8'))
const js = await readFile(new URL('dist/index.js', root), 'utf8')
const css = await readFile(new URL('dist/style.css', root), 'utf8')
const license = await readFile(new URL('LICENSE', root), 'utf8')

assert.equal(pkg.peerDependencies.react, '>=18')
assert.equal(pkg.exports['./word'].import, './dist/index.js')
assert.equal(pkg.exports['./word/style.css'], './dist/style.css')
assert.match(js, /data-appmenu/)
assert.doesNotMatch(js, /monaco|reader|analytics|react-dom|src\/(App|core)/i)
assert.match(css, /\.sr-word-embed/)
assert.doesNotMatch(css, /(^|[,{])\s*(body|:root|html)\b/)
assert.match(license, /MIT License/)
assert.match(license, /SneakRead/)

console.log('Word package contract passed')
