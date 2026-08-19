import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { fileURLToPath } from 'node:url'
import { readdir, readFile } from 'node:fs/promises'
import { dirname, extname, isAbsolute, relative, resolve, sep } from 'node:path'
import ts from 'typescript'

const execFileAsync = promisify(execFile)
const packageUrl = new URL('.', import.meta.url)
const packageDirectory = fileURLToPath(packageUrl)
const sourceDirectory = resolve(packageDirectory, 'src')
const distDirectory = resolve(packageDirectory, 'dist')
const pkg = JSON.parse(await readFile(new URL('package.json', packageUrl), 'utf8'))
const license = await readFile(new URL('LICENSE', packageUrl), 'utf8')

function isWithin(parent, candidate) {
  const path = relative(parent, candidate)
  return path === '' || (path !== '..' && !path.startsWith(`..${sep}`) && !isAbsolute(path))
}

function relativePath(parent, candidate) {
  return relative(parent, candidate).split(sep).join('/')
}

async function filesUnder(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  return (await Promise.all(entries.map(async (entry) => {
    const path = resolve(directory, entry.name)
    return entry.isDirectory() ? filesUnder(path) : [path]
  }))).flat()
}

function moduleSpecifiers(fileName, source, scriptKind) {
  const ast = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, scriptKind)
  const specifiers = []
  const add = (node) => {
    if (node && ts.isStringLiteralLike(node)) specifiers.push(node.text)
  }

  function visit(node) {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) add(node.moduleSpecifier)
    if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument)) add(node.argument.literal)
    if (ts.isImportEqualsDeclaration(node) && ts.isExternalModuleReference(node.moduleReference)) {
      add(node.moduleReference.expression)
    }
    if (ts.isCallExpression(node)) {
      if (node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments.length >= 1) add(node.arguments[0])
      if (node.expression.kind === ts.SyntaxKind.Identifier && node.expression.text === 'require' && node.arguments.length === 1) add(node.arguments[0])
    }
    ts.forEachChild(node, visit)
  }

  visit(ast)
  return specifiers
}

function isRelativeSpecifier(specifier) {
  return specifier.startsWith('./') || specifier.startsWith('../')
}

function forbiddenSpecifier(specifier) {
  return /(?:^|[/])(?:src|reader|core|analytics|storage|monaco(?:-editor)?)(?:[/]|$)|(?:^|[/])@monaco-editor(?:[/]|$)|react-dom/i.test(specifier)
}

const packageDependencies = new Set([
  ...Object.keys(pkg.dependencies ?? {}),
  ...Object.keys(pkg.peerDependencies ?? {}),
])

function assertPackageSpecifier(specifier, context) {
  assert(!forbiddenSpecifier(specifier), `${context} has forbidden import: ${specifier}`)
  if (!isRelativeSpecifier(specifier)) {
    assert([...packageDependencies].some((dependency) => specifier === dependency || specifier.startsWith(`${dependency}/`)), `${context} has undeclared dependency: ${specifier}`)
  }
}

function sourceImportTarget(fileName, specifier) {
  if (!isRelativeSpecifier(specifier)) return null
  const target = resolve(dirname(fileName), specifier)
  assert(isWithin(sourceDirectory, target), `${relativePath(sourceDirectory, fileName)} imports outside packages/react/src: ${specifier}`)
  return target
}

function resolveDistImport(fileName, specifier, files, declaration = false) {
  if (!isRelativeSpecifier(specifier)) return null
  const target = resolve(dirname(fileName), specifier)
  if (!isWithin(distDirectory, target)) return null

  const candidates = [
    target,
    ...(declaration ? [`${target}.d.ts`, `${target}.js`] : [`${target}.js`, `${target}.d.ts`]),
    `${target}.css`,
    resolve(target, 'index.js'),
    resolve(target, 'index.d.ts'),
  ]
  return candidates.find((candidate) => files.has(relativePath(distDirectory, candidate))) ?? null
}

