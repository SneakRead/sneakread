import type { ReactNode } from 'react'
import type { FluentIcon } from '@fluentui/react-icons'
import {
  Add20Regular,
  Apps20Regular,
  AppFolder20Regular,
  Book20Regular,
  Calendar20Regular,
  Chat20Regular,
  Checkmark20Regular,
  ChevronDown20Regular,
  ContactCard20Regular,
  Document20Regular,
  DocumentText20Regular,
  Filter20Regular,
  Folder20Regular,
  Grid20Regular,
  Mail20Regular,
  Maximize20Regular,
  ChatMultiple20Regular,
  MoreHorizontal20Regular,
  PanelRight20Regular,
  People20Regular,
  PersonAdd20Regular,
  Pin20Regular,
  Rocket20Regular,
  Search20Regular,
  Send20Regular,
  Star20Regular,
  Video20Regular,
  EmojiSmileSlight20Regular,
  Mention20Regular,
  Cut20Regular,
  TextBold20Regular,
} from '@fluentui/react-icons'
import './lark.css'

export type LarkFrameLabels = {
  search: string
  messages: string
  more: string
  favorites: string
  wiki: string
  group: string
  memberCount: string
  accountInitial: string
  sendPlaceholder: string
  nav: readonly string[]
  shortcuts: readonly string[]
  strip: readonly string[]
  docs: string
  files: string
  pin: string
}

export type LarkChatRow = {
  name: string
  tag?: string
  tagKind?: 'ext' | 'bot' | 'gov' | 'ai'
  preview: string
  date: string
  active?: boolean
  muted?: boolean
  badge?: number
  hue?: number
  group?: boolean
  doc?: boolean
  logo?: boolean
}

export type LarkFrameProps = {
  children: ReactNode
  composer?: ReactNode
  fileMenu?: ReactNode
  logo?: ReactNode
  controls?: ReactNode
  chatRows?: readonly LarkChatRow[]
  labels?: Partial<LarkFrameLabels>
}

const DEFAULT_LABELS: LarkFrameLabels = {
  search: 'Search (⌘K)',
  messages: 'Messages',
  more: 'More',
  favorites: 'Favorites',
  wiki: 'Wiki',
  group: 'Project Team',
  memberCount: '5',
  accountInitial: 'M',
  sendPlaceholder: 'Message Project Team',
  nav: ['Messages', 'Calendar', 'Mail', 'Tasks', 'Base', 'Docs', 'Meetings', 'Community', 'Workplace', 'App Center', 'Contacts'],
  shortcuts: ['Quarterly plan — Doc', 'Product spec — Doc', 'Team weekly — Doc', 'Competitor analysis — Doc', 'Meeting notes — Doc', 'Onboarding guide — Doc'],
  strip: ['Project', 'Design', 'Ops', 'Eng', 'Product', 'All'],
  docs: 'Docs',
  files: 'Files',
  pin: 'Pin',
}

const DEFAULT_CHAT_ROWS: LarkChatRow[] = [
  { name: 'Project Team', preview: 'Project Team', date: 'Now', active: true, group: true },
  { name: 'Quarterly plan', tag: 'External', tagKind: 'ext', preview: 'A doc was shared with you', date: 'Yesterday', doc: true },
  { name: 'Approvals', tag: 'Bot', tagKind: 'bot', preview: 'One approval awaits you', date: 'Yesterday' },
  { name: 'Security Center', tag: 'Bot', tagKind: 'bot', preview: 'New device sign-in alert', date: '2d', badge: 2 },
]

