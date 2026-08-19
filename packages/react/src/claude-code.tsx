import type { ReactNode } from 'react'
import './claude-code.css'

export type ClaudeCodeLabels = {
  welcome: ReactNode
  help: string
  cwd: string
  prompt: string
  fetch: string
  fetchResult: (words: number, links: number) => ReactNode
  answer: string
  done: string
  composer: ReactNode
  shortcuts: string
  status: (contextLeft: number) => ReactNode
}

export type ClaudeCodeFrameProps = {
  projectName?: string
  host?: string
  words?: number
  links?: number
  contextLeft?: number
  logo?: ReactNode
  fileMenu?: ReactNode
  controls?: ReactNode
  labels?: Partial<ClaudeCodeLabels>
  beforeContent?: ReactNode
  content: ReactNode
  composer?: ReactNode
}

const SPARK_RAYS = [0, 44, 90, 136, 180, 224, 270, 316]
function sparkRay(len: number) {
  const mid = (len * -0.62).toFixed(1)
  const low = (len * -0.28).toFixed(1)
  return `M0 ${-len} C2.7 ${mid} 3.3 ${low} 0 0 C-3.3 ${low} -2.7 ${mid} 0 ${-len} Z`
}

export function ClaudeCodeLogo({ size = 26, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#d97757" />
      <g fill="#fff" transform="translate(32 32)">
        {SPARK_RAYS.map((deg) => <path key={deg} transform={`rotate(${deg})`} d={sparkRay(deg % 44 === 0 ? 16.5 : 19)} />)}
      </g>
    </svg>
  )
}

function termSize() {
  if (typeof window === 'undefined') return { cols: 132, rows: 40 }
  return { cols: Math.max(80, Math.round((window.innerWidth - 40) / 7.8)), rows: Math.max(24, Math.round((window.innerHeight - 28) / 19.5)) }
}

const DEFAULT_LABELS: ClaudeCodeLabels = {
  welcome: <>Welcome to <b>Claude Code</b>!</>,
  help: '/help for help, /status for your current setup',
  cwd: 'cwd:',
  prompt: 'read',
  fetch: 'Fetch',
  fetchResult: (words, links) => <>200 OK · {words.toLocaleString('en-US')} words · {links.toLocaleString('en-US')} links</>,
  answer: 'Here’s the full article:',
  done: 'Done. Anything else you’d like me to dig into?',
  composer: <>Try &quot;summarize the key points&quot;</>,
  shortcuts: '? for shortcuts',
  status: (contextLeft) => <>claude-fable-5 · {contextLeft}% context left</>,
}

export function ClaudeCodeFrame({
  projectName = 'workspace',
  host = 'the source',
  words = 0,
  links = 0,
  contextLeft = 80,
  logo,
  fileMenu,
  controls,
  labels: overrides,
  beforeContent,
  content,
  composer,
}: ClaudeCodeFrameProps) {
  const labels = { ...DEFAULT_LABELS, ...overrides }
  const { cols, rows } = termSize()
  return (
    <div className="sr-claude-code claude-code">
      <header className="cc-titlebar" data-appmenu="file">
        <div className="cc-lights" aria-hidden="true"><span className="cc-light cc-light-red" /><span className="cc-light cc-light-yellow" /><span className="cc-light cc-light-green" /></div>
        <div className="cc-title">{fileMenu ?? `${projectName.toLowerCase()} — claude — ${cols}×${rows}`}</div>
        {controls ?? <div className="cc-titlebar-end" aria-hidden="true" />}
      </header>
      <div className="cc-term">
        <div className="cc-cols">
          {beforeContent}
          <div className="cc-welcome"><div className="cc-welcome-head">{logo ?? <span className="cc-spark">✻</span>} {labels.welcome}</div><div className="cc-welcome-sub">{labels.help}</div><div className="cc-welcome-sub">{labels.cwd} <span className="cc-welcome-cwd">~/projects/{projectName.toLowerCase()}</span></div></div>
          <div className="cc-user"><span className="cc-user-caret">&gt;</span> {labels.prompt} {host}</div>
          <div className="cc-tool"><div className="cc-tool-head"><span className="cc-dot cc-dot-green">⏺</span> <b className="cc-tool-name">{labels.fetch}</b><span className="cc-tool-arg">({host})</span></div><div className="cc-tool-result"><span className="cc-elbow">⎿</span><span>{labels.fetchResult(words, links)}</span></div></div>
          <div className="cc-lead"><span className="cc-dot">⏺</span> {labels.answer}</div>
          <article className="cc-article">{content}</article>
          <div className="cc-lead cc-done"><span className="cc-dot">⏺</span> {labels.done}</div>
        </div>
      </div>
      <footer className="cc-composer">
        {composer ?? <div className="cc-inputbox"><span className="cc-prompt">&gt;</span><span className="cc-cursor" aria-hidden="true" /><span className="cc-placeholder">{labels.composer}</span></div>}
        <div className="cc-statusline"><span className="cc-shortcuts">{labels.shortcuts}</span><span className="cc-status-right">{labels.status(contextLeft)}</span></div>
      </footer>
    </div>
  )
}