function sourceEntryName(target, sourceEntries) {
  for (const [name, entry] of sourceEntries) {
    if (target === entry || `${target}.tsx` === entry) return name
  }
  return null
}

function assertSourceImports(sourceFiles, sourceEntries) {
  for (const fileName of sourceFiles) {
    const source = ts.sys.readFile(fileName) ?? ''
    for (const specifier of moduleSpecifiers(fileName, source, fileName.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS)) {
      assert(!forbiddenSpecifier(specifier), `${relativePath(sourceDirectory, fileName)} has forbidden import: ${specifier}`)
      const target = sourceImportTarget(fileName, specifier)
      if (!target) continue

      const entryName = sourceEntryName(target, sourceEntries)
      if (entryName && relativePath(sourceDirectory, fileName) !== 'index.ts' && !fileName.endsWith(`/${entryName}.tsx`)) {
        assert.fail(`${relativePath(sourceDirectory, fileName)} imports sibling skin entry: ${specifier}`)
      }
    }
  }
}

function assertDeclarations(skinNames, declarationFiles, distFiles) {
  const declarationSet = new Set(declarationFiles)
  for (const skin of skinNames) assert(declarationSet.has(`${skin}.d.ts`), `missing declaration artifact: ${skin}.d.ts`)
  for (const relativeFile of declarationFiles) {
    const fileName = resolve(distDirectory, relativeFile)
    const skin = skinNames.find((name) => relativeFile === `${name}.d.ts`)
    const source = ts.sys.readFile(fileName) ?? ''
    for (const specifier of moduleSpecifiers(fileName, source, ts.ScriptKind.TS)) {
      assertPackageSpecifier(specifier, relativeFile)
      if (!isRelativeSpecifier(specifier)) continue
      const target = resolveDistImport(fileName, specifier, distFiles, true)
      assert(target, `${relativeFile} has unresolved relative import: ${specifier}`)
      const targetRelative = relativePath(distDirectory, target)
      assert(isWithin(distDirectory, target), `${relativeFile} imports outside dist: ${specifier}`)
      assert(!/^src(?:\/|$)/i.test(targetRelative), `${relativeFile} imports source path: ${specifier}`)
      for (const sibling of skin ? skinNames : []) {
        const targetStem = targetRelative.replace(/\.(?:d\.ts|js|css)$/, '')
        if (sibling !== skin) assert.notEqual(targetStem, sibling, `${relativeFile} imports sibling skin: ${specifier}`)
      }
    }
  }
}

function findDelimiter(css, start, end) {
  let quote = ''
  let parens = 0
  let brackets = 0
  for (let index = start; index < end; index += 1) {
    const character = css[index]
    if (quote) {
      if (character === '\\') index += 1
      else if (character === quote) quote = ''
      continue
    }
    if (character === '/' && css[index + 1] === '*') {
      const commentEnd = css.indexOf('*/', index + 2)
      index = commentEnd < 0 ? end : commentEnd + 1
      continue
    }
    if (character === '"' || character === "'") quote = character
    else if (character === '(') parens += 1
    else if (character === ')') parens = Math.max(0, parens - 1)
    else if (character === '[') brackets += 1
    else if (character === ']') brackets = Math.max(0, brackets - 1)
    else if (parens === 0 && brackets === 0 && (character === '{' || character === ';' || character === '}')) {
      return { index, kind: character }
    }
  }
  return null
}

function closingBrace(css, start, end) {
  let quote = ''
  let depth = 0
  for (let index = start; index < end; index += 1) {
    const character = css[index]
    if (quote) {
      if (character === '\\') index += 1
      else if (character === quote) quote = ''
      continue
    }
    if (character === '/' && css[index + 1] === '*') {
      const commentEnd = css.indexOf('*/', index + 2)
      index = commentEnd < 0 ? end : commentEnd + 1
      continue
    }
    if (character === '"' || character === "'") quote = character
    else if (character === '{') depth += 1
    else if (character === '}') {
      if (depth === 0) return index
      depth -= 1
    }
  }
  return -1
}

