import { useMemo } from 'react'
import type { DocumentRecord } from '../../core/types'
import type { SkinDefinition } from '../types'
import { articleBody, getSiteLabel } from '../../core/content'
import { MarkdownContent, SkinSwitcher } from '../shared'
import { TeamsFrame } from '@sneakread/react/teams'
import '@sneakread/react/teams/style.css'
import { Add20Regular, ChevronDown16Regular, Filter20Regular } from '@fluentui/react-icons'

export function TeamsLogo({ size = 26, className }: { size?: number; className?: string }) {
  return <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden="true"><defs><linearGradient id="tm-adapter-tile" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a62c3" /><stop offset="1" stopColor="#4d55bd" /></linearGradient></defs><circle cx="26" cy="9.4" r="2.8" fill="#5059c9" /><path d="M22.8 13.4h6.2c.6 0 1 .5 1 1v5.6c0 2.4-1.9 4.3-4.3 4.3-1.1 0-2.1-.4-2.9-1.1z" fill="#5059c9" /><circle cx="20" cy="8.2" r="3.9" fill="#7b83eb" /><path d="M13.6 14h11.5c.7 0 1.2.5 1.2 1.2v7a6.4 6.4 0 0 1-6.4 6.4c-2.7 0-5-1.7-6-4z" fill="#7b83eb" /><rect x="2" y="9.6" width="16.8" height="16.8" rx="2" fill="url(#tm-adapter-tile)" /><path d="M5.9 13.7h9.1v2.3h-3.4v9.2H9.3v-9.2H5.9z" fill="#fff" /></svg>
}

function hueOf(seed: string) {
  let hue = 0
  for (const character of seed) hue = (hue * 31 + character.charCodeAt(0)) >>> 0
  return hue % 360
}

function stampOf(date: Date, now: Date) {
  const day = date.toDateString() === now.toDateString() ? 'Today' : 'Yesterday'
  return `${day} ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
}

export function TeamsSkin({ doc }: { doc: DocumentRecord }) {
  const body = articleBody(doc)
  const site = getSiteLabel(doc.sourceUrl)
  const botName = doc.projectName ? `${doc.projectName} Digest` : 'News Digest'
  const root = site.split('.').slice(-2, -1)[0] || site
  const channel = `${root.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}-reads`.slice(0, 26)
  const times = useMemo(() => { const now = new Date(); return { day: new Date(now.getTime() - 47 * 60000), post: new Date(now.getTime() - 47 * 60000), reply1: new Date(now.getTime() - 31 * 60000), reply2: new Date(now.getTime() - 12 * 60000) } }, [])
  const sidebar = <><div className="tm-side-head"><b>Teams</b><span className="tm-side-icons"><span className="tm-side-icon"><Filter20Regular /></span><span className="tm-side-icon"><Add20Regular /></span></span></div><div className="tm-side-scroll"><div className="tm-team"><ChevronDown16Regular className="tm-team-chev" /><span className="tm-team-av">NP</span><b>Northwind Product Team</b></div><div className="tm-chans">{['General', 'Announcements'].map((item) => <span key={item} className="tm-chan">{item}</span>)}<span className="tm-chan is-active">{channel}</span>{['Design', 'Engineering'].map((item) => <span key={item} className="tm-chan">{item}</span>)}</div></div></>
  const content = <div className="tm-stream-col"><SkinSwitcher className="tm-switch" /><div className="tm-day"><span>{times.day.toDateString() === new Date().toDateString() ? 'Today' : 'Yesterday'}</span></div><article className="tm-post"><div className="tm-post-main"><div className="tm-post-head"><span className="tm-av" style={{ background: `hsl(${hueOf(botName)} 45% 45%)` }}>{botName.charAt(0)}</span><div className="tm-post-who"><b>{botName}</b><i className="tm-bot">BOT</i><span className="tm-time">{stampOf(times.post, new Date())}</span></div></div><h1 className="tm-post-title">{doc.title}</h1><div className="tm-post-body markdown-body"><MarkdownContent markdown={body} baseUrl={doc.sourceUrl} /></div><div className="tm-reacts"><span className="tm-react">👍 4</span><span className="tm-react">💡 2</span></div></div><div className="tm-fold"><span className="tm-fold-avs" aria-hidden="true"><span style={{ background: 'hsl(268 45% 50%)' }}>P</span><span style={{ background: 'hsl(168 45% 38%)' }}>A</span></span>3 replies from Priya and Alex</div><div className="tm-reply"><span className="tm-av tm-av-sm" style={{ background: 'hsl(268 45% 50%)' }}>P</span><div className="tm-reply-main"><div className="tm-reply-who"><b>Priya N.</b><span className="tm-time">{stampOf(times.reply1, new Date())}</span></div><div className="tm-reply-text">Great find, sharing with the team</div></div></div><div className="tm-reply"><span className="tm-av tm-av-sm" style={{ background: 'hsl(168 45% 38%)' }}>A</span><div className="tm-reply-main"><div className="tm-reply-who"><b>Alex R.</b><span className="tm-time">{stampOf(times.reply2, new Date())}</span></div><div className="tm-reply-text">Bookmarked 👍</div></div></div><div className="tm-replybox"><div className="tm-replybox-inner">Reply</div></div></article></div>
  return <TeamsFrame labels={{ channel }} sidebar={sidebar} content={content} />
}

const teams: SkinDefinition = { id: 'teams', label: 'Teams', appName: 'Microsoft Teams', fileExtension: 'msg', accent: '#5b5fc7', faviconGlyph: 'T', Surface: TeamsSkin, Logo: TeamsLogo }
export default teams
