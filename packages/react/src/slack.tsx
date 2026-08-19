import type { ReactNode } from 'react'
import type { FluentIcon } from '@fluentui/react-icons'
import {
  Add20Regular,
  Alert20Regular,
  Chat20Regular,
  ChevronDown20Regular,
  Clock20Regular,
  Code20Regular,
  Edit20Regular,
  Headphones20Regular,
  Home20Regular,
  Link20Regular,
  Mention20Regular,
  MoreHorizontal20Regular,
  NumberSymbol20Regular,
  QuestionCircle20Regular,
  Search20Regular,
  Send20Regular,
  Star20Regular,
  TextBold20Regular,
  TextBulletList20Regular,
  TextItalic20Regular,
  TextStrikethrough20Regular,
  Video20Regular,
} from '@fluentui/react-icons'
import './slack.css'

export type SlackFrameLabels = {
  workspace: string
  search: string
  help: string
  threads: string
  drafts: string
  channels: string
  directMessages: string
  huddle: string
  channel: string
  messagePlaceholder: string
  accountInitial: string
}

export type SlackFrameProps = {
  children: ReactNode
  composer?: ReactNode
  fileMenu?: ReactNode
  fileMenuPlacement?: 'sidebar' | 'channel'
  logo?: ReactNode
  avatar?: { initial: string; background: string }
  onHome?: () => void
  railFooter?: ReactNode
  controls?: ReactNode
  labels?: Partial<SlackFrameLabels>
}

const DEFAULT_LABELS: SlackFrameLabels = {
  workspace: 'Project HQ',
  search: 'Search Project HQ',
  help: 'Help',
  threads: 'Threads',
  drafts: 'Drafts & sent',
  channels: 'Channels',
  directMessages: 'Direct messages',
  huddle: 'Huddle',
  channel: 'reading',
  messagePlaceholder: 'Message #reading',
  accountInitial: 'M',
}

const RAIL: { label: string; Icon: FluentIcon }[] = [
  { label: 'Home', Icon: Home20Regular },
  { label: 'DMs', Icon: Chat20Regular },
  { label: 'Activity', Icon: Alert20Regular },
  { label: 'Later', Icon: Clock20Regular },
  { label: 'More', Icon: MoreHorizontal20Regular },
]
const CHANNELS = ['general', 'random', 'engineering', 'design-crit', 'watercooler']
const DMS = [
  { name: 'Design Sync', hue: 168, on: true },
  { name: 'On-call', hue: 268, on: false },
  { name: 'Data Team', hue: 24, on: true },
]

function Icon({ icon: Component, size = 20 }: { icon: FluentIcon; size?: number }) {
  return <Component fontSize={size} />
}

function DefaultControls({ labels, includeMenu = true }: { labels: SlackFrameLabels; includeMenu?: boolean }) {
  return (
    <>
      <span className="sl-chan-members"><Icon icon={Star20Regular} size={14} /></span>
      <button type="button" className="sl-huddle"><Icon icon={Headphones20Regular} size={15} /> {labels.huddle}</button>
      <span className="sl-chan-ic"><Icon icon={Video20Regular} size={16} /></span>
      {includeMenu && <span className="sl-chan-ic"><Icon icon={MoreHorizontal20Regular} size={16} /></span>}
    </>
  )
}

function DefaultRailFooter({ avatar, logo, labels }: Pick<SlackFrameProps, 'avatar' | 'logo'> & { labels: SlackFrameLabels }) {
  return (
    <div className="sl-rail-foot">
      <button type="button" className="sl-rail-new" aria-label="New"><Icon icon={Add20Regular} size={20} /></button>
      <span className="sl-rail-me" style={avatar ? { background: avatar.background } : undefined}>{logo ?? avatar?.initial ?? labels.accountInitial}<em className="sl-presence" /></span>
    </div>
  )
}

