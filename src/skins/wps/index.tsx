import type { DocumentRecord } from '../../core/types'
import type { SkinDefinition } from '../types'
import { articleBody } from '../../core/content'
import { MarkdownContent, SkinSwitcher } from '../shared'
import { lang } from '../../i18n'
import { WpsFrame, WpsLogo } from '@sneakread/react/wps'
import '@sneakread/react/wps/style.css'

const STR = {
  zh: { home: '首页', newTab: '新建标签', menus: ['文件', '开始', '插入', '页面', '引用', '审阅', '视图', '工具', '会员专享'], search: '查找命令、搜索模板', synced: '已同步到云文档', share: '分享', vip: '开通会员', message: '消息中心', paste: '粘贴', cut: '剪切', copy: '复制', painter: '格式刷', fontName: '宋体', fontSize: '五号', styles: ['正文', '标题 1', '标题 2', '标题 3'], find: '查找替换', select: '选择', spell: '拼写检查', saved: '文档已保存', pageLabel: (pages: number) => `页面：1/${pages}`, wordsLabel: (words: number) => `字数：${words}`, tools: ['历史版本', '批注', '全文朗读', '护眼模式', '手机查看', '更多工具'] },
  en: { home: 'Home', newTab: 'New tab', menus: ['Menu', 'Home', 'Insert', 'Page', 'References', 'Review', 'View', 'Tools', 'Premium'], search: 'Search commands, templates', synced: 'Synced to cloud', share: 'Share', vip: 'Go Premium', message: 'Messages', paste: 'Paste', cut: 'Cut', copy: 'Copy', painter: 'Painter', fontName: 'Calibri', fontSize: '11', styles: ['Normal', 'Heading 1', 'Heading 2', 'Heading 3'], find: 'Find & Replace', select: 'Select', spell: 'Spell Check', saved: 'Saved', pageLabel: (pages: number) => `Page: 1/${pages}`, wordsLabel: (words: number) => `Words: ${words}`, tools: ['History', 'Comment', 'Read Aloud', 'Eye Protection', 'View on Phone', 'More'] },
}

export function WpsSkin({ doc }: { doc: DocumentRecord }) {
  const body = articleBody(doc)
  const labels = lang === 'zh' ? STR.zh : STR.en
  return <WpsFrame fileName={doc.fileName} wordCount={doc.summary.words} pages={Math.max(1, Math.ceil((doc.summary.words || 1) / 550))} labels={labels} logo={<WpsLogo size={22} />}>
    <SkinSwitcher className="sr-wps-switch" />
    <h1 className="sr-wps-doc-title">{doc.title}</h1>
    <MarkdownContent markdown={body} baseUrl={doc.sourceUrl} />
  </WpsFrame>
}

const wps: SkinDefinition = { id: 'wps', label: 'WPS', appName: 'WPS Office', fileExtension: 'docx', accent: '#e33e38', faviconGlyph: 'W', i18nNames: { zh: { label: 'WPS 文字', appName: 'WPS Office' } }, Surface: WpsSkin, Logo: WpsLogo }
export default wps
