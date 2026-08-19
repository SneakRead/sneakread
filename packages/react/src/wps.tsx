import type { ReactNode } from 'react'
import './wps.css'

export type WpsChromeLabels = {
  home: string
  newTab: string
  menus: readonly string[]
  search: string
  synced: string
  share: string
  vip: string
  message: string
  paste: string
  cut: string
  copy: string
  painter: string
  fontName: string
  fontSize: string
  styles: readonly string[]
  find: string
  select: string
  spell: string
  saved: string
  pageLabel: (pages: number) => string
  wordsLabel: (words: number) => string
  tools: readonly string[]
}

export type WpsFrameProps = {
  fileName: string
  wordCount?: number
  pages?: number
  accountInitial?: string
  logo?: ReactNode
  fileMenu?: ReactNode
  controls?: ReactNode
  labels?: Partial<WpsChromeLabels>
  children: ReactNode
}

const defaults: WpsChromeLabels = {
  home: 'Home',
  newTab: 'New tab',
  menus: ['Menu', 'Home', 'Insert', 'Page', 'References', 'Review', 'View', 'Tools', 'Premium'],
  search: 'Search commands, templates',
  synced: 'Synced to cloud',
  share: 'Share',
  vip: 'Go Premium',
  message: 'Messages',
  paste: 'Paste',
  cut: 'Cut',
  copy: 'Copy',
  painter: 'Painter',
  fontName: 'Calibri',
  fontSize: '11',
  styles: ['Normal', 'Heading 1', 'Heading 2', 'Heading 3'],
  find: 'Find & Replace',
  select: 'Select',
  spell: 'Spell Check',
  saved: 'Saved',
  pageLabel: (pages) => `Page: 1/${pages}`,
  wordsLabel: (words) => `Words: ${words}`,
  tools: ['History', 'Comment', 'Read Aloud', 'Eye Protection', 'View on Phone', 'More'],
}

const paths: Record<string, string> = {
  home: 'M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  plus: 'M12 5v14M5 12h14',
  x: 'm6 6 12 12M18 6 6 18',
  search: 'm20 20-4.5-4.5M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z',
  share: 'M14 5h5v5M19 5l-9 9M19 13v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4',
  cloud: 'M7 18h10a4 4 0 0 0 .7-7.9A6 6 0 0 0 6.2 9.2 4.5 4.5 0 0 0 7 18Z',
  paste: 'M8 5h8v3H8zM6 7H4v13h12v-2M8 10h12v10H8z',
  cut: 'm6 6 12 12M18 6 6 18M6 6h.01M6 18h.01',
  copy: 'M8 8h11v11H8zM5 16H4V5h11v1',
  brush: 'm14 4 6 6M5 19l3-3 9-9 3 3-9 9-3 1z',
  down: 'm6 9 6 6 6-6',
  list: 'M9 6h10M9 12h10M9 18h10M4 6h.01M4 12h.01M4 18h.01',
  align: 'M4 6h16M4 12h11M4 18h16',
  check: 'm5 12 4 4L19 6',
  minus: 'M5 12h14',
  history: 'M3 12a9 9 0 1 0 3-6.7M3 4v5h5',
  comment: 'M20 11.5a7.5 7.5 0 0 1-9.5 7.2L5 20l1.3-4A7.5 7.5 0 1 1 20 11.5Z',
  volume: 'M4 10v4h4l5 4V6l-5 4H4ZM17 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11',
  moon: 'M20 15.5A8 8 0 0 1 8.5 4 8.1 8.1 0 1 0 20 15.5Z',
  phone: 'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z M10 18h4',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  file: 'M6 3h8l4 4v14H6zM14 3v5h5',
  book: 'M5 4.5A2.5 2.5 0 0 1 7.5 2H20v17H7.5A2.5 2.5 0 0 0 5 21.5zM5 4.5v17',
}

function Icon({ name, size = 16 }: { name: string; size?: number }) {
  return <svg className="sr-wps-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name] ?? paths.search} /></svg>
}

