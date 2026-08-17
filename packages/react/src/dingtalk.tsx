import type { ReactNode } from 'react'
import type { FluentIcon } from '@fluentui/react-icons'
import {
  Add20Regular,
  Apps20Regular,
  Calendar20Regular,
  Chat20Regular,
  Checkmark20Regular,
  ContactCard20Regular,
  Document20Regular,
  Grid20Regular,
  MoreHorizontal20Regular,
  PanelRight20Regular,
  People20Regular,
  Phone20Regular,
  Search20Regular,
  EmojiSmileSlight20Regular,
  Video20Regular,
  Cut20Regular,
  Folder20Regular,
  Image20Regular,
  Flash20Regular,
} from '@fluentui/react-icons'
import './dingtalk.css'

export type DingTalkFrameLabels = {
  search: string
  group: string
  members: string
  sender: string
  accountInitial: string
  send: string
  enterHint: string
  nav: readonly string[]
}

export type DingTalkChatRow = {
  name: string
  tag?: 'gov' | 'bot'
  tagLabel?: string
  preview: string
  date: string
  active?: boolean
  muted?: boolean
  badge?: number
  hue?: number
  group?: boolean
  logo?: boolean
}

export type DingTalkFrameProps = {
  children: ReactNode
  composer?: ReactNode
  fileMenu?: ReactNode
  logo?: ReactNode
  controls?: ReactNode
  chatRows?: readonly DingTalkChatRow[]
  labels?: Partial<DingTalkFrameLabels>
}

const DEFAULT_LABELS: DingTalkFrameLabels = {
  search: 'Search',
  group: 'Project Group',
  members: '(23)',
  sender: 'Industry Digest',
  accountInitial: 'M',
  send: 'Send',
  enterHint: 'Press Enter to send',
  nav: ['Messages', 'Calendar', 'To-Do', 'Docs', 'Meetings', 'Contacts', 'Workbench'],
}
const NAV: { label: string; Icon: FluentIcon; badge?: number }[] = [
  { label: 'Messages', Icon: Chat20Regular, badge: 26 },
  { label: 'Calendar', Icon: Calendar20Regular },
  { label: 'To-Do', Icon: Checkmark20Regular, badge: 3 },
  { label: 'Docs', Icon: Document20Regular },
  { label: 'Meetings', Icon: Video20Regular },
  { label: 'Contacts', Icon: ContactCard20Regular },
  { label: 'Workbench', Icon: Grid20Regular },
]
const DEFAULT_CHAT_ROWS: DingTalkChatRow[] = [
  { name: 'Project Group', preview: 'Industry Digest: Project Group', date: 'Now', active: true, group: true },
  { name: 'Approvals', tag: 'bot', tagLabel: 'Bot', preview: 'You have one approval pending', date: 'Yesterday' },
  { name: 'Team Group', preview: 'Monday standup moved to 10:30', date: 'Yesterday', group: true, badge: 5 },
  { name: 'DingTalk Assistant', tag: 'gov', tagLabel: 'Official', preview: 'New features are live - take a look', date: 'Yesterday', logo: true },
  { name: 'Coffee & Chat', preview: 'Bubble tea group order is up', date: '8d', group: true, muted: true },
]
function Icon({ icon: Component, size = 20 }: { icon: FluentIcon; size?: number }) {
  return <Component fontSize={size} />
}

export function DingTalkLogo({ size = 40, className }: { size?: number; className?: string }) {
  return <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true"><defs><linearGradient id="sr-dt-logo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f9dff" /><stop offset="1" stopColor="#007fff" /></linearGradient></defs><circle cx="24" cy="24" r="23" fill="url(#sr-dt-logo)" /><path fill="#fff" transform="translate(-2 -0.5)" d="M36.9 20.9c-.4 1.6-1.3 3.6-2.5 6-1.5 2.9-3.3 5.9-4.8 8.3l-3 4.7-1.3-5.1 2.2-4.1c-1.7.3-3.5.2-4.8-.5-1.6-.9-2.4-2.6-2.7-3.4l7.1-1.2c.4-.1.4-.6 0-.7-2.2-.6-4.9-1.5-6.7-2.6-2-1.2-3-3.2-3.3-4.1l10.2 1.7c.4-.1.6-.5.2-.7-2.8-1.2-6.4-2.9-8.6-4.5-2.6-1.9-3.6-4.6-3.9-5.6 0 0 9.8 2.7 14.6 4.7 4.9 2 7.3 7.1 7.3 7.1z" /></svg>
}