function DefaultComposer({ labels }: { labels: SlackFrameLabels }) {
  return (
    <div className="sl-composer">
      <div className="sl-composer-tools">
        <Icon icon={TextBold20Regular} size={15} />
        <Icon icon={TextItalic20Regular} size={15} />
        <Icon icon={TextStrikethrough20Regular} size={15} />
        <Icon icon={Link20Regular} size={15} />
        <Icon icon={TextBulletList20Regular} size={15} />
        <Icon icon={Code20Regular} size={15} />
      </div>
      <div className="sl-composer-input">{labels.messagePlaceholder}</div>
      <div className="sl-composer-foot">
        <span className="sl-composer-left">
          <Icon icon={Add20Regular} size={16} />
          <span aria-hidden="true">☺</span>
          <Icon icon={Mention20Regular} size={16} />
        </span>
        <span className="sl-send"><Icon icon={Send20Regular} size={15} /></span>
      </div>
    </div>
  )
}

export function SlackFrame({ children, composer, fileMenu, fileMenuPlacement = 'sidebar', logo, avatar, onHome, railFooter, controls, labels: overrides }: SlackFrameProps) {
  const labels = { ...DEFAULT_LABELS, ...overrides }
  const channelFileMenu = fileMenuPlacement === 'channel'
  return (
    <div className="sr-slack slack">
      <div className="sl-topbar">
        <div className="sl-top-nav" aria-hidden="true"><span>‹</span><span>›</span></div>
        <div className="sl-search"><Icon icon={Search20Regular} size={15} /><span>{labels.search}</span></div>
        <button type="button" className="sl-top-help" aria-label={labels.help}><Icon icon={QuestionCircle20Regular} size={18} /></button>
      </div>
      <div className="sl-body">
        <nav className="sl-rail">
          <div className="sl-rail-items">
            {RAIL.map(({ label, Icon: RailIcon }, index) => (
              <button key={label} type="button" className={index === 0 ? 'sl-rail-btn is-active' : 'sl-rail-btn'} onClick={index === 0 ? onHome : undefined}>
                <span className="sl-rail-ic"><RailIcon fontSize={20} /></span>
                <span className="sl-rail-label">{label}</span>
              </button>
            ))}
          </div>
          {railFooter === undefined ? <DefaultRailFooter avatar={avatar} logo={logo} labels={labels} /> : railFooter}
        </nav>
        <aside className="sl-side">
          <div className="sl-side-head">
            <span className="sl-file-trigger" data-appmenu={channelFileMenu ? undefined : 'file'}>
              {channelFileMenu ? <><b>{labels.workspace}</b><Icon icon={ChevronDown20Regular} size={16} /></> : fileMenu ?? <><b>{labels.workspace}</b><Icon icon={ChevronDown20Regular} size={16} /></>}
            </span>
            <span className="sl-side-compose" aria-hidden="true"><Icon icon={Edit20Regular} size={16} /></span>
          </div>
          <div className="sl-side-scroll">
            <div className="sl-quick"><span className="sl-quick-row">{labels.threads}</span><span className="sl-quick-row">{labels.drafts}</span></div>
            <div className="sl-section"><Icon icon={ChevronDown20Regular} size={13} /> {labels.channels}</div>
            {CHANNELS.map((channel) => <span key={channel} className="sl-chan"><Icon icon={NumberSymbol20Regular} size={15} />{channel}</span>)}
            <span className="sl-chan is-active"><Icon icon={NumberSymbol20Regular} size={15} />{labels.channel}</span>
            <div className="sl-section"><Icon icon={ChevronDown20Regular} size={13} /> {labels.directMessages}</div>
            {DMS.map((dm) => <span key={dm.name} className="sl-dm"><span className="sl-dm-av" style={{ background: `hsl(${dm.hue} 55% 45%)` }}>{dm.name.charAt(0)}<em className={dm.on ? 'sl-presence on' : 'sl-presence'} /></span>{dm.name}</span>)}
          </div>
        </aside>
        <main className="sl-main">
          <header className="sl-chan-head">
            <div className="sl-chan-title"><Icon icon={NumberSymbol20Regular} size={17} /><b>{labels.channel}</b><Icon icon={ChevronDown20Regular} size={15} /></div>
            <div className="sl-chan-actions">
              {controls ?? <DefaultControls labels={labels} includeMenu={!channelFileMenu} />}
              {channelFileMenu && <span className="sl-chan-ic" data-appmenu="file">{fileMenu ?? <Icon icon={MoreHorizontal20Regular} size={16} />}</span>}
            </div>
          </header>
          <div className="sl-stream">{children}</div>
          {composer ?? <DefaultComposer labels={labels} />}
        </main>
      </div>
    </div>
  )
}
