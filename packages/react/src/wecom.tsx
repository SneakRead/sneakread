import type { ReactNode } from 'react'
import {
  Add20Regular,
  CalendarLtr24Regular,
  ContactCard24Regular,
  Document20Regular,
  Grid24Regular,
  Mail24Regular,
  MoreHorizontal20Regular,
  Phone20Regular,
  Search20Regular,
  Video20Regular,
} from '@fluentui/react-icons'
import './wecom.css'

export type WeComFrameLabels = {
  search: string
  newConversation: string
  group: string
  members: string
  new: string
  messages: string
  contacts: string
  docs: string
  meetings: string
  schedule: string
  workbench: string
  accountInitial: string
}

export type WeComFrameProps = {
  accountInitial?: string
  fileMenu?: ReactNode
  controls?: ReactNode
  labels?: Partial<WeComFrameLabels>
  sidebar?: ReactNode
  content: ReactNode
  composer?: ReactNode
}

const DEFAULT_LABELS: WeComFrameLabels = { search: 'Search', newConversation: 'New conversation', group: 'Project Sync', members: '(18)', new: 'New', messages: 'Messages', contacts: 'Contacts', docs: 'Docs', meetings: 'Meetings', schedule: 'Calendar', workbench: 'Workbench', accountInitial: 'M' }

const NAV = [[<Mail24Regular key="messages" />, 'messages'], [<ContactCard24Regular key="contacts" />, 'contacts'], [<Document20Regular key="docs" />, 'docs'], [<Video20Regular key="meetings" />, 'meetings'], [<CalendarLtr24Regular key="schedule" />, 'schedule'], [<Grid24Regular key="workbench" />, 'workbench']] as const

export function WeComFrame({ accountInitial, fileMenu, controls, labels: overrides, sidebar, content, composer }: WeComFrameProps) {
  const labels = { ...DEFAULT_LABELS, ...overrides }
  const navLabels = { messages: labels.messages, contacts: labels.contacts, docs: labels.docs, meetings: labels.meetings, schedule: labels.schedule, workbench: labels.workbench }
  return <div className="sr-wecom"><nav className="wc-rail"><span className="wc-me">{(accountInitial ?? labels.accountInitial).trim().charAt(0).toUpperCase() || 'M'}</span><div className="wc-nav">{NAV.map(([icon, key], index) => <button key={key} type="button" className={index === 0 ? 'wc-nav-item is-active' : 'wc-nav-item'} aria-label={navLabels[key]}><span className="wc-nav-ic">{icon}{index === 0 ? <em className="wc-nav-badge">12</em> : null}</span><span className="wc-nav-label">{navLabels[key]}</span></button>)}</div><button type="button" className="wc-rail-plus" aria-label={labels.new}><Add20Regular /></button></nav><aside className="wc-list">{sidebar ?? <><div className="wc-search-row"><div className="wc-search"><Search20Regular /><span>{labels.search}</span></div><button type="button" className="wc-add" aria-label={labels.newConversation}><Add20Regular /></button></div><div className="wc-list-scroll"><button type="button" className="wc-chat is-active"><span className="wc-chat-av wc-chat-group"><span>◎</span></span><span className="wc-chat-main"><span className="wc-chat-top"><b className="wc-chat-name">{labels.group}</b><span className="wc-chat-time">10:24</span></span><span className="wc-chat-preview">Digest Assistant: updates</span></span></button><button type="button" className="wc-chat"><span className="wc-chat-av" style={{ background: '#4d9a78' }}>A</span><span className="wc-chat-main"><span className="wc-chat-top"><span className="wc-chat-name">Approvals</span><span className="wc-chat-time">9:42</span></span><span className="wc-chat-preview">One request needs review</span></span></button></div></>}</aside><main className="wc-panel"><header className="wc-head"><div className="wc-title"><b>{labels.group}</b><span>{labels.members}</span></div><div className="wc-head-actions"><span className="wc-head-ic"><Search20Regular /></span><span className="wc-head-ic"><Phone20Regular /></span><span className="wc-head-ic"><Video20Regular /></span>{controls}<span className="wc-head-ic" data-appmenu="file" aria-label="More options">{fileMenu ?? <MoreHorizontal20Regular />}</span></div></header><div className="wc-thread">{content}</div>{composer ?? <footer className="wc-composer"><div className="wc-tools"><span>☺</span><span>⌕</span><span>▧</span><span>▱</span><span>✓</span><span>☎</span><span>▣</span><span>@</span><span>…</span></div><div className="wc-input" aria-hidden="true">Type a message...</div><div className="wc-compose-foot"><button type="button" className="wc-send">Send</button></div></footer>}</main></div>
}
