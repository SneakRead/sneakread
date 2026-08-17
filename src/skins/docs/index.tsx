import type { DocumentRecord } from '../../core/types'
import type { SkinDefinition } from '../types'
import { articleBody } from '../../core/content'
import { aliasInitial } from '../../core/alias'
import { MarkdownContent, SkinSwitcher } from '../shared'
import { DocsFrame, DocsLogo } from '@sneakread/react/docs'
import '@sneakread/react/docs/style.css'

export function DocsSkin({ doc }: { doc: DocumentRecord }) {
  return <DocsFrame fileName={doc.fileName} accountInitial={aliasInitial()} logo={<DocsLogo size={40} />}>
    <SkinSwitcher className="paper-switch" />
    <h1>{doc.title}</h1>
    <MarkdownContent markdown={articleBody(doc)} baseUrl={doc.sourceUrl} />
  </DocsFrame>
}

const docs: SkinDefinition = { id: 'docs', label: 'Google Docs', appName: 'Google Docs', fileExtension: 'gdoc', accent: '#4285f4', faviconGlyph: 'D', Surface: DocsSkin }
export default docs
