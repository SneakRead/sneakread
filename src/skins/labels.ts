// Resolve a skin's user-facing name for the current language. Most skins use
// one worldwide name; `i18nNames` overrides it where a product has a real
// regional name (飞书, Google 文档, 钉钉, …). Leaf module — imports only types,
// so both the app shell and the shared skin chrome can use it without cycles.
import type { Skin } from '../core/types'
import type { Lang } from '../i18n'

export function skinLabel(skin: Skin, lang: Lang): string {
  return skin.i18nNames?.[lang]?.label ?? skin.label
}

export function skinAppName(skin: Skin, lang: Lang): string {
  return skin.i18nNames?.[lang]?.appName ?? skin.appName
}
