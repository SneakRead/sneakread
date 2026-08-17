import type { ReactNode } from 'react'
import {
  Add20Regular,
  Archive20Regular,
  ArrowLeft20Regular,
  ArrowRight20Regular,
  CalendarLtr24Regular,
  Delete20Regular,
  Drafts20Regular,
  Grid24Regular,
  MailInbox20Regular,
  MoreHorizontal20Regular,
  QuestionCircle24Regular,
  Search20Regular,
  Send20Regular,
  Settings24Regular,
  Star20Regular,
} from '@fluentui/react-icons'
import './gmail.css'

export type GmailFrameLabels = {
  appName: string
  menu: string
  search: string
  searchOptions: string
  support: string
  settings: string
  apps: string
  account: string
  compose: string
  inbox: string
  starred: string
  snoozed: string
  sent: string
  drafts: string
  more: string
  labels: string
}

export type GmailFrameProps = {
  logo?: ReactNode
  fileMenu?: ReactNode
  controls?: ReactNode
  labels?: Partial<GmailFrameLabels>
  content: ReactNode
}

const DEFAULT_LABELS: GmailFrameLabels = {
  appName: 'Gmail', menu: 'Main menu', search: 'Search mail', searchOptions: 'Show search options', support: 'Support', settings: 'Settings', apps: 'Google apps', account: 'Google Account', compose: 'Compose', inbox: 'Inbox', starred: 'Starred', snoozed: 'Snoozed', sent: 'Sent', drafts: 'Drafts', more: 'More', labels: 'Labels',
}

function GmailLogo({ size = 40 }: { size?: number }) {
  return <svg className="gm-logo-mark" width={size} height={size} viewBox="52 31 88 88" aria-hidden="true"><path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" /><path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" /><path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" /><path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" /><path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" /></svg>
}

function GmailIcon({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`gm-icon ${className}`} aria-hidden="true">{children}</span>
}

export function GmailFrame({ logo, fileMenu, controls, labels: overrides, content }: GmailFrameProps) {
  const labels = { ...DEFAULT_LABELS, ...overrides }
  const nav = [[labels.inbox, <MailInbox20Regular key="inbox" />, '12', true], [labels.starred, <Star20Regular key="starred" />, '', false], [labels.snoozed, <span key="snoozed">◷</span>, '', false], [labels.sent, <Send20Regular key="sent" />, '', false], [labels.drafts, <Drafts20Regular key="drafts" />, '2', false], [labels.more, <span key="more">⌄</span>, '', false]] as const
  return (
    <div className="sr-gmail">
      <header className="gm-topbar">
        <div className="gm-top-left"><button type="button" className="gm-iconbtn gm-burger" data-appmenu="file" aria-label={labels.menu}>{fileMenu ?? <span className="gm-hamburger">☰</span>}</button><span className="gm-logo">{logo ?? <GmailLogo />}<span className="gm-logo-text">{labels.appName}</span></span></div>
        <div className="gm-search"><button type="button" className="gm-iconbtn gm-search-btn" aria-label={labels.search}><Search20Regular /></button><span className="gm-search-hint">{labels.search}</span><button type="button" className="gm-iconbtn gm-search-btn" aria-label={labels.searchOptions}><span>⚙</span></button></div>
        <div className="gm-top-right"><button type="button" className="gm-iconbtn" aria-label={labels.support}><QuestionCircle24Regular /></button><button type="button" className="gm-iconbtn" aria-label={labels.settings}><Settings24Regular /></button><button type="button" className="gm-iconbtn" aria-label={labels.apps}><Grid24Regular /></button>{controls}<button type="button" className="gm-me" aria-label={labels.account}>M</button></div>
      </header>
      <nav className="gm-nav">
        <button type="button" className="gm-compose"><span className="gm-compose-glyph">✎</span>{labels.compose}</button>
        <div className="gm-nav-list">{nav.map(([label, icon, count, active]) => <button key={label} type="button" className={active ? 'gm-nav-item is-active' : 'gm-nav-item'}><GmailIcon>{icon}</GmailIcon><span className="gm-nav-label">{label}</span>{count ? <em className="gm-nav-count">{count}</em> : null}</button>)}</div>
        <div className="gm-labels-head"><span>{labels.labels}</span><button type="button" className="gm-iconbtn gm-labels-add" aria-label="Create new label"><Add20Regular /></button></div>
        <div className="gm-nav-list"><button type="button" className="gm-nav-item gm-label-item"><span className="gm-label-dot" style={{ background: '#4285f4' }} /><span className="gm-nav-label">Work</span></button><button type="button" className="gm-nav-item gm-label-item"><span className="gm-label-dot" style={{ background: '#34a853' }} /><span className="gm-nav-label">Newsletters</span></button><button type="button" className="gm-nav-item gm-label-item"><span className="gm-label-dot" style={{ background: '#f9ab00' }} /><span className="gm-nav-label">Receipts</span></button></div>
      </nav>
      <main className="gm-main">
        <div className="gm-card">
          <div className="gm-toolbar"><button type="button" className="gm-iconbtn gm-tool" aria-label="Back to Inbox"><ArrowLeft20Regular /></button><span className="gm-tool-sep" /><button type="button" className="gm-iconbtn gm-tool" aria-label="Archive"><Archive20Regular /></button><button type="button" className="gm-iconbtn gm-tool" aria-label="Delete"><Delete20Regular /></button><button type="button" className="gm-iconbtn gm-tool" aria-label="More"><MoreHorizontal20Regular /></button><div className="gm-toolbar-right"><span className="gm-pager">1 of 1,024</span><button type="button" className="gm-iconbtn gm-tool" aria-label="Newer" disabled><ArrowLeft20Regular /></button><button type="button" className="gm-iconbtn gm-tool" aria-label="Older"><ArrowRight20Regular /></button></div></div>
          <div className="gm-mail">{content}</div>
        </div>
      </main>
      <aside className="gm-panel"><button type="button" className="gm-iconbtn gm-panel-btn" aria-label="Calendar"><CalendarLtr24Regular /></button><button type="button" className="gm-iconbtn gm-panel-btn" aria-label="Tasks"><span>✓</span></button><span className="gm-panel-sep" /><button type="button" className="gm-iconbtn gm-panel-btn" aria-label="Get add-ons"><Add20Regular /></button></aside>
    </div>
  )
}
