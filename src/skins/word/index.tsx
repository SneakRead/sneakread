import type { DocumentRecord } from '../../core/types'
import type { SkinDefinition } from '../types'
import { articleBody } from '../../core/content'
import { WordFrame } from '@sneakread/react/word'
import { MarkdownContent, SkinSwitcher } from '../shared'
import { aliasInitial } from '../../core/alias'
import { lang } from '../../i18n'

// ===== BLOCK APPENDED BELOW =====
export function WordSkin({ doc }: { doc: DocumentRecord }) {
  const body = articleBody(doc)
  return (
    <WordFrame fileName={doc.fileName} wordCount={doc.summary.words} locale={lang} accountInitial={aliasInitial()}>
      <article className="markdown-body">
        <SkinSwitcher className="paper-switch" />
        <h1>{doc.title}</h1>
        <MarkdownContent markdown={body} baseUrl={doc.sourceUrl} />
      </article>
    </WordFrame>
  )
}

const word: SkinDefinition = {
  id: 'word',
  label: 'Word',
  appName: 'Word',
  fileExtension: 'docx',
  accent: '#2b579a',
  Surface: WordSkin,
}
export default word