function selectors(prelude) {
  const result = []
  let start = 0
  let quote = ''
  let parens = 0
  let brackets = 0
  for (let index = 0; index < prelude.length; index += 1) {
    const character = prelude[index]
    if (quote) {
      if (character === '\\') index += 1
      else if (character === quote) quote = ''
      continue
    }
    if (character === '"' || character === "'") quote = character
    else if (character === '(') parens += 1
    else if (character === ')') parens = Math.max(0, parens - 1)
    else if (character === '[') brackets += 1
    else if (character === ']') brackets = Math.max(0, brackets - 1)
    else if (character === ',' && parens === 0 && brackets === 0) {
      result.push(prelude.slice(start, index).trim())
      start = index + 1
    }
  }
  result.push(prelude.slice(start).trim())
  return result.filter(Boolean)
}

function hasNamespaceBoundary(selector, namespace) {
  const next = selector[namespace.length]
  return next === undefined || /[-\s.#:[\]>+~*]/.test(next)
}

function validateCssBlock(css, start, end, namespace, keyframes = false) {
  let cursor = start
  while (cursor < end) {
    const delimiter = findDelimiter(css, cursor, end)
    if (!delimiter || delimiter.kind === '}') return
    if (delimiter.kind === ';') {
      assert(!css.slice(cursor, delimiter.index).trim().startsWith('@'), `unsafe CSS at-rule in ${namespace}: ${css.slice(cursor, delimiter.index).trim()}`)
      cursor = delimiter.index + 1
      continue
    }

    const prelude = css.slice(cursor, delimiter.index).trim()
    const close = closingBrace(css, delimiter.index + 1, end)
    assert.notEqual(close, -1, `unclosed CSS rule for ${namespace}`)
    if (prelude.startsWith('@')) {
      const isKeyframes = /@(?:-[\w]+-)?keyframes\b/i.test(prelude)
      assert(/^@media\b/i.test(prelude) || isKeyframes, `unsafe CSS at-rule in ${namespace}: ${prelude}`)
      validateCssBlock(css, delimiter.index + 1, close, namespace, isKeyframes)
    } else if (!keyframes) {
      for (const selector of selectors(prelude)) {
        assert(selector.startsWith(namespace) && hasNamespaceBoundary(selector, namespace), `unscoped selector in ${namespace}: ${selector}`)
      }
      let bodyCursor = delimiter.index + 1
      while (bodyCursor < close) {
        const bodyDelimiter = findDelimiter(css, bodyCursor, close)
        if (!bodyDelimiter || bodyDelimiter.kind === '}') break
        assert.notEqual(bodyDelimiter.kind, '{', `CSS nesting is not allowed in ${namespace}`)
        bodyCursor = bodyDelimiter.index + 1
      }
    }
    cursor = close + 1
  }
}

function assertScopedCss(cssFiles, skinNames) {
  for (const skin of skinNames) {
    const css = ts.sys.readFile(resolve(distDirectory, `${skin}.css`)) ?? ''
    const namespace = `.sr-${skin}`
    assert(css.includes(namespace), `missing CSS namespace: ${namespace}`)
    validateCssBlock(css, 0, css.length, namespace)
  }
  assert(cssFiles.every((file) => skinNames.some((skin) => file === `${skin}.css`)), 'unexpected CSS artifact in dist')
}

function assertSkinDataAppMenu(skin, source) {
  assert.match(source, /data-appmenu/, `missing data-appmenu contract in ${skin}.js`)
}

function assertJavaScriptGraph(jsFiles, distFiles, skinNames) {
  const jsSet = new Set(jsFiles)
  const edges = new Map()

  for (const relativeFile of jsFiles) {
    const fileName = resolve(distDirectory, relativeFile)
    const source = ts.sys.readFile(fileName) ?? ''
    const entrySkin = skinNames.find((skin) => relativeFile === `${skin}.js`)
    if (entrySkin) assertSkinDataAppMenu(entrySkin, source)
    const imports = []
    for (const specifier of moduleSpecifiers(fileName, source, ts.ScriptKind.JS)) {
      assertPackageSpecifier(specifier, `dist/${relativeFile}`)
      if (!isRelativeSpecifier(specifier)) {
        const sibling = skinNames.find((skin) => specifier === `@sneakread/react/${skin}`)
        assert(!sibling, `dist/${relativeFile} imports skin entry: ${specifier}`)
        continue
      }
      const target = resolveDistImport(fileName, specifier, new Set(distFiles))
      assert(target && extname(target) === '.js', `dist/${relativeFile} has unresolved JS import: ${specifier}`)
      imports.push(relativePath(distDirectory, target))
    }
    edges.set(relativeFile, imports)
  }

  const entries = ['index.js', ...skinNames.map((skin) => `${skin}.js`)]
  for (const entry of entries) assert(jsSet.has(entry), `missing JS entry: ${entry}`)

  function reachable(entry) {
    const seen = new Set([entry])
    const queue = [entry]
    while (queue.length) {
      const current = queue.shift()
      for (const next of edges.get(current) ?? []) {
        if (!seen.has(next)) {
          seen.add(next)
          queue.push(next)
        }
      }
    }
    return seen
  }

  const reachableFromEntries = new Set()
  for (const entry of entries) {
    const reachableFiles = reachable(entry)
    for (const file of reachableFiles) reachableFromEntries.add(file)
    const entrySkin = skinNames.find((skin) => entry === `${skin}.js`)
    if (entrySkin) {
      for (const skin of skinNames) {
        if (skin !== entrySkin) assert(!reachableFiles.has(`${skin}.js`), `${entry} reaches sibling skin entry: ${skin}.js`)
      }
    }
  }
  for (const file of jsFiles) assert(reachableFromEntries.has(file), `unreachable stale JS artifact: ${file}`)
}

function visitReactTree(node, visit) {
  if (node == null || typeof node === 'boolean' || typeof node === 'string' || typeof node === 'number') return
  if (Array.isArray(node)) {
    for (const child of node) visitReactTree(child, visit)
    return
  }
  if (typeof node !== 'object' || !node.$$typeof || !node.props) return
  if (typeof node.type === 'function') {
    visitReactTree(node.type(node.props), visit)
    return
  }
  if (typeof node.type === 'symbol') {
    visitReactTree(node.props.children, visit)
    return
  }
  visit(node)
  visitReactTree(node.props.children, visit)
}

async function assertSlackRuntimeContract() {
  const [{ createServer }, reactModule] = await Promise.all([import('vite'), import('react')])
  const React = reactModule.default ?? reactModule
  const server = await createServer({
    root: packageDirectory,
    server: { middlewareMode: true },
    ssr: { noExternal: ['@fluentui/react-icons'] },
    logLevel: 'error',
  })
  try {
    const { SlackFrame } = await server.ssrLoadModule('/dist/slack.js')
    const home = () => {}
    const render = (props = {}) => {
      const nodes = []
      visitReactTree(SlackFrame({ children: React.createElement('p', null, 'contract'), ...props }), (node) => nodes.push(node))
      return nodes
    }
    const ownerCount = (nodes) => nodes.filter((node) => node.props['data-appmenu'] === 'file')
    const hasClass = (node, className) => node.props.className?.split(' ').includes(className)
    const textContent = (node) => {
      let text = ''
      visitReactTree(node, (child) => {
        if (typeof child.props.children === 'string') text += child.props.children
      })
      return text
    }

    const defaultNodes = render()
    assert.equal(ownerCount(defaultNodes).length, 1, 'Slack default has one file owner')
    assert(defaultNodes.some((node) => hasClass(node, 'sl-rail-foot')), 'Slack default renders rail footer')
    assert(defaultNodes.some((node) => hasClass(node, 'sl-file-trigger') && node.props['data-appmenu'] === 'file'), 'Slack default uses sidebar file owner')

    const sidebarNodes = render({ fileMenu: React.createElement('button', null, 'Menu'), fileMenuPlacement: 'sidebar' })
    assert.equal(ownerCount(sidebarNodes).length, 1, 'Slack sidebar placement has one file owner')
    assert(ownerCount(sidebarNodes)[0].props.className === 'sl-file-trigger', 'Slack sidebar placement owns file menu in sidebar')
    assert(sidebarNodes.some((node) => node.type === 'button' && textContent(node) === 'Menu'), 'Slack sidebar file slot is rendered')

    const channelNodes = render({ fileMenu: React.createElement('button', null, 'Menu'), fileMenuPlacement: 'channel' })
    assert.equal(ownerCount(channelNodes).length, 1, 'Slack channel placement has one file owner')
    assert(ownerCount(channelNodes)[0].props.className === 'sl-chan-ic', 'Slack channel placement owns file menu in channel header')
    assert(channelNodes.some((node) => hasClass(node, 'sl-side-head') && textContent(node).includes('Project HQ')), 'Slack channel placement keeps workspace chrome')
    assert(channelNodes.some((node) => node.type === 'button' && textContent(node) === 'Menu'), 'Slack channel file slot is rendered')

    const undefinedFooterNodes = render({ railFooter: undefined })
    assert(undefinedFooterNodes.some((node) => hasClass(node, 'sl-rail-foot')), 'Slack undefined railFooter keeps default')
    const nullFooterNodes = render({ railFooter: null })
    assert(!nullFooterNodes.some((node) => hasClass(node, 'sl-rail-foot')), 'Slack null railFooter hides default')

    const homeNodes = render({ onHome: home })
    assert(homeNodes.some((node) => hasClass(node, 'sl-rail-btn') && hasClass(node, 'is-active') && node.props.onClick === home), 'Slack Home forwards callback')
  } finally {
    await server.close()
  }
}

async function assertPackContents(distFiles) {
  const result = await execFileAsync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], {
    cwd: packageDirectory,
    maxBuffer: 1024 * 1024,
  })
  const output = JSON.parse(result.stdout)
  const packedFiles = output[0]?.files?.map((file) => file.path) ?? []
  const expectedFiles = ['LICENSE', 'README.md', 'package.json', ...distFiles.map((file) => `dist/${file}`)].sort()
  assert.deepEqual(packedFiles.sort(), expectedFiles, 'npm pack contains stale or missing files')
}

