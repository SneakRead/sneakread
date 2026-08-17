import type { DocumentRecord } from '../../core/types'
import type { SkinDefinition } from '../types'
import { articleBody, clockLabel, daysAgoLabel, minutesAgo } from '../../core/content'
import { aliasInitial } from '../../core/alias'
import { MarkdownContent, SkinSwitcher, splitMarkdownForChat } from '../shared'
import { lang } from '../../i18n'
import { LarkFrame, LarkLogo, type LarkChatRow } from '@sneakread/react/lark'
import '@sneakread/react/lark/style.css'
import { Check } from 'lucide-react'

const STR = {
  zh: { search: '搜索 (⌘+K)', messages: '消息', today: '今天', official: '官方', send: '发送给', reply: '收到，这篇挺有价值，转给团队看看' },
  en: { search: 'Search (⌘K)', messages: 'Messages', today: 'Today', official: 'Official', send: 'Message', reply: 'Nice read — sharing this with the team' },
}

export function LarkSkin({ doc }: { doc: DocumentRecord }) {
  const body = articleBody(doc)
  const zh = lang === 'zh'
  const t = zh ? STR.zh : STR.en
  const sender = doc.projectName || (zh ? '行业资讯' : 'Daily Digest')
  const group = zh ? '项目协作群' : 'Project Team'
  const chunks = splitMarkdownForChat(body, { targetChars: 700, maxChunks: 10 })
  const stamp = clockLabel(minutesAgo(4))
  const nav = zh ? ['消息', '日历', '邮箱', '任务', '多维表格', '云文档', '视频会议', '飞行社', '工作台', '应用中心', '通讯录'] : ['Messages', 'Calendar', 'Mail', 'Tasks', 'Base', 'Docs', 'Meetings', 'Community', 'Workplace', 'App Center', 'Contacts']
  const shortcuts = zh ? ['季度规划 - 云文档', '产品需求文档 - 云文档', '团队周报 - 云文档', '竞品分析 - 云文档', '会议纪要 - 云文档', '新人上手指南 - 云文档'] : ['Quarterly plan — Doc', 'Product spec — Doc', 'Team weekly — Doc', 'Competitor analysis — Doc', 'Meeting notes — Doc', 'Onboarding guide — Doc']
  const strip = zh ? ['项目群', '设计组', '运营组', '研发组', '产品组', '全员'] : ['Project', 'Design', 'Ops', 'Eng', 'Product', 'All']
  type ChatSeed = Omit<LarkChatRow, 'date'> & { days: number; hue?: number }
  const seeds: ChatSeed[] = zh ? [
    { name: '季度规划文档', tag: '外部', tagKind: 'ext', preview: '一份文档已共享给你', days: 1, doc: true },
    { name: '审批中心', tag: '机器人', tagKind: 'bot', preview: '一条审批待你处理', days: 1, hue: 200 },
    { name: '安全中心', tag: '机器人', tagKind: 'bot', preview: '新设备登录提醒', days: 2, hue: 150, badge: 2 },
    { name: '工作台助手', tag: '官方', tagKind: 'gov', preview: '本周待办已为你整理好', days: 4, hue: 222, badge: 7 },
    { name: '邮件助手', tag: '机器人', tagKind: 'bot', preview: '你有 3 封未读邮件', days: 10, hue: 268 },
    { name: '日程助手', tag: '机器人', tagKind: 'bot', preview: '明天 10:00 产品评审会', days: 13, hue: 205 },
    { name: '周报机器人', tag: '机器人', tagKind: 'bot', preview: '记得提交本周周报', days: 14, hue: 24 },
  ] : [
    { name: 'Quarterly plan', tag: 'External', tagKind: 'ext', preview: 'A doc was shared with you', days: 1, doc: true },
    { name: 'Approvals', tag: 'Bot', tagKind: 'bot', preview: 'One approval awaits you', days: 1, hue: 200 },
    { name: 'Security Center', tag: 'Bot', tagKind: 'bot', preview: 'New device sign-in alert', days: 2, hue: 150, badge: 2 },
    { name: 'Workplace Assistant', tag: 'Official', tagKind: 'gov', preview: 'Your to-dos for the week are ready', days: 4, hue: 222, badge: 7 },
    { name: 'Mail Assistant', tag: 'Bot', tagKind: 'bot', preview: 'You have 3 unread emails', days: 10, hue: 268 },
    { name: 'Calendar Assistant', tag: 'Bot', tagKind: 'bot', preview: 'Tomorrow 10:00 product review', days: 13, hue: 205 },
    { name: 'Weekly-report Bot', tag: 'Bot', tagKind: 'bot', preview: 'Remember to submit this week’s report', days: 14, hue: 24 },
  ]
  const chats: LarkChatRow[] = seeds.map(({ days, ...row }) => ({ ...row, date: daysAgoLabel(days, zh) }))

  return (
    <LarkFrame chatRows={[{ name: group, preview: `${sender}: ${doc.title}`, date: stamp, active: true, group: true }, ...chats]} labels={{ search: t.search, messages: t.messages, group, accountInitial: aliasInitial(), sendPlaceholder: `${t.send} ${group}`, nav, shortcuts, strip, docs: zh ? '云文档' : 'Docs', files: zh ? '文件' : 'Files', pin: 'Pin' }}>
      <SkinSwitcher className="lk-switch" />
      <div className="lk-date">{t.today} {stamp}</div>
      {chunks.map((chunk, index) => (
        <div key={index} className="lk-msg">
          {index === 0 ? <span className="lk-msg-av" style={{ background: '#eef3ff' }}><LarkLogo size={30} /></span> : <span className="lk-msg-av lk-msg-av-ghost" aria-hidden="true" />}
          <div className="lk-msg-col">
            {index === 0 && <div className="lk-msg-sender"><span className="lk-msg-name">{sender}</span><span className="lk-tag lk-tag-gov">{t.official}</span><span className="lk-msg-time">{stamp}</span></div>}
            <div className="lk-bubble lk-bubble-in"><article className="lk-post markdown-body">{index === 0 && <h1 className="lk-post-title">{doc.title}</h1>}<MarkdownContent markdown={chunk} baseUrl={doc.sourceUrl} /></article></div>
          </div>
        </div>
      ))}
      <div className="lk-msg lk-msg-own"><div className="lk-msg-col"><div className="lk-bubble-row"><span className="lk-receipt" aria-hidden="true"><Check size={11} /></span><div className="lk-bubble lk-bubble-out">{t.reply}</div></div></div></div>
    </LarkFrame>
  )
}

const lark: SkinDefinition = { id: 'lark', label: 'Lark', appName: 'Lark', fileExtension: 'lark', accent: '#3370ff', faviconGlyph: 'L', i18nNames: { zh: { label: '飞书', appName: '飞书' } }, Surface: LarkSkin }
export default lark
