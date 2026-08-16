import type { ReactNode } from 'react'
import {
  ArrowRedo20Regular,
  ArrowUndo20Regular,
  ClipboardPaste24Regular,
  Copy20Regular,
  Cut20Regular,
  Highlight20Regular,
  Save20Regular,
  Search20Regular,
  TextAlignCenter20Regular,
  TextAlignJustify20Regular,
  TextAlignLeft20Regular,
  TextAlignRight20Regular,
  TextBold20Regular,
  TextBulletList20Regular,
  TextColor20Regular,
  TextItalic20Regular,
  TextNumberListLtr20Regular,
  TextStrikethrough20Regular,
  TextUnderline20Regular,
} from '@fluentui/react-icons'
import './word.css'

export type WordFrameProps = {
  /** The document title shown in the Word title bar. */
  fileName: string
  /** Approximate document word count shown in the status bar. */
  wordCount?: number
  /** BCP-47 locale used for the status bar proofing language. */
  locale?: string
  /** Initial shown in the account avatar. */
  accountInitial?: string
  /** Optional host-owned brand/home entry. Defaults to the Word mark. */
  logo?: ReactNode
  /** Labels for hosts that localize the surrounding application. */
  labels?: Partial<WordChromeLabels>
  /** Host-owned File menu mount. Defaults to the discoverable File tab. */
  fileMenu?: ReactNode
  children: ReactNode
}

export type WordChromeLabels = {
  tabs: readonly string[]
  savedTo: string
  search: string
  searchShortcut: string
  autoSave: string
  save: string
  undo: string
  redo: string
  comments: string
  share: string
  paste: string
  cut: string
  copy: string
  clipboard: string
  font: string
  fontName: string
  fontSize: string
  bold: string
  italic: string
  underline: string
  strikethrough: string
  highlight: string
  textColor: string
  paragraph: string
  bulletList: string
  numberedList: string
  alignLeft: string
  alignCenter: string
  alignRight: string
  alignJustify: string
  styles: string
  styleNames: readonly string[]
  editing: string
  find: string
  replace: string
  select: string
  pageStatus: (page: number, total: number) => string
  wordStatus: (count: number) => string
  proofingLanguage: string
}

const WORD_TABS = [
  'File',
  'Home',
  'Insert',
  'Draw',
  'Design',
  'Layout',
  'References',
  'Mailings',
  'Review',
  'View',
  'Help',
]

const DEFAULT_LABELS: WordChromeLabels = {
  tabs: WORD_TABS,
  savedTo: 'Saved to OneDrive',
  search: 'Search',
  searchShortcut: 'Alt+Q',
  autoSave: 'AutoSave',
  save: 'Save',
  undo: 'Undo',
  redo: 'Redo',
  comments: 'Comments',
  share: 'Share ▾',
  paste: 'Paste',
  cut: 'Cut',
  copy: 'Copy',
  clipboard: 'Clipboard',
  font: 'Font',
  fontName: 'Aptos (Body)',
  fontSize: '11',
  bold: 'Bold',
  italic: 'Italic',
  underline: 'Underline',
  strikethrough: 'Strikethrough',
  highlight: 'Text highlight color',
  textColor: 'Font color',
  paragraph: 'Paragraph',
  bulletList: 'Bulleted list',
  numberedList: 'Numbering',
  alignLeft: 'Align left',
  alignCenter: 'Center',
  alignRight: 'Align right',
  alignJustify: 'Justify',
  styles: 'Styles',
  styleNames: ['Normal', 'No Spacing', 'Heading 1', 'Heading 2', 'Title'],
  editing: 'Editing',
  find: 'Find',
  replace: 'Replace',
  select: 'Select',
  pageStatus: (page, total) => `Page ${page} of ${total}`,
  wordStatus: (count) => `${count} words`,
  proofingLanguage: 'English (US)',
}

const STATUS_LANGUAGES: Record<string, string> = {
  en: 'English (US)',
  zh: '中文(中国)',
  es: 'Español (España)',
  hi: 'हिन्दी (भारत)',
  ar: 'العربية',
  pt: 'Português (Brasil)',
  ru: 'Русский (Россия)',
  ja: '日本語',
  fr: 'Français (France)',
  de: 'Deutsch (Deutschland)',
}

function localeKey(locale: string | undefined) {
  return locale?.toLowerCase().split('-')[0] || 'en'
}

function initial(value: string | undefined) {
  return value?.trim().charAt(0).toUpperCase() || 'M'
}