if (process.argv.includes('--probe')) {
  assert.deepEqual(
    moduleSpecifiers('probe.ts', 'type X = import("../../../src/core/types").X; type Y = import("monaco-editor")', ts.ScriptKind.TS),
    ['../../../src/core/types', 'monaco-editor'],
  )
  const attributedImports = moduleSpecifiers(
    'probe.ts',
    'import("react-dom/client", {}); import("@monaco-editor/react", {}); import("./lark.js", {})',
    ts.ScriptKind.TS,
  )
  assert.deepEqual(attributedImports, ['react-dom/client', '@monaco-editor/react', './lark.js'])
  assert.throws(() => assertPackageSpecifier(attributedImports[0], 'probe'), /forbidden import/)
  assert.throws(() => assertPackageSpecifier(attributedImports[1], 'probe'), /forbidden import/)
  assert.equal(attributedImports[2], './lark.js')
  assert.throws(() => validateCssBlock('.sr-wordevil{}', 0, 14, '.sr-word'), /unscoped selector/)
  assert.throws(() => validateCssBlock('.sr-word-a{body &{}}', 0, 20, '.sr-word'), /CSS nesting|unscoped selector/)
  const nestedAfterDeclaration = '.sr-word-a{color:red;body &{color:blue}}'
  assert.throws(() => validateCssBlock(nestedAfterDeclaration, 0, nestedAfterDeclaration.length, '.sr-word'), /CSS nesting/)
  assert.throws(() => validateCssBlock('@page{}', 0, 7, '.sr-word'), /unsafe CSS at-rule/)
  assert.doesNotThrow(() => validateCssBlock('@media (width > 1px){.sr-word-a{}}', 0, 35, '.sr-word'))
  assert.doesNotThrow(() => validateCssBlock('@keyframes fade{from{opacity:0}to{opacity:1}}', 0, 47, '.sr-word'))
  assert.throws(() => assertSkinDataAppMenu('word', 'export const frame = true'), /data-appmenu/)
  assert.doesNotThrow(() => assertSkinDataAppMenu('word', 'data-appmenu'))
  console.log('ImportType/CSS/data-appmenu probes passed')
  process.exit(0)
}

