import type { ReactNode } from 'react'
import {
  Archive20Regular,
  ArrowForward20Regular,
  ArrowReply20Regular,
  ArrowReplyAll20Regular,
  Broom20Regular,
  CalendarLtr24Regular,
  Compose20Regular,
  Delete20Regular,
  Drafts20Regular,
  Folder20Regular,
  FolderArrowRight20Regular,
  Grid24Regular,
  Mail24Regular,
  MailInbox20Regular,
  MoreHorizontal20Regular,
  People24Regular,
  QuestionCircle24Regular,
  Search20Regular,
  Send20Regular,
  Settings24Regular,
  Star20Regular,
  TaskListSquareLtr20Regular,
} from '@fluentui/react-icons'
import './outlook.css'

export type OutlookFrameLabels = {
  appName: string
  search: string
  tabs: readonly string[]
  help: string
  settings: string
  folders: string
  inbox: string
  drafts: string
  sent: string
  deleted: string
  archive: string
  focused: string
  other: string
  newMail: string
  delete: string
  archiveAction: string
  moveTo: string
  sweep: string
  reply: string
  replyAll: string
  forward: string
}

export type OutlookFrameProps = {
  accountInitial?: string
  logo?: ReactNode
  fileMenu?: ReactNode
  controls?: ReactNode
  labels?: Partial<OutlookFrameLabels>
  folders?: ReactNode
  mailList?: ReactNode
  content: ReactNode
}

const DEFAULT_LABELS: OutlookFrameLabels = {
  appName: 'Outlook',
  search: 'Search',
  tabs: ['Home', 'View', 'Help'],
  help: 'Help',
  settings: 'Settings',
  folders: 'Favorites',
  inbox: 'Inbox',
  drafts: 'Drafts',
  sent: 'Sent Items',
  deleted: 'Deleted Items',
  archive: 'Archive',
  focused: 'Focused',
  other: 'Other',
  newMail: 'New mail',
  delete: 'Delete',
  archiveAction: 'Archive',
  moveTo: 'Move to',
  sweep: 'Sweep',
  reply: 'Reply',
  replyAll: 'Reply all',
  forward: 'Forward',
}

function OutlookLogo() {
  return (
    <svg className="ol-logo" width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#0f6cbd" d="M28 4H10a2 2 0 0 0-2 2v9h20V4Z" />
      <path fill="#084f91" d="M28 15h-6v18h6a2 2 0 0 0 2-2V15Z" />
      <path fill="#2b88d8" d="M8 15h14v18H10a2 2 0 0 1-2-2V15Z" />
      <rect x="18" y="10" width="26" height="28" rx="3" fill="#1683d8" />
      <path fill="#fff" d="m25 17 3 7 3-7h3l-4.5 10.4V31h-3v-3.6L22 17h3Z" />
    </svg>
  )
}

function WindowButtons() {
  return (
    <div className="ol-win-buttons" aria-hidden="true">
      <span className="ol-win-button"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M0 5h10" stroke="currentColor" /></svg></span>
      <span className="ol-win-button"><svg width="10" height="10" viewBox="0 0 10 10"><rect x=".5" y=".5" width="9" height="9" fill="none" stroke="currentColor" /></svg></span>
      <span className="ol-win-button ol-win-close"><svg width="10" height="10" viewBox="0 0 10 10"><path d="m1 1 8 8M9 1 1 9" stroke="currentColor" /></svg></span>
    </div>
  )
}

function DefaultFolders({ labels }: { labels: OutlookFrameLabels }) {
  const folders = [
    [labels.inbox, <MailInbox20Regular key="inbox" />, 12, true],
    [labels.drafts, <Drafts20Regular key="drafts" />, 2, false],
    [labels.sent, <Send20Regular key="sent" />, undefined, false],
    [labels.deleted, <Delete20Regular key="deleted" />, undefined, false],
    [labels.archive, <Folder20Regular key="archive" />, undefined, false],
  ] as const
  return (
    <>
      <div className="ol-fav"><Star20Regular />{labels.folders}</div>
      {folders.map(([label, icon, count, active]) => <span key={label} className={active ? 'ol-folder is-active' : 'ol-folder'}>{icon}{label}{count ? <em>{count}</em> : null}</span>)}
    </>
  )
}