function WordLogo() {
  return (
    <svg className="sr-word-logo" width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#185ABD" d="M28 4H10a2 2 0 0 0-2 2v9h20V4Z" />
      <path fill="#103F91" d="M28 15h-6v18h6a2 2 0 0 0 2-2V15Z" />
      <path fill="#2B7CD3" d="M8 15h14v18H10a2 2 0 0 1-2-2V15Z" />
      <rect x="18" y="10" width="26" height="28" rx="3" fill="#41A5EE" />
      <path fill="#fff" d="M25 17h2.2l1.5 8.7 1.7-8.7h2.3l1.7 8.7 1.5-8.7H39l-2.6 14h-2.5l-1.7-8.4-1.7 8.4h-2.5L25 17Z" />
    </svg>
  )
}

function WindowButtons() {
  return (
    <div className="sr-word-window-buttons" aria-hidden="true">
      <span className="sr-word-window-button">
        <svg width="10" height="10" viewBox="0 0 10 10"><line x1="0" y1="5" x2="10" y2="5" stroke="currentColor" strokeWidth="1" /></svg>
      </span>
      <span className="sr-word-window-button">
        <svg width="10" height="10" viewBox="0 0 10 10"><rect x="0.5" y="0.5" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="1" /></svg>
      </span>
      <span className="sr-word-window-button sr-word-window-close">
        <svg width="10" height="10" viewBox="0 0 10 10">
          <line x1="0.5" y1="0.5" x2="9.5" y2="9.5" stroke="currentColor" strokeWidth="1" />
          <line x1="9.5" y1="0.5" x2="0.5" y2="9.5" stroke="currentColor" strokeWidth="1" />
        </svg>
      </span>
    </div>
  )
}

function TitleBar({ fileName, accountInitial, logo, labels }: Pick<WordFrameProps, 'fileName' | 'accountInitial' | 'logo'> & { labels: WordChromeLabels }) {
  return (
    <header className="sr-word-titlebar">
      <div className="sr-word-qat">
        {logo ?? <WordLogo />}
        <span className="sr-word-autosave" title={labels.autoSave}>
          <span className="sr-word-autosave-track"><span className="sr-word-autosave-knob" /></span>
          {labels.autoSave}
        </span>
        <button type="button" aria-label={labels.save}><Save20Regular /></button>
        <button type="button" aria-label={labels.undo}><ArrowUndo20Regular /></button>
        <button type="button" aria-label={labels.redo}><ArrowRedo20Regular /></button>
      </div>
      <div className="sr-word-doctitle">
        <span className="sr-word-doctitle-name">{fileName}</span>
        <span className="sr-word-doctitle-sub">{labels.savedTo}</span>
      </div>
      <div className="sr-word-search">
        <Search20Regular />
        <span>{labels.search}</span>
        <span className="sr-word-search-kbd">{labels.searchShortcut}</span>
      </div>
      <div className="sr-word-titlebar-right">
        <span className="sr-word-account">{initial(accountInitial)}</span>
        <WindowButtons />
      </div>
    </header>
  )
}

function RibbonTabs({ fileMenu, labels }: { fileMenu?: ReactNode; labels: WordChromeLabels }) {
  return (
    <nav className="sr-word-ribbon-tabs">
      {labels.tabs.map((tab, index) => (
        <span
          key={tab}
          className={index === 1 ? 'sr-word-is-active' : index === 0 ? 'sr-word-file-tab' : undefined}
          data-appmenu={index === 0 ? 'file' : undefined}
        >
          {index === 0 ? fileMenu ?? tab : tab}
        </span>
      ))}
      <div className="sr-word-tabs-right">
        <span className="sr-word-tabs-command">{labels.comments}</span>
        <span className="sr-word-tabs-share">{labels.share}</span>
      </div>
    </nav>
  )
}

