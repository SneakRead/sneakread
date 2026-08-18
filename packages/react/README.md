# @sneakread/react

Small React host package for reusable SneakRead application chrome. Each skin
has an independent JavaScript and CSS subpath:

```tsx
import { SlackFrame } from '@sneakread/react/slack'
import '@sneakread/react/slack/style.css'
```

```tsx
<SlackFrame>
  <p>Host-owned messages and controls</p>
</SlackFrame>
```

Available imports:

`word`, `vscode`, `claude-code`, `docs`, `notion`, `lark-docs`, `slack`, `lark`,
`dingtalk`, `wecom`, `wps`, `teams`, `gmail`, `excel`, `outlook`.

For every name, import `{Name}Frame` from `@sneakread/react/<name>` and its
side-effect stylesheet from `@sneakread/react/<name>/style.css`. The package
build discovers entries from `src/*.tsx`; it emits matching JS, scoped CSS,
and declaration artifacts without a manual export list.

Host slots differ by product: document frames take `children`; chat frames
also expose composer, sidebar/list, logo, controls, and menu slots; Excel
exposes formula, sheet-tab, and status slots; VS Code exposes sidebar, tabs,
breadcrumbs, panel, and status slots. Use the exported TypeScript props for
the exact contract.

React is a peer dependency. `fileMenu` is host-owned and renders in the real
File control; when omitted, the control remains discoverable through
`data-appmenu="file"` for host menu delegation.

Slack hosts can wire the Home rail button without recreating its icon, hide the
default rail footer with `railFooter={null}`, or move the File control to the
channel header:

```tsx
<SlackFrame
  onHome={() => setView('home')}
  railFooter={null}
  fileMenu={menu}
  fileMenuPlacement="channel"
>
  {messages}
</SlackFrame>
```

`fileMenuPlacement` defaults to `"sidebar"`; `railFooter={undefined}` keeps the
default footer. The frame owns the single `data-appmenu="file"` marker in
either placement.

Do not import SneakRead app/core/reader code, `react-dom`, Monaco, or another
skin. Do not add a generic `SkinFrame`; preserve each product's distinct
frame and use its typed slots and labels.