function DefaultMailList({ labels }: { labels: OutlookFrameLabels }) {
  return (
    <>
      <div className="ol-pivot"><button type="button" className="is-active">{labels.focused}</button><button type="button">{labels.other}</button></div>
      <button type="button" className="ol-msg is-active is-unread"><span className="ol-avatar" style={{ background: '#0f6cbd' }}>N</span><div className="ol-msg-main"><div className="ol-msg-top"><strong>News Digest</strong><small>10:24 AM</small></div><div className="ol-msg-subject">A new message</div><div className="ol-msg-preview">source.md</div></div><em className="ol-unread-dot" /></button>
      <button type="button" className="ol-msg"><span className="ol-avatar" style={{ background: '#2b806d' }}>F</span><div className="ol-msg-main"><div className="ol-msg-top"><strong>Finance Ops</strong><small>Mon</small></div><div className="ol-msg-subject">Q3 budget follow-up</div><div className="ol-msg-preview">Sharing the latest numbers…</div></div></button>
    </>
  )
}

export function OutlookFrame({ accountInitial = 'M', logo, fileMenu, controls, labels: overrides, folders, mailList, content }: OutlookFrameProps) {
  const labels = { ...DEFAULT_LABELS, ...overrides }
  return (
    <div className="sr-outlook">
      <div className="ol-appbar">
        <button type="button" className="ol-waffle" aria-label="App launcher"><Grid24Regular /></button>
        <span className="ol-wordmark">{logo ?? <OutlookLogo />}<b>{labels.appName}</b></span>
        <div className="ol-search"><Search20Regular /><span>{labels.search}</span></div>
        <div className="ol-appbar-right">
          <button type="button" className="ol-appbar-ic" data-appmenu="file" aria-label={labels.settings}>{fileMenu ?? <Settings24Regular />}</button>
          <button type="button" className="ol-appbar-ic" aria-label={labels.help}><QuestionCircle24Regular /></button>
          {controls}
          <span className="ol-me">{accountInitial.trim().charAt(0).toUpperCase() || 'M'}</span>
          <WindowButtons />
        </div>
      </div>
      <div className="ol-tabs">{labels.tabs.map((tab, index) => <span key={tab} className={index === 0 ? 'is-active' : undefined}>{tab}</span>)}</div>
      <div className="ol-ribbon">
        <div className="ol-rib-group"><span className="ol-cmd ol-cmd-accent"><Compose20Regular />{labels.newMail}</span></div>
        <div className="ol-rib-group"><span className="ol-cmd"><Delete20Regular />{labels.delete}</span><span className="ol-cmd"><Archive20Regular />{labels.archiveAction}</span><span className="ol-cmd"><FolderArrowRight20Regular />{labels.moveTo}</span><span className="ol-cmd"><Broom20Regular />{labels.sweep}</span></div>
        <div className="ol-rib-group"><span className="ol-cmd"><ArrowReply20Regular />{labels.reply}</span><span className="ol-cmd"><ArrowReplyAll20Regular />{labels.replyAll}</span><span className="ol-cmd"><ArrowForward20Regular />{labels.forward}</span></div>
        <div className="ol-rib-group"><span className="ol-cmd"><MoreHorizontal20Regular />More</span></div>
      </div>
      <div className="ol-body">
        <nav className="ol-rail"><button type="button" className="ol-rail-btn is-active" aria-label="Mail"><Mail24Regular /></button><button type="button" className="ol-rail-btn" aria-label="Calendar"><CalendarLtr24Regular /></button><button type="button" className="ol-rail-btn" aria-label="People"><People24Regular /></button><button type="button" className="ol-rail-btn" aria-label="To Do"><TaskListSquareLtr20Regular /></button></nav>
        <aside className="ol-folders">{folders ?? <DefaultFolders labels={labels} />}</aside>
        <aside className="ol-list">{mailList ?? <DefaultMailList labels={labels} />}</aside>
        <article className="ol-reading">{content}</article>
      </div>
    </div>
  )
}