function DefaultControls({ fileMenu }: { fileMenu?: ReactNode }) {
  return <><span className="dt-head-ic"><Icon icon={Search20Regular} size={17} /></span><span className="dt-head-ic"><Icon icon={Phone20Regular} size={16} /></span><span className="dt-head-ic"><Icon icon={Video20Regular} size={17} /></span><span className="dt-head-ding"><Icon icon={Flash20Regular} size={15} />DING</span><span className="dt-head-ic" data-appmenu="file">{fileMenu ?? <Icon icon={MoreHorizontal20Regular} size={18} />}</span><span className="dt-head-ic"><Icon icon={PanelRight20Regular} size={18} /></span></>
}

function DefaultComposer({ labels }: { labels: DingTalkFrameLabels }) {
  return <div className="dt-composer"><div className="dt-composer-tools"><Icon icon={EmojiSmileSlight20Regular} size={19} /><Icon icon={Cut20Regular} size={18} /><Icon icon={Folder20Regular} size={18} /><Icon icon={Image20Regular} size={18} /><Icon icon={Flash20Regular} size={18} /><Icon icon={Video20Regular} size={19} /></div><div className="dt-composer-input" /><div className="dt-composer-foot"><span className="dt-enter-hint">{labels.enterHint}</span><button type="button" className="dt-send">{labels.send}</button></div></div>
}

export function DingTalkFrame({ children, composer, fileMenu, logo, controls, chatRows, labels: overrides }: DingTalkFrameProps) {
  const labels = { ...DEFAULT_LABELS, ...overrides }
  const rows = chatRows ?? DEFAULT_CHAT_ROWS
  return <div className="sr-dingtalk dingtalk">
    <nav className="dt-rail"><span className="dt-rail-me">{logo ?? labels.accountInitial}</span><div className="dt-rail-items">{NAV.map(({ label, Icon: NavIcon, badge }, index) => <button key={label} type="button" className={index === 0 ? 'dt-rail-item is-active' : 'dt-rail-item'}><span className="dt-rail-ic"><NavIcon fontSize={21} />{badge ? <em className="dt-rail-badge">{badge}</em> : null}</span><span className="dt-rail-label">{labels.nav[index] ?? label}</span></button>)}</div><div className="dt-rail-foot"><button type="button" className="dt-rail-item" aria-label="App Center"><span className="dt-rail-ic"><Icon icon={Apps20Regular} size={21} /></span></button></div></nav>
    <aside className="dt-list"><div className="dt-search-row"><div className="dt-search"><Icon icon={Search20Regular} size={14} /><span>{labels.search}</span></div><button type="button" className="dt-add" aria-label="New"><Icon icon={Add20Regular} size={17} /></button></div><div className="dt-list-scroll">{rows.map((row, index) => <button key={row.name} type="button" className={row.active ? 'dt-chat is-active' : 'dt-chat'}><span className={row.logo ? 'dt-chat-av dt-av-logo' : row.group ? `dt-chat-av ${row.active ? 'dt-av-group' : 'dt-av-group2'}` : 'dt-chat-av'} style={row.logo || row.active ? undefined : { background: `hsl(${row.hue ?? [210, 152, 24, 336, 262, 32][index] ?? 210} 60% 52%)` }}>{row.logo ? <DingTalkLogo size={40} /> : row.group ? <Icon icon={People20Regular} size={19} /> : row.name.charAt(0)}{row.badge ? <em className="dt-av-badge">{row.badge}</em> : null}</span><div className="dt-chat-main"><div className="dt-chat-top"><span className="dt-chat-name">{row.name}</span>{row.tag ? <span className={`dt-tag dt-tag-${row.tag}`}>{row.tagLabel ?? (row.tag === 'gov' ? 'Official' : 'Bot')}</span> : null}{row.muted ? <span className="dt-mute" aria-label="Muted">⌁</span> : null}<span className="dt-chat-time">{row.date}</span></div><div className="dt-chat-preview"><span>{row.preview}</span></div></div></button>)}</div></aside>
    <main className="dt-convo"><header className="dt-head"><div className="dt-head-id"><b className="dt-head-name">{labels.group}</b><span className="dt-head-count">{labels.members}</span></div><div className="dt-head-actions">{controls ? <>{controls}<span className="dt-head-ic" data-appmenu="file">{fileMenu ?? <Icon icon={MoreHorizontal20Regular} size={18} />}</span></> : <DefaultControls fileMenu={fileMenu} />}</div></header><div className="dt-thread">{children}</div>{composer ?? <DefaultComposer labels={labels} />}</main>
  </div>
}
