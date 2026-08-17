import type { ReactNode } from 'react'
import type { DocumentRecord } from '../../core/types'
import type { SkinDefinition } from '../types'
import { articleBody, getSiteLabel, parseTimestamp } from '../../core/content'
import { getAlias, aliasInitial } from '../../core/alias'
import { MarkdownContent, SkinSwitcher } from '../shared'
import { lang } from '../../i18n'
import { House, MessageSquare, Sparkles, Inbox, Search, Calendar, Plus, ChevronRight, FileText, Clock, Tag, PenLine, Link as LinkIcon } from 'lucide-react'
import { NotionFrame, NotionLogo } from '@sneakread/react/notion'
import '@sneakread/react/notion/style.css'

const RECENTS = { zh: ['本周速记', '读书笔记', '季度规划', '灵感收集', '需求池', '会议纪要'], en: ['This week’s notes', 'Reading notes', 'Quarterly plan', 'Idea inbox', 'Backlog', 'Meeting notes'] }
const FAVORITES = { zh: ['团队主页', '读书笔记', '目标与 OKR', '灵感库', '周报'], en: ['Team home', 'Reading notes', 'Goals & OKR', 'Idea vault', 'Weekly report'] }
const DB_ROWS = { zh: ['一个周末验证产品点子的流程', '远程团队协作的几个习惯', '__ARTICLE__', '增长的本质：留存比拉新更重要', '一份可复用的竞品分析模板', '关于定价的一些思考', '本周精读 · 5 篇好文', '从零搭建个人知识库', 'New page', '会议纪要 · 模板', '用户访谈提纲', '值得收藏的设计资源', '读书笔记 · 增长实战手记', '个人年度复盘框架', '本季度目标拆解', '随手记 · 灵感碎片'], en: ['Validate an idea in one weekend', 'Habits of remote teams', '__ARTICLE__', 'Growth: retention beats acquisition', 'A reusable competitor-analysis template', 'Some thoughts on pricing', 'Weekly reads · 5 good ones', 'Build a personal wiki from scratch', 'New page', 'Meeting notes · template', 'User interview guide', 'Design resources worth saving', 'Book notes · a growth playbook', 'Annual review framework', 'This quarter’s goals', 'Scratch · stray ideas'] }

function NavIcon({ children }: { children: ReactNode }) { return <span className="nt-nav-ic">{children}</span> }
function notionDate(value: string | undefined) { const date = parseTimestamp(value); return `${date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}` }
function PageRow({ icon, name, views }: { icon: string; name: string; views?: boolean }) { return <><button type="button" className="nt-page-row"><span className="nt-page-caret"><ChevronRight size={14} /></span><span className="nt-page-emoji">{icon}</span><span className="nt-page-name">{name}</span><span className="nt-page-add"><Plus size={14} /></span></button>{views && <><div className="nt-page-view">List view</div><div className="nt-page-view">Gallery view</div></>}</> }

export function NotionSkin({ doc }: { doc: DocumentRecord }) {
  const zh = lang === 'zh'
  const alias = getAlias()
  const workspace = alias ? `${alias}'s Notion` : 'My Notion'
  const databaseName = zh ? '阅读记事' : 'Reading log'
  const recent = zh ? RECENTS.zh : RECENTS.en
  const favorite = zh ? FAVORITES.zh : FAVORITES.en
  const rows = zh ? DB_ROWS.zh : DB_ROWS.en
  const sidebar = <><div className="nt-home"><button type="button" className="nt-nav nt-nav-home"><NavIcon><House size={17} /></NavIcon>{zh ? '首页' : 'Home'}</button><span className="nt-home-icons"><MessageSquare size={16} /><Sparkles size={16} /><Inbox size={16} /><Search size={16} /></span></div><div className="nt-mtg"><div className="nt-mtg-card"><Calendar size={16} /><div><b>Connect your calendar</b><span>See all your events and start meeting notes.</span></div></div><button type="button" className="nt-nav"><NavIcon><PenLine size={16} /></NavIcon>New AI meeting note</button></div><div className="nt-section">Recents</div><PageRow icon="📖" name={doc.title} />{recent.map((name) => <PageRow key={name} icon="📄" name={name} views={name === recent[1]} />)}<div className="nt-section">Favorites</div>{favorite.map((name) => <PageRow key={`f-${name}`} icon="📌" name={name} views={name === favorite[1]} />)}<div className="nt-side-foot"><button type="button" className="nt-newchat"><Sparkles size={15} />New chat<span className="nt-kbd">⌘O</span></button><button type="button" className="nt-side-compose" aria-label="New page"><PenLine size={16} /></button></div></>
  const rowsSlot = rows.map((row, index) => row === '__ARTICLE__' ? <div key="article" className="nt-row is-selected"><FileText size={17} className="nt-row-ic" /><span className="nt-row-name">{doc.title}</span></div> : <div key={index} className={row === 'New page' ? 'nt-row nt-row-faint' : 'nt-row'}><FileText size={17} className="nt-row-ic" /><span className="nt-row-name">{row}</span></div>)
  const properties = <><div className="nt-prop"><span className="nt-prop-k"><Tag size={15} />Tags</span><span className="nt-prop-v nt-prop-empty">Empty</span></div><div className="nt-prop"><span className="nt-prop-k"><Clock size={15} />Created</span><span className="nt-prop-v">{notionDate(doc.fetchedAt)}</span></div><div className="nt-prop"><span className="nt-prop-k"><Clock size={15} />Updated</span><span className="nt-prop-v">{notionDate(doc.lastSyncedAt || doc.fetchedAt)}</span></div><div className="nt-prop"><span className="nt-prop-k"><LinkIcon size={15} />URL</span><span className="nt-prop-v nt-prop-link">{getSiteLabel(doc.sourceUrl)}</span></div><div className="nt-prop nt-prop-add"><Plus size={14} />Add a property</div></>
  return <NotionFrame workspaceName={workspace} databaseName={databaseName} title={doc.title} accountInitial={aliasInitial()} logo={<NotionLogo size={20} />} sidebar={sidebar} rows={rowsSlot} properties={properties} pageTop={<SkinSwitcher className="nt-switch" />} labels={{ home: zh ? '首页' : 'Home', private: zh ? '私有' : 'Private', comments: zh ? '评论' : 'Comments', addComment: zh ? '添加评论…' : 'Add a comment…' }}><MarkdownContent markdown={articleBody(doc)} baseUrl={doc.sourceUrl} /></NotionFrame>
}

const notion: SkinDefinition = { id: 'notion', label: 'Notion', appName: 'Notion', fileExtension: 'notion', accent: '#0f0f0f', faviconGlyph: 'N', Surface: NotionSkin }
export default notion
