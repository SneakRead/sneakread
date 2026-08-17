import type { DocumentRecord } from '../../core/types'
import type { SkinDefinition } from '../types'
import { articleBody, clockLabel, getSiteLabel, minutesAgo } from '../../core/content'
import { aliasInitial } from '../../core/alias'
import { MarkdownContent, SkinSwitcher, splitMarkdownForChat } from '../shared'
import { SlackFrame } from '@sneakread/react/slack'
import '@sneakread/react/slack/style.css'
import {
  Smile,
  Paperclip,
  AtSign,
  SendHorizontal,
  Bold,
  Italic,
  Strikethrough,
  Link,
  List,
  Code,
  Plus,
} from 'lucide-react'

function hueOf(seed: string) {
  let h = 0
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return h % 360
}

export function SlackSkin({ doc }: { doc: DocumentRecord }) {
  const body = articleBody(doc)
  const author = doc.projectName || getSiteLabel(doc.sourceUrl)
  const initial = author.trim().charAt(0).toUpperCase()
  const hue = hueOf(author)
  let channel = doc.title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '')
  if (channel.length > 22) channel = channel.slice(0, 22).replace(/-[^-]*$/, '') || channel.slice(0, 22)
  if (!channel) channel = 'reading'
  const chunks = splitMarkdownForChat(body)
  const stampAt = (i: number) => clockLabel(minutesAgo(6 + (chunks.length - 1 - i) * 3), { ampm: true })
  const workspace = 'Project HQ'

  return (
    <SlackFrame
      avatar={{ initial: aliasInitial(initial), background: `hsl(${hue} 55% 42%)` }}
      labels={{ workspace, search: `Search ${workspace}`, channel, accountInitial: aliasInitial(initial), messagePlaceholder: `Message #${channel}` }}
      composer={
        <div className="sl-composer">
          <div className="sl-composer-tools"><Bold size={15} /><Italic size={15} /><Strikethrough size={15} /><Link size={15} /><List size={15} /><Code size={15} /></div>
          <div className="sl-composer-input">Message #{channel}</div>
          <div className="sl-composer-foot"><span className="sl-composer-left"><Plus size={16} /><Smile size={16} /><AtSign size={16} /><Paperclip size={16} /></span><span className="sl-send"><SendHorizontal size={15} /></span></div>
        </div>
      }
    >
      <SkinSwitcher className="sl-switch" />
      <div className="sl-day"><span>Today</span></div>
      <div className="sl-msg sl-msg-lead">
        <span className="sl-msg-av" style={{ background: `hsl(${hue} 55% 42%)` }}>{initial}</span>
        <div className="sl-msg-content"><div className="sl-msg-head"><b className="sl-msg-name">{author}</b><span className="sl-app-badge">APP</span><span className="sl-msg-time">{stampAt(0)}</span></div><div className="sl-msg-body markdown-body"><MarkdownContent markdown={chunks[0] ?? body} baseUrl={doc.sourceUrl} /></div></div>
      </div>
      {chunks.slice(1).map((chunk, i) => <div key={i} className="sl-msg sl-msg-cont"><span className="sl-cont-time">{stampAt(i + 1)}</span><div className="sl-msg-content"><div className="sl-msg-body markdown-body"><MarkdownContent markdown={chunk} baseUrl={doc.sourceUrl} /></div></div></div>)}
      {body.trim() && <div className="sl-reactions"><span className="sl-react">👀 3</span><span className="sl-react">🔥 2</span><span className="sl-react sl-react-add"><Smile size={14} /></span></div>}
    </SlackFrame>
  )
}

const slack: SkinDefinition = { id: 'slack', label: 'Slack', appName: 'Slack', fileExtension: 'slack', accent: '#4a154b', faviconGlyph: '#', Surface: SlackSkin }
export default slack
