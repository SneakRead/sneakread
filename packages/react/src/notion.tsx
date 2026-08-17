import type { ReactNode } from 'react'
import './notion.css'

export type NotionChromeLabels = { home: string; private: string; addIcon: string; addCover: string; addDescription: string; listView: string; newPage: string; share: string; comments: string; addComment: string }
export type NotionFrameProps = {
  workspaceName: string
  databaseName: string
  title: string
  accountInitial?: string
  logo?: ReactNode
  fileMenu?: ReactNode
  controls?: ReactNode
  sidebar?: ReactNode
  rows?: ReactNode
  properties?: ReactNode
  pageTop?: ReactNode
  labels?: Partial<NotionChromeLabels>
  children: ReactNode
}
const defaults: NotionChromeLabels = { home: 'Home', private: 'Private', addIcon: 'Add icon', addCover: 'Add cover', addDescription: 'Add description', listView: 'List view', newPage: 'New', share: 'Share', comments: 'Comments', addComment: 'Add a comment…' }
const paths: Record<string, string> = { down: 'm6 9 6 6 6-6', right: 'm9 6 6 6-6 6', left: 'm15 6-6 6 6 6', plus: 'M12 5v14M5 12h14', list: 'M9 6h10M9 12h10M9 18h10M4 6h.01M4 12h.01M4 18h.01', search: 'm20 20-4.5-4.5M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z', more: 'M5 12h.01M12 12h.01M19 12h.01', link: 'M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1-1', lock: 'M6 10h12v10H6zM8 10V7a4 4 0 0 1 8 0v3', star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z', expand: 'm9 3-6 6m0-6h6M15 21l6-6m0 6h-6', language: 'M4 5h16M12 5v14M7 5c0 5 2 9 5 11 3-2 5-6 5-11', tag: 'M4 5h8l8 8-7 7-8-8zM8 9h.01', clock: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z', image: 'M4 5h16v14H4zM7 15l3-3 2 2 2-3 3 4', align: 'M4 6h16M4 12h12M4 18h16' }
function Icon({ name, size = 16 }: { name: string; size?: number }) { return <svg className="sr-notion-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name] ?? paths.more} /></svg> }
export function NotionLogo({ size = 20 }: { size?: number }) { return <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="3" width="38" height="42" rx="5" fill="#fff" stroke="#e6e5e1" strokeWidth="1.5" /><path d="M18 33V15l12 18V15" fill="none" stroke="#0f0f0f" strokeWidth="3.4" strokeLinecap="square" /></svg> }

export function NotionFrame({ workspaceName, databaseName, title, accountInitial = 'M', logo, fileMenu, controls, sidebar, rows, properties, pageTop, labels: overrides, children }: NotionFrameProps) {
  const labels = { ...defaults, ...overrides }
  return <div className="sr-notion">
    <aside className="nt-side"><div className="nt-ws"><span className="nt-ws-icon">{logo ?? <NotionLogo size={20} />}</span><span className="nt-ws-name">{workspaceName}</span><Icon name="down" size={14} /></div><div className="nt-tree">{sidebar}</div></aside>
    <section className="nt-db"><div className="nt-db-topbar"><span className="nt-crumb">{databaseName}</span><span className="nt-crumb-sep">·</span><span className="nt-crumb nt-crumb-muted"><Icon name="lock" size={12} />{labels.private}</span><Icon name="down" size={13} /></div><div className="nt-db-scroll"><div className="nt-db-adds"><span><span className="nt-notion-glyph">✦</span>{labels.addIcon}</span><span><Icon name="image" size={15} />{labels.addCover}</span><span><Icon name="align" size={15} />{labels.addDescription}</span></div><h1 className="nt-db-title">{databaseName}</h1><div className="nt-viewbar"><span className="nt-view is-active"><Icon name="list" size={15} />{labels.listView}<Icon name="down" size={13} /></span><span className="nt-view-tools"><span>≡</span><span>↕</span><span>ϟ</span><span>✦</span><Icon name="search" size={16} /><span>☷</span></span><span className="nt-new-btn">{labels.newPage}<Icon name="down" size={13} /></span></div><div className="nt-db-list">{rows}</div></div></section>
    <section className="nt-peek"><div className="nt-peek-bar"><span className="nt-peek-left"><Icon name="right" size={18} /><Icon name="expand" size={15} /></span><span className="nt-peek-right"><span className="nt-peek-translate"><Icon name="language" size={16} /></span><span className="nt-share"><Icon name="lock" size={13} />{labels.share}<Icon name="down" size={12} /></span>{controls}<Icon name="link" size={16} /><span>☆</span><span className="nt-peek-more" data-appmenu="file">{fileMenu ?? <Icon name="more" size={16} />}</span></span></div><div className="nt-peek-scroll"><div className="nt-peek-page">{pageTop}<h1 className="nt-title">{title}</h1><div className="nt-props">{properties}</div><div className="nt-comments"><span className="nt-comment-label">{labels.comments}</span><div className="nt-comment-add"><span className="nt-comment-av">{accountInitial.trim().charAt(0).toUpperCase() || 'M'}</span><span className="nt-comment-ph">{labels.addComment}</span></div></div><div className="nt-peek-divider" /><article className="nt-body">{children}</article></div></div></section>
  </div>
}
