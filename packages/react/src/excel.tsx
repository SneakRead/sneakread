import type { ReactNode } from 'react'
import {
  ArrowRedo20Regular, ArrowUndo20Regular, Autosum20Regular, BorderAll20Regular, ClipboardPaste24Regular,
  Copy20Regular, Cut20Regular, Money20Regular, PaintBucket20Regular, Search20Regular, Table20Regular,
  TableCellsMerge20Regular, TableDeleteRow20Regular, TableInsertRow20Regular, TextAlignCenter20Regular,
  TextAlignLeft20Regular, TextAlignRight20Regular, TextBold20Regular, TextColor20Regular, TextItalic20Regular,
  TextUnderline20Regular, TextWrapOff20Regular, ArrowSortDownLines20Regular, Save20Regular,
} from '@fluentui/react-icons'
import './excel.css'

export type ExcelChromeLabels = {
  autoSave: string
  savedTo: string
  search: string
  searchShortcut: string
  tabs: readonly string[]
  comments: string
  share: string
  formula: string
  ready: string
  zoom: string
}

export type ExcelFrameProps = {
  fileName: string
  logo?: ReactNode
  fileMenu?: ReactNode
  controls?: ReactNode
  labels?: Partial<ExcelChromeLabels>
  formulaBar?: ReactNode
  sheetTabs?: ReactNode
  statusBar?: ReactNode
  children: ReactNode
}

const DEFAULT_LABELS: ExcelChromeLabels = {
  autoSave: 'AutoSave', savedTo: 'Saved to OneDrive', search: 'Search', searchShortcut: 'Alt+Q',
  tabs: ['File', 'Home', 'Insert', 'Draw', 'Page Layout', 'Formulas', 'Data', 'Review', 'View', 'Automate', 'Help'],
  comments: 'Comments', share: 'Share ▾', formula: 'fx', ready: 'Ready', zoom: '100%',
}

function ExcelLogo() {
  return <svg className="ms-appmark-svg" width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#107C41" d="M28 4H10a2 2 0 0 0-2 2v9h20V4Z" /><path fill="#0A5A2E" d="M28 15h-6v18h6a2 2 0 0 0 2-2V15Z" /><path fill="#21A366" d="M8 15h14v18H10a2 2 0 0 1-2-2V15Z" /><rect x="18" y="10" width="26" height="28" rx="3" fill="#33C481" /><path fill="#fff" d="M26.6 17h3.2l2.2 4 2.3-4h3.1l-3.7 6.9 3.9 7.1h-3.2l-2.4-4.4-2.4 4.4h-3.2l3.9-7.1L26.6 17Z" /></svg>
}

function WindowButtons() {
  return <div className="ms-window-buttons" aria-hidden="true"><span>—</span><span>□</span><span>×</span></div>
}

function TitleBar({ fileName, logo, labels }: Pick<ExcelFrameProps, 'fileName' | 'logo'> & { labels: ExcelChromeLabels }) {
  return <div className="ms-titlebar excel-title"><div className="ms-qat">{logo ?? <ExcelLogo />}<span className="ms-autosave"><span className="ms-autosave-track"><span className="ms-autosave-knob" /></span>{labels.autoSave}</span><button type="button" aria-label="Save"><Save20Regular /></button><button type="button" aria-label="Undo"><ArrowUndo20Regular /></button><button type="button" aria-label="Redo"><ArrowRedo20Regular /></button></div><div className="ms-doctitle"><span className="ms-doctitle-name">{fileName}</span><span className="ms-doctitle-sub">{labels.savedTo}</span></div><div className="ms-search"><Search20Regular /><span>{labels.search}</span><span className="ms-search-kbd">{labels.searchShortcut}</span></div><div className="ms-titlebar-right"><span className="ms-account">M</span><WindowButtons /></div></div>
}

