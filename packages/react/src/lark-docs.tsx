import type { ReactNode } from 'react'
import './lark-docs.css'

export type LarkDocsChromeLabels = { space: string; external: string; share: string; outline: string; shortcut: string; edited: string }
export type LarkDocsFrameProps = {
  title: string
  workspace?: string
  accountInitial?: string
  watermark?: string
  logo?: ReactNode
  fileMenu?: ReactNode
  controls?: ReactNode
  outline?: ReactNode
  actions?: ReactNode
  labels?: Partial<LarkDocsChromeLabels>
  children: ReactNode
}
const defaults: LarkDocsChromeLabels = { space: 'Wiki', external: 'External', share: 'Share', outline: 'Outline', shortcut: 'Add shortcut', edited: 'Last edited today' }
const paths: Record<string, string> = {
  menu: 'M4 6h16M4 12h16M4 18h16', home: 'M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z', right: 'm9 6 6 6-6 6', left: 'm15 6-6 6 6 6', search: 'm20 20-4.5-4.5M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z', plus: 'M12 5v14M5 12h14', bell: 'M6 17h12l-1.3-2.2V10a4.7 4.7 0 0 0-9.4 0v4.8zM10 20h4', more: 'M5 12h.01M12 12h.01M19 12h.01', globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18', bookmark: 'M6 4h12v16l-6-3-6 3z', pin: 'M8 4h8l-1 6 3 3-5 1v6h-2v-6l-5-1 3-3z', spark: 'm12 3 1.5 6.5L20 12l-6.5 1.5L12 20l-1.5-6.5L4 12l6.5-2z',
}
function Icon({ name, size = 18 }: { name: string; size?: number }) { return <svg className="sr-lark-docs-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name] ?? paths.more} /></svg> }
function watermarkImage(text: string) { const safe = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="170"><text x="120" y="90" font-family="sans-serif" font-size="14" fill="rgba(31,35,41,0.05)" text-anchor="middle" transform="rotate(-20 120 90)">${safe}</text></svg>`)}")` }

export function LarkDocsFrame({ title, workspace = 'Wiki', accountInitial = 'M', watermark, logo, fileMenu, controls, outline, actions, labels: overrides, children }: LarkDocsFrameProps) {
  const labels = { ...defaults, ...overrides }
  return <div className="sr-lark-docs">{watermark && <div className="ld-watermark" aria-hidden="true" style={{ backgroundImage: watermarkImage(watermark) }} />}
    <header className="ld-topbar"><div className="ld-top-left">{logo}<button type="button" className="ld-ic" aria-label="Menu"><Icon name="menu" /></button><button type="button" className="ld-ic" aria-label="Home"><Icon name="home" /></button><div className="ld-title-block"><div className="ld-crumbs"><span className="ld-crumb">{labels.space}</span><Icon name="right" size={13} /><span className="ld-crumb">{workspace}</span><Icon name="right" size={13} /><span className="ld-crumb ld-crumb-cur">{title}</span><span className="ld-badge">{labels.external}</span><span className="ld-pin"><Icon name="pin" size={13} /></span></div><div className="ld-meta"><span className="ld-shortcut"><Icon name="bookmark" size={13} />{labels.shortcut}</span><span className="ld-meta-edited">{labels.edited}</span></div></div></div><div className="ld-top-right"><button type="button" className="ld-share"><Icon name="globe" size={15} />{labels.share}</button>{controls}<button type="button" className="ld-ic" aria-label="Notifications"><Icon name="bell" /></button><button type="button" className="ld-ic" data-appmenu="file" aria-label="More">{fileMenu ?? <Icon name="more" />}</button><span className="ld-sep" /><button type="button" className="ld-ic" aria-label="Search"><Icon name="search" /></button><button type="button" className="ld-ic" aria-label="New"><Icon name="plus" /></button><span className="ld-avatar">{accountInitial.trim().charAt(0).toUpperCase() || 'M'}</span></div></header>
    <div className="ld-body">{outline && <aside className="ld-outline" aria-label={labels.outline}>{outline}</aside>}<div className="ld-canvas"><article className="ld-page markdown-body">{children}{actions}</article></div></div>
  </div>
}