const sourceFiles = (await filesUnder(sourceDirectory)).filter((file) => /\.(?:ts|tsx)$/.test(file))
const sourceEntries = new Map((await readdir(sourceDirectory, { withFileTypes: true }))
  .filter((file) => file.isFile() && file.name.endsWith('.tsx'))
  .map((file) => [file.name.slice(0, -4), resolve(sourceDirectory, file.name)]))
const skinNames = [...sourceEntries.keys()]
const allDistFiles = (await filesUnder(distDirectory)).map((file) => relativePath(distDirectory, file)).sort()
const distFileSet = new Set(allDistFiles)
const declarationFiles = allDistFiles.filter((file) => file.endsWith('.d.ts'))
const jsFiles = allDistFiles.filter((file) => /\.(?:js|mjs|cjs)$/.test(file))
const cssFiles = allDistFiles.filter((file) => file.endsWith('.css'))
const requiredFiles = new Set(['index.js', 'index.d.ts', 'style.d.ts'])
for (const skin of skinNames) for (const extension of ['js', 'css', 'd.ts']) requiredFiles.add(`${skin}.${extension}`)
assert.deepEqual(allDistFiles.filter((file) => !requiredFiles.has(file) && !/^chunks\/[^/]+\.js$/.test(file)), [], 'unexpected dist artifact')
for (const file of requiredFiles) assert(distFileSet.has(file), `missing dist artifact: ${file}`)
assert.equal(pkg.dependencies?.react, undefined)
assert.equal(pkg.peerDependencies.react, '>=18')
assert.deepEqual(pkg.files.sort(), ['LICENSE', 'dist'])
assert.deepEqual(pkg.exports['./*'], { types: './dist/*.d.ts', import: './dist/*.js' })
assert.deepEqual(pkg.exports['./*/style.css'], { types: './dist/style.d.ts', default: './dist/*.css' })
assert.equal(pkg.exports['.'].import, './dist/index.js')
assert.equal(pkg.exports['./word'].import, './dist/word.js')
assert.equal(pkg.exports['./word'].types, './dist/word.d.ts')
assert.deepEqual(pkg.exports['./word/style.css'], { types: './dist/style.d.ts', default: './dist/word.css' })
assert.equal((await readFile(resolve(distDirectory, 'style.d.ts'), 'utf8')).trim(), 'export {}')
const slackDeclaration = await readFile(resolve(distDirectory, 'slack.d.ts'), 'utf8')
assert.match(slackDeclaration, /fileMenuPlacement\?: 'sidebar' \| 'channel';/)
assert.match(slackDeclaration, /onHome\?: \(\) => void;/)
assert.match(slackDeclaration, /railFooter\?: ReactNode;/)
assertSourceImports(sourceFiles, sourceEntries)
assertDeclarations(skinNames, declarationFiles, distFileSet)
assertJavaScriptGraph(jsFiles, allDistFiles, skinNames)
assertScopedCss(cssFiles, skinNames)
await assertSlackRuntimeContract()
await assertPackContents(allDistFiles)
assert.match(license, /MIT License/)
assert.match(license, /SneakRead/)

console.log(`React package contract passed for ${skinNames.join(', ')}`)
