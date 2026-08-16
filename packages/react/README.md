# @sneakread/react

Small React host package for the reusable SneakRead Word application chrome.

```tsx
import { WordFrame } from '@sneakread/react/word'
import '@sneakread/react/word/style.css'

<WordFrame fileName="Notes.docx" wordCount={120} locale="en" accountInitial="M">
  <article>Host-owned document content</article>
</WordFrame>
```

React is a peer dependency. The optional `fileMenu` slot is rendered inside
the real File tab; when omitted, the tab remains discoverable through
`data-appmenu="file"` for host menu delegation.

`locale` selects the proofing language and localized status text. Hosts that
localize the complete Word chrome should pass typed `labels` overrides.
