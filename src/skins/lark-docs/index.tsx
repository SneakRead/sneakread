import type { DocumentRecord } from '../../core/types'
import type { SkinDefinition } from '../types'
import { articleBody, clockLabel, extractOutline, minutesAgo } from '../../core/content'
import { getAlias, aliasInitial } from '../../core/alias'
import { MarkdownContent, SkinSwitcher } from '../shared'
import { lang } from '../../i18n'
import { Sparkles, ChevronsLeft } from 'lucide-react'
import { LarkDocsFrame } from '@sneakread/react/lark-docs'
import '@sneakread/react/lark-docs/style.css'

const STR = { zh: { space: '知识库', external: '外部', share: '分享', outline: '目录', shortcut: '添加快捷方式', ai: 'AI 速览', trial: '试用' }, en: { space: 'Wiki', external: 'External', share: 'Share', outline: 'Outline', shortcut: 'Add shortcut', ai: 'AI Summary', trial: 'Beta' } }
function editedLabel(zh: boolean) { const stamp = clockLabel(minutesAgo(37)); return zh ? `最近修改：今天 ${stamp}` : `Last edited today at ${stamp}` }

export function LarkDocsSkin({ doc }: { doc: DocumentRecord }) {
  const body = articleBody(doc)
  const zh = lang === 'zh'
  const t = zh ? STR.zh : STR.en
  const outline = extractOutline(body)
  const alias = getAlias()
  return <LarkDocsFrame title={doc.title} workspace={doc.projectName || t.space} accountInitial={aliasInitial()} watermark={alias || undefined} labels={{ space: t.space, external: t.external, share: t.share, outline: t.outline, shortcut: t.shortcut, edited: editedLabel(zh) }} outline={<><div className="ld-outline-head"><span className="ld-outline-name">{doc.title}</span><ChevronsLeft size={16} className="ld-outline-collapse" aria-hidden="true" /></div><div className="ld-outline-list">{outline.map((heading, index) => <div key={`${heading.text}-${index}`} className={index === 0 ? 'ld-outline-item is-active' : 'ld-outline-item'} data-level={heading.level}>{heading.text}</div>)}</div></>}>
    <SkinSwitcher className="ld-switch" />
    <h1 className="ld-doc-title">{doc.title}</h1>
    <button type="button" className="ld-ai"><Sparkles size={15} className="ld-ai-spark" />{t.ai}<span className="ld-ai-trial">{t.trial}</span></button>
    <MarkdownContent markdown={body} baseUrl={doc.sourceUrl} />
  </LarkDocsFrame>
}

const larkDocs: SkinDefinition = { id: 'lark-docs', label: 'Lark Docs', appName: 'Lark Docs', fileExtension: 'docx', accent: '#3370ff', faviconGlyph: 'L', i18nNames: { zh: { label: '飞书文档', appName: '飞书文档' } }, Surface: LarkDocsSkin }
export default larkDocs
