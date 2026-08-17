import type { ReactNode } from 'react'
import {
  Add20Regular,
  Alert24Regular,
  Apps24Regular,
  ArrowLeft20Regular,
  ArrowRight20Regular,
  CalendarLtr24Regular,
  Call24Regular,
  Chat24Regular,
  ChevronDown16Regular,
  Cloud24Regular,
  Filter20Regular,
  MoreHorizontal20Regular,
  PeopleTeam24Filled,
  Search20Regular,
  Video20Regular,
} from '@fluentui/react-icons'
import './teams.css'

export type TeamsFrameLabels = {
  search: string
  settings: string
  teamName: string
  channel: string
  posts: string
  files: string
  notes: string
  meet: string
}

export type TeamsFrameProps = {
  fileMenu?: ReactNode
  controls?: ReactNode
  labels?: Partial<TeamsFrameLabels>
  sidebar?: ReactNode
  content: ReactNode
}

const DEFAULT_LABELS: TeamsFrameLabels = { search: 'Search (Ctrl+E)', settings: 'Settings and more', teamName: 'Northwind Product Team', channel: 'news-reads', posts: 'Posts', files: 'Files', notes: 'Notes', meet: 'Meet' }

const RAIL = [[<Alert24Regular key="activity" />, 'Activity'], [<Chat24Regular key="chat" />, 'Chat'], [<PeopleTeam24Filled key="teams" />, 'Teams'], [<CalendarLtr24Regular key="calendar" />, 'Calendar'], [<Call24Regular key="calls" />, 'Calls'], [<Cloud24Regular key="drive" />, 'OneDrive'], [<Apps24Regular key="apps" />, 'Apps']] as const

function WindowButtons() {
  return <div className="tm-winbtns" aria-hidden="true"><span className="tm-winbtn">―</span><span className="tm-winbtn">□</span><span className="tm-winbtn tm-winbtn-close">×</span></div>
}

function DefaultSidebar({ labels }: { labels: TeamsFrameLabels }) {
  return <><div className="tm-side-head"><b>Teams</b><span className="tm-side-icons"><span className="tm-side-icon"><Filter20Regular /></span><span className="tm-side-icon"><Add20Regular /></span></span></div><div className="tm-side-scroll"><div className="tm-team"><ChevronDown16Regular className="tm-team-chev" /><span className="tm-team-av">NP</span><b>{labels.teamName}</b></div><div className="tm-chans">{['General', 'Announcements'].map((c) => <span key={c} className="tm-chan">{c}</span>)}<span className="tm-chan is-active">{labels.channel}</span>{['Design', 'Engineering'].map((c) => <span key={c} className="tm-chan">{c}</span>)}</div></div></>
}

export function TeamsFrame({ fileMenu, controls, labels: overrides, sidebar, content }: TeamsFrameProps) {
  const labels = { ...DEFAULT_LABELS, ...overrides }
  return <div className="sr-teams">
    <div className="tm-titlebar"><div className="tm-title-left"><button type="button" className="tm-navbtn" aria-label="Go back"><ArrowLeft20Regular /></button><button type="button" className="tm-navbtn is-dim" aria-label="Go forward"><ArrowRight20Regular /></button></div><div className="tm-search"><Search20Regular /><span>{labels.search}</span></div><div className="tm-title-right"><button type="button" className="tm-titlebar-ic" aria-label={labels.settings}><MoreHorizontal20Regular /></button>{controls}<span className="tm-me">M<em className="tm-presence" /></span><WindowButtons /></div></div>
    <div className="tm-body"><nav className="tm-rail">{RAIL.map(([icon, label], index) => <button key={label} type="button" className={index === 2 ? 'tm-rail-btn is-active' : 'tm-rail-btn'}>{icon}<span className="tm-rail-label">{label}</span></button>)}</nav><aside className="tm-side">{sidebar ?? <DefaultSidebar labels={labels} />}</aside><main className="tm-main"><header className="tm-chan-head"><div className="tm-chan-title"><b>{labels.channel}</b></div><div className="tm-chan-actions"><span className="tm-members"><span style={{ background: 'hsl(268 45% 45%)' }}>P</span><span style={{ background: 'hsl(168 45% 45%)' }}>A</span><span style={{ background: 'hsl(24 45% 45%)' }}>M</span><em>12</em></span><button type="button" className="tm-meet"><Video20Regular />{labels.meet}<ChevronDown16Regular /></button><button type="button" className="tm-chan-more" data-appmenu="file" aria-label="More options">{fileMenu ?? <MoreHorizontal20Regular />}</button></div></header><div className="tm-tabs"><span className="tm-tab is-active">{labels.posts}</span><span className="tm-tab">{labels.files}</span><span className="tm-tab">{labels.notes}</span><span className="tm-tab-add"><Add20Regular /></span></div><div className="tm-stream">{content}</div></main></div>
  </div>
}
