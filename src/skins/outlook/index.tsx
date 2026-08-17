import { useState } from 'react'
import type { DocumentRecord } from '../../core/types'
import type { SkinDefinition } from '../types'
import { aliasInitial } from '../../core/alias'
import { clockLabel, emailBody, formatBytes, getSiteLabel, parseTimestamp } from '../../core/content'
import { MarkdownContent, SkinSwitcher } from '../shared'
import { OutlookFrame } from '@sneakread/react/outlook'
import '@sneakread/react/outlook/style.css'
import { Bell, Paperclip } from 'lucide-react'
import { ArrowForward20Regular, ArrowReply20Regular, ArrowReplyAll20Regular, Delete20Regular, Drafts20Regular, Folder20Regular, MailInbox20Regular, Send20Regular, Star20Regular } from '@fluentui/react-icons'

const others = [
  { from: 'Finance Ops', subject: 'Q3 budget follow-up', preview: 'Sharing the latest numbers before…', days: 1, hue: 168 },
  { from: 'Design Team', subject: 'Design review notes', preview: 'Great session today — action items…', days: 2, hue: 268 },
  { from: 'Vendor Ops', subject: 'Vendor renewal', preview: 'The contract is up for renewal on…', days: 2, hue: 24 },
  { from: 'Analytics', subject: 'Weekly metrics digest', preview: 'Your dashboards refreshed overnight…', days: 3, hue: 210 },
]

function weekdayLabel(daysBack: number) {
  return new Date(Date.now() - daysBack * 86_400_000).toLocaleDateString('en-US', { weekday: 'short' })
}

function outlookDate(value: string | undefined) {
  const date = parseTimestamp(value)
  return `${date.toLocaleDateString('en-US', { weekday: 'short', month: 'numeric', day: 'numeric', year: 'numeric' })} ${clockLabel(date, { ampm: true })}`
}

export function OutlookSkin({ doc }: { doc: DocumentRecord }) {
  const site = getSiteLabel(doc.sourceUrl)
  const body = emailBody(doc)
  const [tab, setTab] = useState<'focused' | 'other'>('focused')
  const initial = site.charAt(0).toUpperCase()
  const folders = <><div className="ol-fav"><Star20Regular />Favorites</div>{[['Inbox', <MailInbox20Regular key="inbox" />, 12, true], ['Drafts', <Drafts20Regular key="drafts" />, 2, false], ['Sent Items', <Send20Regular key="sent" />, undefined, false], ['Deleted Items', <Delete20Regular key="deleted" />, undefined, false], ['Archive', <Folder20Regular key="archive" />, undefined, false]].map(([label, icon, count, active]) => <span key={String(label)} className={active ? 'ol-folder is-active' : 'ol-folder'}>{icon}{label}{count ? <em>{count}</em> : null}</span>)}</>
  const mailList = <><div className="ol-pivot"><button type="button" className={tab === 'focused' ? 'is-active' : undefined} onClick={() => setTab('focused')}>Focused</button><button type="button" className={tab === 'other' ? 'is-active' : undefined} onClick={() => setTab('other')}>Other</button></div><button type="button" className="ol-msg is-active is-unread"><span className="ol-avatar" style={{ background: '#0f6cbd' }}>{initial}</span><div className="ol-msg-main"><div className="ol-msg-top"><strong>{site}</strong><small>{clockLabel(parseTimestamp(doc.fetchedAt), { ampm: true })}</small></div><div className="ol-msg-subject">{doc.title}</div><div className="ol-msg-preview"><Paperclip size={11} aria-hidden="true" />source.md · {doc.summary.words} words</div></div><em className="ol-unread-dot" /></button>{others.map((msg) => <button key={msg.subject} type="button" className="ol-msg"><span className="ol-avatar" style={{ background: `hsl(${msg.hue} 52% 45%)` }}>{msg.from.charAt(0)}</span><div className="ol-msg-main"><div className="ol-msg-top"><strong>{msg.from}</strong><small>{weekdayLabel(msg.days)}</small></div><div className="ol-msg-subject">{msg.subject}</div><div className="ol-msg-preview">{msg.preview}</div></div></button>)}</>
  const content = <><SkinSwitcher className="ol-switch" /><div className="ol-reading-head"><div className="ol-reading-bar"><h1>{doc.title}</h1><div className="ol-reading-actions"><button type="button"><ArrowReply20Regular />Reply</button><button type="button"><ArrowReplyAll20Regular />Reply all</button><button type="button"><ArrowForward20Regular />Forward</button></div></div><div className="ol-from"><span className="ol-from-avatar">{initial}</span><div><strong>{site}</strong><span>To: Strategy Team</span></div><small>{outlookDate(doc.fetchedAt)}</small></div><div className="ol-attach"><Bell size={13} aria-hidden="true" />Scanned by Safe Links · <Paperclip size={13} aria-hidden="true" />source.md ({formatBytes(doc.sizeBytes)})</div></div><div className="markdown-body"><MarkdownContent markdown={body} baseUrl={doc.sourceUrl} /></div></>
  return <OutlookFrame accountInitial={aliasInitial()} folders={folders} mailList={mailList} content={content} />
}

const outlook: SkinDefinition = { id: 'outlook', label: 'Outlook', appName: 'Outlook', fileExtension: 'msg', accent: '#0f6cbd', Surface: OutlookSkin }
export default outlook
