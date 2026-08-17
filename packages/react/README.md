# @sneakread/react

Small React host package for reusable SneakRead application chrome. Each
`src/<skin>.tsx` entry is published as an independent `<skin>` subpath:

```tsx
import { WordFrame } from '@sneakread/react/word'
import '@sneakread/react/word/style.css'
```

```tsx
<WordFrame fileName="Notes.docx" wordCount={120} locale="en" accountInitial="M">
  <article>Host-owned document content</article>
</WordFrame>
```

Every skin has matching JavaScript, scoped CSS, and declaration artifacts. The
CSS subpath is a side-effect import and has a shared empty `style.d.ts` for
TypeScript resolution.

React is a peer dependency. The optional `fileMenu` slot is rendered inside
the real File tab; when omitted, the tab remains discoverable through
`data-appmenu="file"` for host menu delegation.

`locale` selects the proofing language and localized status text. Hosts that
localize the complete Word chrome should pass typed `labels` overrides.