const NAV: { label: string; Icon: FluentIcon; badge?: number }[] = [
  { label: 'Messages', Icon: Chat20Regular, badge: 60 },
  { label: 'Calendar', Icon: Calendar20Regular },
  { label: 'Mail', Icon: Mail20Regular, badge: 916 },
  { label: 'Tasks', Icon: Checkmark20Regular, badge: 9 },
  { label: 'Base', Icon: Grid20Regular },
  { label: 'Docs', Icon: Document20Regular },
  { label: 'Meetings', Icon: Video20Regular },
  { label: 'Community', Icon: Rocket20Regular },
  { label: 'Workplace', Icon: Apps20Regular },
  { label: 'App Center', Icon: AppFolder20Regular },
  { label: 'Contacts', Icon: ContactCard20Regular },
]
function Icon({ icon: Component, size = 20 }: { icon: FluentIcon; size?: number }) {
  return <Component fontSize={size} />
}

export function LarkLogo({ size = 30, className }: { size?: number; className?: string }) {
  const gid = 'sr-lark-grad'
  return <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true"><defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A5CFF" /><stop offset="1" stopColor="#3370FF" /></linearGradient></defs><rect width="48" height="48" rx="11" fill={`url(#${gid})`} /><path d="M11 29c6-2 10-7 12-14 4 7 3 15-3 19-3 2-7 1-9-5z" fill="#0ACE97" /><path d="M14 13c8-1 15 2 20 9 3 5 4 10 3 15-4-8-10-13-18-14-3-1-5-5-5-10z" fill="#fff" /></svg>
}

function DefaultControls({ fileMenu }: { fileMenu?: ReactNode }) {
  return <><span className="lk-convo-ic"><Icon icon={Search20Regular} size={18} /></span><span className="lk-convo-ic"><Icon icon={Video20Regular} size={18} /></span><span className="lk-convo-ic"><Icon icon={PersonAdd20Regular} size={18} /></span><span className="lk-convo-ic" data-appmenu="file">{fileMenu ?? <Icon icon={MoreHorizontal20Regular} size={18} />}</span><span className="lk-convo-ic"><Icon icon={PanelRight20Regular} size={18} /></span></>
}

function DefaultComposer({ labels }: { labels: LarkFrameLabels }) {
  return <div className="lk-composer"><div className="lk-composer-input">{labels.sendPlaceholder}</div><div className="lk-composer-bar"><span className="lk-composer-tools"><Icon icon={TextBold20Regular} size={19} /><Icon icon={EmojiSmileSlight20Regular} size={18} /><Icon icon={Mention20Regular} size={18} /><Icon icon={Cut20Regular} size={18} /><Icon icon={Add20Regular} size={18} /><Icon icon={Maximize20Regular} size={16} /></span><button type="button" className="lk-send-btn" aria-label="Send"><Icon icon={Send20Regular} size={16} /><Icon icon={ChevronDown20Regular} size={13} /></button></div></div>
}