function Ribbon({ labels }: { labels: WordChromeLabels }) {
  return (
    <div className="sr-word-ribbon">
      <div className="sr-word-group">
        <div className="sr-word-row">
          <button type="button" className="sr-word-button-large" aria-label={labels.paste}><ClipboardPaste24Regular /><span>{labels.paste}</span></button>
          <div className="sr-word-column">
            <button type="button" className="sr-word-button-row" aria-label={labels.cut}><Cut20Regular /> {labels.cut}</button>
            <button type="button" className="sr-word-button-row" aria-label={labels.copy}><Copy20Regular /> {labels.copy}</button>
          </div>
        </div>
        <div className="sr-word-group-name">{labels.clipboard}</div>
      </div>
      <div className="sr-word-group">
        <div className="sr-word-column">
          <div className="sr-word-row sr-word-font-row"><span className="sr-word-fontbox">{labels.fontName}</span><span className="sr-word-sizebox">{labels.fontSize}</span></div>
          <div className="sr-word-row">
            <button type="button" className="sr-word-button-small" aria-label={labels.bold}><TextBold20Regular /></button>
            <button type="button" className="sr-word-button-small" aria-label={labels.italic}><TextItalic20Regular /></button>
            <button type="button" className="sr-word-button-small" aria-label={labels.underline}><TextUnderline20Regular /></button>
            <button type="button" className="sr-word-button-small" aria-label={labels.strikethrough}><TextStrikethrough20Regular /></button>
            <button type="button" className="sr-word-button-small sr-word-button-highlight" aria-label={labels.highlight}><Highlight20Regular /></button>
            <button type="button" className="sr-word-button-small sr-word-button-color" aria-label={labels.textColor}><TextColor20Regular /></button>
          </div>
        </div>
          <div className="sr-word-group-name">{labels.font}</div>
      </div>
      <div className="sr-word-group">
        <div className="sr-word-column">
          <div className="sr-word-row"><button type="button" className="sr-word-button-small" aria-label={labels.bulletList}><TextBulletList20Regular /></button><button type="button" className="sr-word-button-small" aria-label={labels.numberedList}><TextNumberListLtr20Regular /></button></div>
          <div className="sr-word-row"><button type="button" className="sr-word-button-small" aria-label={labels.alignLeft}><TextAlignLeft20Regular /></button><button type="button" className="sr-word-button-small" aria-label={labels.alignCenter}><TextAlignCenter20Regular /></button><button type="button" className="sr-word-button-small" aria-label={labels.alignRight}><TextAlignRight20Regular /></button><button type="button" className="sr-word-button-small" aria-label={labels.alignJustify}><TextAlignJustify20Regular /></button></div>
        </div>
        <div className="sr-word-group-name">{labels.paragraph}</div>
      </div>
      <div className="sr-word-group sr-word-group-grow">
        <div className="sr-word-styles">{labels.styleNames.map((style, index) => <span key={style} className={index === 0 ? 'sr-word-style sr-word-style-active' : 'sr-word-style'}>{style}</span>)}</div>
        <div className="sr-word-group-name">{labels.styles}</div>
      </div>
      <div className="sr-word-group">
        <div className="sr-word-column"><button type="button" className="sr-word-button-row" aria-label={labels.find}><Search20Regular /> {labels.find}</button><button type="button" className="sr-word-button-row" aria-label={labels.replace}>{labels.replace}</button><button type="button" className="sr-word-button-row" aria-label={labels.select}>{labels.select}</button></div>
        <div className="sr-word-group-name">{labels.editing}</div>
      </div>
    </div>
  )
}

export function WordFrame({ fileName, wordCount, locale, accountInitial, logo, labels: labelOverrides, fileMenu, children }: WordFrameProps) {
  const key = localeKey(locale)
  const labels = { ...DEFAULT_LABELS, ...labelOverrides }
  const pageStatus = labelOverrides?.pageStatus ?? (key === 'zh' ? (page, total) => `页面：${page}/${total}` : DEFAULT_LABELS.pageStatus)
  const wordStatus = labelOverrides?.wordStatus ?? (key === 'zh' ? (count) => `字数：${count}` : DEFAULT_LABELS.wordStatus)
  const proofingLanguage = labelOverrides?.proofingLanguage ?? STATUS_LANGUAGES[key] ?? DEFAULT_LABELS.proofingLanguage
  return (
    <div className="sr-word-embed sr-word">
      <TitleBar fileName={fileName} accountInitial={accountInitial} logo={logo} labels={labels} />
      <RibbonTabs fileMenu={fileMenu} labels={labels} />
      <Ribbon labels={labels} />
      <div className="sr-word-ruler" aria-hidden="true" />
      <div className="sr-word-paper-canvas">{children}</div>
      <footer className="sr-word-status">
        <span>{pageStatus(1, 4)}</span>
        <span>{wordStatus(wordCount ?? 0)}</span>
        <span>{proofingLanguage}</span>
        <span className="sr-word-status-right">100%</span>
      </footer>
    </div>
  )
}
