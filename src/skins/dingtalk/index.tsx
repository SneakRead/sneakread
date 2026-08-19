import type { DocumentRecord } from '../../core/types'
import type { SkinDefinition } from '../types'
import { articleBody } from '../../core/content'
import { aliasInitial } from '../../core/alias'
import { MarkdownContent, SkinSwitcher, splitMarkdownForChat } from '../shared'
import { lang } from '../../i18n'
import { DingTalkFrame, DingTalkLogo, type DingTalkChatRow } from '@sneakread/react/dingtalk'
import '@sneakread/react/dingtalk/style.css'

const STR = {
  zh: { group: '项目沟通群', members: '(23人)', today: '今天', sender: '行业情报站', official: '官方', bot: '机器人', reply: '收到，这篇分析得挺全面', readOwn: '已读 5', read: (n: number) => `已读 ${n}/23` },
  en: { group: 'Project Group', members: '(23)', today: 'Today', sender: 'Industry Digest', official: 'Official', bot: 'Bot', reply: 'Got it, solid analysis', readOwn: 'Read 5', read: (n: number) => `Read ${n}/23` },
}

function fmtHM(date: Date) {
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

function minutesAgo(mins: number) {
  return new Date(Date.now() - mins * 60000)
}

function relDay(daysAgo: number, zh: boolean) {
  const date = new Date(Date.now() - daysAgo * 86400000)
  if (daysAgo <= 1) return zh ? '昨天' : 'Yesterday'
  if (daysAgo < 7) return zh ? `周${['日', '一', '二', '三', '四', '五', '六'][date.getDay()]}` : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()]
  return zh ? `${date.getMonth() + 1}月${date.getDate()}日` : `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][date.getMonth()]} ${date.getDate()}`
}

export function DingTalkSkin({ doc }: { doc: DocumentRecord }) {
  const zh = lang === 'zh'
  const t = zh ? STR.zh : STR.en
  const body = articleBody(doc)
  const chunks = splitMarkdownForChat(body)
  const startMins = chunks.length * 2 + 4
  const stampFor = (i: number) => fmtHM(minutesAgo(startMins - i * 2))
  const reads = [18, 17, 15, 14, 12, 11, 9, 8, 7, 6, 6, 5, 5, 4]
  const readAt = (i: number) => reads[i] ?? 4
  const replyAfter = Math.floor((Math.max(chunks.length, 1) - 1) / 2)
  const accountInitial = aliasInitial()
  const avChar = t.sender.charAt(0)
  const nav = zh ? ['消息', '日历', '待办', '文档', '会议', '通讯录', '工作台'] : ['Messages', 'Calendar', 'To-Do', 'Docs', 'Meetings', 'Contacts', 'Workbench']
  type ChatSeed = Omit<DingTalkChatRow, 'date'> & { m?: number; d?: number; hue?: number }
  const seeds: ChatSeed[] = zh ? [
    { name: '审批', tag: 'bot', tagLabel: t.bot, preview: '你有一条审批待处理', m: 76, hue: 210 },
    { name: '部门群', preview: '下周一例会改到 10:30', m: 158, hue: 152, group: true, badge: 5 },
    { name: '钉钉小秘书', tag: 'gov', tagLabel: t.official, preview: '新版本功能上线，点击查看', d: 1, logo: true },
    { name: '公告', preview: '全员会议安排', d: 1, hue: 24 },
    { name: 'HR 小助手', tag: 'bot', tagLabel: t.bot, preview: '本月工资条已发送，请查收', d: 4, hue: 336 },
    { name: 'IT 服务台', tag: 'bot', tagLabel: t.bot, preview: 'VPN 证书本周到期，请及时更新', d: 5, hue: 262 },
    { name: '下午茶闲聊群', preview: '今天的奶茶拼单来了', d: 8, hue: 32, group: true, muted: true },
  ] : [
    { name: 'Approvals', tag: 'bot', tagLabel: t.bot, preview: 'You have one approval pending', m: 76, hue: 210 },
    { name: 'Team Group', preview: 'Monday standup moved to 10:30', m: 158, hue: 152, group: true, badge: 5 },
    { name: 'DingTalk Assistant', tag: 'gov', tagLabel: t.official, preview: 'New features are live - take a look', d: 1, logo: true },
    { name: 'Announcements', preview: 'All-hands meeting schedule', d: 1, hue: 24 },
    { name: 'HR Helper', tag: 'bot', tagLabel: t.bot, preview: 'Your payslip for this month is out', d: 4, hue: 336 },
    { name: 'IT Helpdesk', tag: 'bot', tagLabel: t.bot, preview: 'VPN certificate expires this week', d: 5, hue: 262 },
    { name: 'Coffee & Chat', preview: 'Bubble tea group order is up', d: 8, hue: 32, group: true, muted: true },
  ]
  const chats: DingTalkChatRow[] = seeds.map(({ m, d, ...row }) => ({ ...row, date: m != null ? fmtHM(minutesAgo(m)) : relDay(d ?? 1, zh) }))
  const ownReply = <div className="dt-msg dt-msg-own"><div className="dt-msg-col"><div className="dt-bubble dt-bubble-own">{t.reply}</div><div className="dt-receipt dt-receipt-own">{t.readOwn}</div></div><span className="dt-msg-av dt-av-me">{accountInitial}</span></div>

  return (
    <DingTalkFrame chatRows={[{ name: t.group, preview: `${t.sender}: ${doc.title}`, date: fmtHM(minutesAgo(4)), active: true, group: true }, ...chats]} labels={{ group: t.group, members: t.members, sender: t.sender, accountInitial, nav }}>
      <SkinSwitcher className="dt-switch" />
      <div className="dt-date">{t.today} {fmtHM(minutesAgo(startMins))}</div>
      <div className="dt-msg"><span className="dt-msg-av">{avChar}</span><div className="dt-msg-col"><div className="dt-msg-sender"><span className="dt-msg-name">{t.sender}</span><span className="dt-tag dt-tag-bot">{t.bot}</span><span className="dt-msg-time">{stampFor(0)}</span></div><div className="dt-bubble"><div className="dt-msg-title">{doc.title}</div><div className="dt-md markdown-body"><MarkdownContent markdown={chunks[0] ?? ''} baseUrl={doc.sourceUrl} /></div></div><div className="dt-receipt">{t.read(readAt(0))}</div></div></div>
      {replyAfter === 0 && ownReply}
      {chunks.slice(1).map((chunk, i) => <div key={i} className="dt-msg-run"><div className="dt-msg"><span className="dt-msg-av">{avChar}</span><div className="dt-msg-col"><div className="dt-bubble"><div className="dt-md markdown-body"><MarkdownContent markdown={chunk} baseUrl={doc.sourceUrl} /></div></div><div className="dt-receipt">{t.read(readAt(i + 1))}</div></div></div>{replyAfter === i + 1 && ownReply}</div>)}
    </DingTalkFrame>
  )
}

const dingtalk: SkinDefinition = { id: 'dingtalk', label: 'DingTalk', appName: 'DingTalk', fileExtension: 'txt', accent: '#007fff', faviconGlyph: 'D', i18nNames: { zh: { label: '钉钉', appName: '钉钉' } }, Surface: DingTalkSkin, Logo: DingTalkLogo }
export default dingtalk
