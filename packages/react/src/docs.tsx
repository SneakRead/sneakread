import type { ReactNode } from 'react'
import './docs.css'

export type DocsChromeLabels = {
  menus: readonly string[]
  share: string
  mode: string
  font: string
  fontSize: string
}

export type DocsFrameProps = {
  fileName: string
  accountInitial?: string
  logo?: ReactNode
  fileMenu?: ReactNode
  controls?: ReactNode
  labels?: Partial<DocsChromeLabels>
  children: ReactNode
}

const defaults: DocsChromeLabels = { menus: ['File', 'Edit', 'View', 'Insert', 'Format', 'Tools', 'Extensions', 'Help'], share: 'Share', mode: 'Editing', font: 'Arial', fontSize: '11' }
const paths: Record<string, string> = {
  search: 'm20 20-4.5-4.5M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z',
  undo: 'M9 8 5 12l4 4M5 12h8a6 6 0 0 1 6 6',
  redo: 'm15 8 4 4-4 4M19 12h-8a6 6 0 0 0-6 6',
  print: 'M6 9V4h12v5M6 17H4v-6h16v6h-2M6 14h12v6H6z',
  bold: 'M7 5h5a3 3 0 0 1 0 6H7zm0 6h6a4 4 0 0 1 0 8H7z',
  link: 'M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1-1',
  image: 'M4 5h16v14H4zM7 15l3-3 2 2 2-3 3 4M8 9h.01',
  list: 'M9 6h10M9 12h10M9 18h10M4 6h.01M4 12h.01M4 18h.01',
  align: 'M4 6h16M4 12h12M4 18h16',
  down: 'm6 9 6 6 6-6',
  up: 'm6 15 6-6 6 6',
  plus: 'M12 5v14M5 12h14',
}
function Icon({ name, size = 19 }: { name: string; size?: number }) { return <svg className="sr-docs-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name] ?? paths.search} /></svg> }
export function DocsLogo({ size = 40 }: { size?: number }) { return <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M13 4h16.5L40 14.5V42a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" /><path fill="#A1C2FA" d="M29.5 4 40 14.5h-9a1.5 1.5 0 0 1-1.5-1.5V4Z" /><path fill="#F1F5FE" d="M17 22h14v2H17v-2Zm0 5h14v2H17v-2Zm0 5h10v2H17v-2Z" /></svg> }

export function DocsFrame({ fileName, accountInitial = 'M', logo, fileMenu, controls, labels: overrides, children }: DocsFrameProps) {
  const labels = { ...defaults, ...overrides }
  return <div className="sr-docs">
    <div className="sr-docs-topbar"><span className="sr-docs-icon-wrap">{logo ?? <DocsLogo size={40} />}</span><div className="sr-docs-title-block"><div className="sr-docs-title-row"><div className="sr-docs-title">{fileName.replace(/\.[^.]+$/, '')}</div><span className="sr-docs-title-ic">☆</span><span className="sr-docs-title-ic">⌑</span><span className="sr-docs-title-ic">●</span></div><div className="sr-docs-menu">{labels.menus.map((menu, index) => <span key={menu} className={index === 0 ? 'sr-docs-clickable' : undefined} data-appmenu={index === 0 ? 'file' : undefined}>{index === 0 ? fileMenu ?? menu : menu}</span>)}</div></div><div className="sr-docs-actions">{controls}<button type="button" className="sr-docs-topic" aria-label="History">↶</button><button type="button" className="sr-docs-topic" aria-label="Comment history">◌</button><button type="button" className="sr-docs-topic sr-docs-video" aria-label="Call">▣</button><button type="button" className="sr-docs-share"><span>▣</span>{labels.share}</button><span className="sr-docs-avatar">{accountInitial.trim().charAt(0).toUpperCase() || 'M'}</span></div></div>
    <div className="sr-docs-toolbar"><span className="sr-docs-pill"><Icon name="search" /></span><span className="sr-docs-tool" aria-label="Undo"><Icon name="undo" /></span><span className="sr-docs-tool" aria-label="Redo"><Icon name="redo" /></span><span className="sr-docs-tool" aria-label="Print"><Icon name="print" /></span><span className="sr-docs-tool" aria-label="Spellcheck">✓</span><span className="sr-docs-tool" aria-label="Paint format">▰</span><span className="sr-docs-tool sr-docs-zoom">100%</span><span className="sr-docs-sep" /><span className="sr-docs-tool sr-docs-wide">Normal text <Icon name="down" /></span><span className="sr-docs-sep" /><span className="sr-docs-tool sr-docs-wide">{labels.font} <Icon name="down" /></span><span className="sr-docs-sep" /><span className="sr-docs-tool sr-docs-mini">−</span><span className="sr-docs-tool sr-docs-size">{labels.fontSize}</span><span className="sr-docs-tool sr-docs-mini">+</span><span className="sr-docs-sep" /><span className="sr-docs-tool"><b>B</b></span><span className="sr-docs-tool"><i>I</i></span><span className="sr-docs-tool"><u>U</u></span><span className="sr-docs-tool">A̲</span><span className="sr-docs-tool">▰</span><span className="sr-docs-sep" /><span className="sr-docs-tool"><Icon name="link" /></span><span className="sr-docs-tool">⊕</span><span className="sr-docs-tool"><Icon name="image" /></span><span className="sr-docs-sep" /><span className="sr-docs-tool"><Icon name="align" /></span><span className="sr-docs-tool">↕</span><span className="sr-docs-tool">☑</span><span className="sr-docs-tool"><Icon name="list" /></span><span className="sr-docs-toolbar-right"><span className="sr-docs-mode">✎ {labels.mode} <Icon name="down" /></span><span className="sr-docs-tool"><Icon name="up" /></span></span></div>
    <div className="sr-docs-canvas"><article className="sr-docs-page markdown-body">{children}</article></div>
  </div>
}