export function LarkFrame({ children, composer, fileMenu, logo, controls, chatRows, labels: overrides }: LarkFrameProps) {
  const labels = { ...DEFAULT_LABELS, ...overrides }
  const rows = chatRows ?? DEFAULT_CHAT_ROWS
  return <div className="sr-lark lark">
    <nav className="lk-nav">
      <div className="lk-nav-top"><span className="lk-nav-me">{logo ?? labels.accountInitial}</span><button type="button" className="lk-nav-add" aria-label="New"><Icon icon={Add20Regular} size={18} /></button></div>
      <div className="lk-nav-search"><Icon icon={Search20Regular} size={15} /><span>{labels.search}</span></div>
      <div className="lk-nav-scroll">
        {NAV.map(({ label, Icon: NavIcon, badge }, index) => <button key={label} type="button" className={index === 0 ? 'lk-nav-item is-active' : 'lk-nav-item'}><NavIcon fontSize={18} /><span className="lk-nav-label">{labels.nav[index] ?? label}</span>{badge ? <em className="lk-nav-badge">{badge}</em> : null}</button>)}
        <button type="button" className="lk-nav-item"><Icon icon={ChevronDown20Regular} size={18} /><span className="lk-nav-label">{labels.more}</span></button>
        <button type="button" className="lk-nav-item lk-nav-sub"><Icon icon={Star20Regular} size={16} /><span className="lk-nav-label">{labels.favorites}</span></button>
        <button type="button" className="lk-nav-item lk-nav-sub"><Icon icon={Book20Regular} size={16} /><span className="lk-nav-label">{labels.wiki}</span></button>
        <div className="lk-nav-divider" />
        {labels.shortcuts.map((shortcut) => <button key={shortcut} type="button" className="lk-nav-doc"><Icon icon={DocumentText20Regular} size={15} /><span className="lk-nav-label">{shortcut}</span></button>)}
      </div>
      <div className="lk-nav-foot"><span className="lk-foot-app">S</span><span className="lk-foot-cat">🐱</span><span className="lk-foot-plus"><Icon icon={Add20Regular} size={14} /></span></div>
    </nav>
    <aside className="lk-list">
      <div className="lk-list-title"><Icon icon={Filter20Regular} size={18} /><b>{labels.messages}</b></div>
      <div className="lk-strip">{labels.strip.map((name, index) => <span key={name} className="lk-strip-cell"><span className="lk-strip-av lk-strip-group" style={{ background: `hsl(${[222, 150, 14, 280, 200, 330][index]} 55% 55%)` }}><Icon icon={People20Regular} size={18} /></span><span className="lk-strip-name">{name}</span></span>)}</div>
      <div className="lk-list-scroll">
        {rows.map((row, index) => <button key={row.name} type="button" className={row.active ? 'lk-chat is-active' : 'lk-chat'}><span className={row.doc ? 'lk-chat-av lk-chat-doc' : row.group ? 'lk-chat-av lk-chat-group' : 'lk-chat-av'} style={row.doc ? undefined : { background: row.active ? '#7b6cf0' : `hsl(${row.hue ?? [200, 150, 222, 268, 205, 24][index] ?? 210} 55% 52%)` }}>{row.doc ? <Icon icon={DocumentText20Regular} size={20} /> : row.group ? <Icon icon={People20Regular} size={20} /> : row.logo ? <LarkLogo size={40} /> : row.name.charAt(0)}{row.badge ? <em className="lk-av-badge">{row.badge}</em> : null}</span><div className="lk-chat-main"><div className="lk-chat-top"><span className="lk-chat-name">{row.name}</span>{row.tag ? <span className={`lk-tag lk-tag-${row.tagKind ?? 'ext'}`}>{row.tag}</span> : null}{row.muted ? <span aria-label="Muted">⌁</span> : null}<span className="lk-chat-time">{row.date}</span></div><div className="lk-chat-preview"><span>{row.preview}</span></div></div></button>)}
      </div>
    </aside>
    <main className="lk-convo">
      <header className="lk-convo-head"><div className="lk-convo-id"><span className="lk-convo-av" style={{ background: '#7b6cf0' }}><Icon icon={People20Regular} size={18} /></span><b className="lk-convo-name">{labels.group}</b><span className="lk-convo-count"><Icon icon={People20Regular} size={14} /> {labels.memberCount}</span><span className="lk-convo-count"><Icon icon={Pin20Regular} size={13} /> 3</span></div><div className="lk-convo-actions">{controls ? <>{controls}<span className="lk-convo-ic" data-appmenu="file">{fileMenu ?? <Icon icon={MoreHorizontal20Regular} size={18} />}</span></> : <DefaultControls fileMenu={fileMenu} />}</div></header>
      <div className="lk-tabs"><span className="lk-tab is-active"><Icon icon={ChatMultiple20Regular} size={14} />{labels.messages}</span><span className="lk-tab"><Icon icon={Document20Regular} size={14} />{labels.docs}</span><span className="lk-tab"><Icon icon={Folder20Regular} size={14} />{labels.files}</span><span className="lk-tab"><Icon icon={Pin20Regular} size={14} />{labels.pin}</span><span className="lk-tab lk-tab-add"><Icon icon={Add20Regular} size={15} /></span></div>
      <div className="lk-thread">{children}</div>
      {composer ?? <DefaultComposer labels={labels} />}
    </main>
  </div>
}