function HomeRibbon() {
  return <div className="ms-ribbon excel-ribbon"><div className="ms-group"><div className="ms-row"><button type="button" className="ms-btn-lg"><ClipboardPaste24Regular /><span>Paste</span></button><div className="ms-col"><button type="button" className="ms-btn-row"><Cut20Regular /> Cut</button><button type="button" className="ms-btn-row"><Copy20Regular /> Copy</button></div></div><div className="ms-group-name">Clipboard</div></div><div className="ms-group"><div className="ms-col"><div className="ms-row ms-font-row"><span className="ms-fontbox">Calibri</span><span className="ms-sizebox">11</span></div><div className="ms-row"><button type="button" className="ms-btn-sm"><TextBold20Regular /></button><button type="button" className="ms-btn-sm"><TextItalic20Regular /></button><button type="button" className="ms-btn-sm"><TextUnderline20Regular /></button><button type="button" className="ms-btn-sm"><BorderAll20Regular /></button><button type="button" className="ms-btn-sm"><PaintBucket20Regular /></button><button type="button" className="ms-btn-sm"><TextColor20Regular /></button></div></div><div className="ms-group-name">Font</div></div><div className="ms-group"><div className="ms-col"><div className="ms-row"><button type="button" className="ms-btn-sm"><TextAlignLeft20Regular /></button><button type="button" className="ms-btn-sm"><TextAlignCenter20Regular /></button><button type="button" className="ms-btn-sm"><TextAlignRight20Regular /></button></div><div className="ms-row"><button type="button" className="ms-btn-row"><TextWrapOff20Regular /> Wrap</button><button type="button" className="ms-btn-row"><TableCellsMerge20Regular /> Merge</button></div></div><div className="ms-group-name">Alignment</div></div><div className="ms-group"><div className="ms-col"><div className="ms-row ms-font-row"><span className="ms-fontbox ms-numbox">General ▾</span></div><div className="ms-row"><button type="button" className="ms-btn-sm"><Money20Regular /></button><button type="button" className="ms-btn-sm ms-btn-txt">%</button><button type="button" className="ms-btn-sm ms-btn-txt">.00</button></div></div><div className="ms-group-name">Number</div></div><div className="ms-group"><div className="ms-row"><button type="button" className="ms-btn-row"><TableInsertRow20Regular /> Insert</button><button type="button" className="ms-btn-row"><TableDeleteRow20Regular /> Delete</button><button type="button" className="ms-btn-row"><Table20Regular /> Format</button></div><div className="ms-group-name">Cells</div></div><div className="ms-group"><div className="ms-row"><button type="button" className="ms-btn-row"><Autosum20Regular /> AutoSum</button><button type="button" className="ms-btn-row"><ArrowSortDownLines20Regular /> Sort</button><button type="button" className="ms-btn-row"><Search20Regular /> Find</button></div><div className="ms-group-name">Editing</div></div></div>
}

function RibbonTabs({ fileMenu, controls, labels }: { fileMenu?: ReactNode; controls?: ReactNode; labels: ExcelChromeLabels }) {
  return <div className="ms-ribbon-tabs" style={{ background: '#107c41' }}>{labels.tabs.map((tab, i) => <span key={tab} className={i === 1 ? 'is-active' : i === 0 ? 'ms-file-tab' : undefined} data-appmenu={i === 0 ? 'file' : undefined}>{i === 0 ? fileMenu ?? tab : tab}</span>)}<div className="ms-tabs-right">{controls ?? <><span className="ms-tabs-cmd">{labels.comments}</span><span className="ms-tabs-share">{labels.share}</span></>}</div></div>
}

export function ExcelFrame({ fileName, logo, fileMenu, controls, labels: overrides, formulaBar, sheetTabs, statusBar, children }: ExcelFrameProps) {
  const labels = { ...DEFAULT_LABELS, ...overrides }
  return <div className="sr-excel msapp excel"><TitleBar fileName={fileName} logo={logo} labels={labels} /><RibbonTabs fileMenu={fileMenu} controls={controls} labels={labels} /><HomeRibbon /><div className="excel-formula">{formulaBar ?? <><span className="name-box">A1</span><span className="fx">{labels.formula}</span><span className="formula-value" /></>}</div><div className="sr-excel-body">{children}</div><div className="excel-sheet-tabs">{sheetTabs ?? <span className="excel-add">＋</span>}</div><div className="ms-status excel-status">{statusBar ?? <><span>{labels.ready}</span><span className="ms-status-right">{labels.zoom}</span></>}</div></div>
}