export function WpsLogo({ size = 26 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true"><rect x="1.5" y="1.5" width="45" height="45" rx="10.5" fill="#e33e38" /><path fill="#fff" d="M8 16h5.6l3.7 10.9L21.2 16h5.6l3.9 10.9L34.4 16H40l-6.8 17h-5.1L24 21.9 19.9 33h-5.1L8 16z" /></svg>
}

function WindowButtons() {
  return <div className="win-buttons" aria-hidden="true"><span className="win-btn">—</span><span className="win-btn">□</span><span className="win-btn win-close">×</span></div>
}

export function WpsFrame({ fileName, wordCount = 0, pages = 1, accountInitial = 'M', logo, fileMenu, controls, labels: overrides, children }: WpsFrameProps) {
  const labels = { ...defaults, ...overrides }
  return <div className="sr-wps">
    <div className="sr-wps-tabbar">
      <span className="sr-wps-logo">{logo ?? <WpsLogo size={22} />}</span>
      <div className="sr-wps-tabs"><span className="sr-wps-tab sr-wps-tab-home"><Icon name="home" size={14} />{labels.home}</span><div className="sr-wps-tab is-active" title={fileName}><span className="sr-wps-doc-glyph">W</span><span className="sr-wps-tab-name">{fileName}</span><span className="sr-wps-tab-x"><Icon name="x" size={13} /></span></div><span className="sr-wps-tab-add" aria-label={labels.newTab}><Icon name="plus" size={15} /></span></div>
      <div className="sr-wps-tabbar-right">{controls}<span className="sr-wps-crown" title={labels.vip}>♛</span><span className="sr-wps-bell" title={labels.message}>●</span><span className="sr-wps-account">{accountInitial.trim().charAt(0).toUpperCase() || 'M'}</span><WindowButtons /></div>
    </div>
    <div className="sr-wps-menurow"><nav className="sr-wps-menus" aria-label="Menus">{labels.menus.map((menu, index) => <span key={menu} className={`sr-wps-menu${index === 0 ? ' sr-wps-menu-file' : index === 1 ? ' is-active' : index === labels.menus.length - 1 ? ' sr-wps-menu-vip' : ''}`} data-appmenu={index === 0 ? 'file' : undefined}>{index === 0 ? fileMenu ?? menu : menu}{index === 0 && <Icon name="down" size={11} />}</span>)}</nav><div className="sr-wps-menurow-right"><span className="sr-wps-searchbox"><Icon name="search" size={13} />{labels.search}</span><span className="sr-wps-cloud" title={labels.synced}><Icon name="cloud" size={16} /></span><span className="sr-wps-sharebtn"><Icon name="share" size={12} />{labels.share}</span></div></div>
    <div className="sr-wps-ribbon"><div className="sr-wps-group"><span className="sr-wps-btn-big"><Icon name="paste" size={22} /><span className="sr-wps-btn-big-label">{labels.paste}<Icon name="down" size={10} /></span></span><div className="sr-wps-minicol"><span className="sr-wps-mini"><Icon name="cut" size={13} />{labels.cut}</span><span className="sr-wps-mini"><Icon name="copy" size={13} />{labels.copy}</span><span className="sr-wps-mini"><Icon name="brush" size={13} />{labels.painter}</span></div></div><div className="sr-wps-group"><div className="sr-wps-col"><div className="sr-wps-row"><span className="sr-wps-fontbox">{labels.fontName}<Icon name="down" size={11} /></span><span className="sr-wps-sizebox">{labels.fontSize}<Icon name="down" size={11} /></span><span className="sr-wps-ic">A↑</span><span className="sr-wps-ic">A↓</span></div><div className="sr-wps-row"><span className="sr-wps-ic"><b>B</b></span><span className="sr-wps-ic"><i>I</i></span><span className="sr-wps-ic"><u>U</u></span><span className="sr-wps-ic">S</span><span className="sr-wps-ic">x²</span><span className="sr-wps-ic">⌫</span><span className="sr-wps-ic">▰</span><span className="sr-wps-ic">A</span></div></div></div><div className="sr-wps-group"><div className="sr-wps-row"><span className="sr-wps-ic"><Icon name="list" /></span><span className="sr-wps-ic">1≡</span><span className="sr-wps-ic">⇤</span><span className="sr-wps-ic">⇥</span></div><div className="sr-wps-row"><span className="sr-wps-ic is-on"><Icon name="align" /></span><span className="sr-wps-ic">≡</span><span className="sr-wps-ic">≡</span><span className="sr-wps-ic">≡</span></div></div><div className="sr-wps-group sr-wps-group-styles">{labels.styles.map((style, index) => <span key={style} className={`sr-wps-style${index === 0 ? ' is-active' : ''}`}>{style}</span>)}<span className="sr-wps-style-more"><Icon name="down" size={12} /></span></div><div className="sr-wps-group"><div className="sr-wps-minicol"><span className="sr-wps-mini"><Icon name="search" size={13} />{labels.find}<Icon name="down" size={10} /></span><span className="sr-wps-mini">⌁ {labels.select}<Icon name="down" size={10} /></span></div></div></div>
    <div className="sr-wps-ruler" aria-hidden="true"><div className="sr-wps-ruler-inner" /></div>
    <div className="sr-wps-canvaswrap"><div className="sr-wps-canvas"><article className="sr-wps-paper markdown-body">{children}</article></div><div className="sr-wps-sidetools">{(['history', 'comment', 'volume', 'moon', 'phone', 'more'] as const).map((icon, index) => <button key={labels.tools[index]} type="button" title={labels.tools[index]} aria-label={labels.tools[index]}><Icon name={icon} size={16} /></button>)}</div></div>
    <div className="sr-wps-status"><span>{labels.pageLabel(pages)}</span><span>{labels.wordsLabel(wordCount)}</span><span className="sr-wps-status-item">✓ {labels.spell}</span><span className="sr-wps-status-item"><Icon name="check" size={13} />{labels.saved}</span><div className="sr-wps-status-right"><button type="button" className="sr-wps-view is-on" aria-label="Page view"><Icon name="file" size={14} /></button><button type="button" className="sr-wps-view" aria-label="Read view"><Icon name="book" size={14} /></button><button type="button" className="sr-wps-zoombtn" aria-label="Zoom out"><Icon name="minus" size={12} /></button><span className="sr-wps-zoomtrack" aria-hidden="true"><i /></span><button type="button" className="sr-wps-zoombtn" aria-label="Zoom in"><Icon name="plus" size={12} /></button><span className="sr-wps-zoompct">100%</span></div></div>
  </div>
}
