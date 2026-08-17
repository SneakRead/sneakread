import type { DocumentRecord } from '../../core/types'
import type { SkinDefinition } from '../types'
import { articleBody, getSiteLabel } from '../../core/content'
import { MarkdownContent, SkinSwitcher } from '../shared'
import { ClaudeCodeFrame, ClaudeCodeLogo } from '@sneakread/react/claude-code'
import '@sneakread/react/claude-code/style.css'

export { ClaudeCodeLogo } from '@sneakread/react/claude-code'

function Surface({ doc }: { doc: DocumentRecord }) {
  const body = articleBody(doc)
  const host = getSiteLabel(doc.sourceUrl)
  const project = (doc.projectName || 'workspace').toLowerCase()
  const tokensUsed = 14000 + (9 + (new Date().getMinutes() % 17)) * 260 + Math.round(doc.summary.words * 1.4)
  const contextLeft = Math.max(12, Math.min(93, Math.round(((200000 - tokensUsed) / 200000) * 100)))

  return (
    <ClaudeCodeFrame
      projectName={project}
      host={host}
      words={doc.summary.words}
      links={doc.summary.links}
      contextLeft={contextLeft}
      beforeContent={<SkinSwitcher className="cc-switch" />}
      content={
        <>
          <h1 className="cc-article-title">{doc.title}</h1>
          <div className="cc-md"><MarkdownContent markdown={body} baseUrl={doc.sourceUrl} /></div>
        </>
      }
    />
  )
}

const claudeCode: SkinDefinition = {
  id: 'claude-code',
  label: 'Claude Code',
  appName: 'Claude Code',
  fileExtension: 'md',
  accent: '#d97757',
  faviconGlyph: '✳',
  Surface,
  Logo: ClaudeCodeLogo,
}
export default claudeCode
