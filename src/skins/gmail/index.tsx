import { useMemo } from 'react'
import type { DocumentRecord } from '../../core/types'
import type { SkinDefinition } from '../types'
import { articleBody, getSiteLabel } from '../../core/content'
import { MSym, MarkdownContent, SkinSwitcher } from '../shared'
import { GmailFrame } from '@sneakread/react/gmail'
import '@sneakread/react/gmail/style.css'

function hueOf(seed: string) {
  let hue = 0
  for (const character of seed) hue = (hue * 31 + character.charCodeAt(0)) >>> 0
  return hue % 360
}

function receivedStamp() {
  const now = new Date()
  const received = new Date(now.getTime() - (2 * 60 + 13) * 60_000)
  const hours = Math.max(1, Math.floor((now.getTime() - received.getTime()) / 3_600_000))
  const time = received.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  const day = received.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  return `${received.toDateString() === now.toDateString() ? time : `${day}, ${time}`} (${hours} ${hours === 1 ? 'hour' : 'hours'} ago)`
}

const smartReplies = ['Thanks for sharing!', 'Interesting read', 'Got it']

export function GmailSkin({ doc }: { doc: DocumentRecord }) {
  const body = articleBody(doc)
  const site = getSiteLabel(doc.sourceUrl)
  const sender = doc.projectName || site
  const initial = (sender.trim().charAt(0) || 'N').toUpperCase()
  const mailTime = useMemo(receivedStamp, [])
  const content = <><SkinSwitcher className="gm-switch" /><div className="gm-subjectrow"><h1 className="gm-subject">{doc.title}</h1><span className="gm-chip">Inbox <MSym name="close" /></span><span className="gm-subject-actions"><button type="button" className="gm-iconbtn gm-tool" aria-label="Print all"><MSym name="print" /></button><button type="button" className="gm-iconbtn gm-tool" aria-label="In new window"><MSym name="open_in_new" /></button></span></div><div className="gm-senderrow"><span className="gm-avatar" style={{ background: `hsl(${hueOf(site)} 46% 44%)` }}>{initial}</span><div className="gm-sender-main"><div className="gm-sender-name"><b>{sender}</b><span className="gm-sender-addr">&lt;newsletter@{site}&gt;</span></div><button type="button" className="gm-tome">to me <MSym name="arrow_drop_down" /></button></div><div className="gm-sender-meta"><span className="gm-time">{mailTime}</span><button type="button" className="gm-iconbtn gm-tool" aria-label="Not starred"><MSym name="star" /></button><button type="button" className="gm-iconbtn gm-tool" aria-label="Reply"><MSym name="reply" /></button><button type="button" className="gm-iconbtn gm-tool" aria-label="More"><MSym name="more_vert" /></button></div></div><div className="gm-mailbody markdown-body"><MarkdownContent markdown={body} baseUrl={doc.sourceUrl} /></div><div className="gm-replies"><button type="button" className="gm-replybtn"><MSym name="reply" />Reply</button><button type="button" className="gm-replybtn"><MSym name="forward" />Forward</button></div><div className="gm-smart">{smartReplies.map((text) => <button key={text} type="button" className="gm-smart-chip">{text}</button>)}</div></>
  return <GmailFrame content={content} />
}

const gmail: SkinDefinition = { id: 'gmail', label: 'Gmail', appName: 'Gmail', fileExtension: 'eml', accent: '#ea4335', faviconGlyph: 'M', Surface: GmailSkin }
export default gmail
