---
summary: 将 SneakRead 的全部办公皮肤抽成可被外部 React 应用独立导入的宿主外壳
doc_kind: spec
status: active
review_status: approved
read_when:
  - 修改 @sneakread/react 导出或将内置 skin 接入外部 SaaS 时
---

# 每个 SneakRead 皮肤都能被外部 React 应用直接使用

## 这活为什么干

汤问已经证明复制皮肤源码会持续产生视觉差异和重复修复；上游应像 `WordFrame` 一样成为所有办公外壳的唯一 owner，让外部 SaaS 只注入自己的正文、消息、输入区和业务控件。发生冲突时，以“不泄漏 SneakRead 阅读器状态、现有官网视觉与交互不回归”为最高优先级。

## 领导已经拍板

- 参考现有 `WordFrame`，让上游每个 skin 都能作为模块导入使用。
- 对应向 SneakRead 上游创建 issue 和按功能粒度拆分的 PR，方便维护者审核。
- 汤问需要复用 Slack、飞书、钉钉等聊天外壳，同时保留自己的 AI 对话、积分、线索、答案和路由逻辑。
- 上游负责真实软件的 Logo、装饰、布局、响应式和 chrome；宿主负责业务数据与行为。
- 采用 1 个 umbrella issue 和 4 个按皮肤族拆分的 PR；现有 Word PR `#7` 保持独立。
- 先支持精确 Git commit 安装，不要求维护者立即发布 npm。
- 每个皮肤提供独立 `*Frame` 和必要 slots，不新增抹平各软件差异的通用 `SkinFrame`。
- 下游应尽量直接使用上游组件，只保留业务状态、路由和少量必要样式适配。
- 每个皮肤都必须由 Luna 在真实浏览器中打开检查，确认 UI、交互、console 和响应式没有明显问题。

## 我替领导拍的板（待确认）

无。

## 现状与假设

- `@sneakread/react` 当前只导出 `WordFrame`，并用 scoped CSS、React peer dependency 和 artifact contract 阻止打包 app/core；证据：`packages/react/src/word.tsx`、`packages/react/contract.mjs`。
- 其余 14 个 skin 仍接收 `DocumentRecord`，并直接依赖 `articleBody`、`MarkdownContent`、`SkinSwitcher`、全局 `lang` 或 alias；证据：`src/skins/*/index.tsx`。
- 上游已有 issue `#6` 与 PR `#7` 处理 Word，不重复创建。
- 未验证假设：上游维护者接受逐族迁移；若第一个聊天 PR 对公共 API 有异议，后续 PR 必须暂停并按 review 调整，不并行堆叠错误合同。

## 界限

- 范围：公共 React frame、每皮肤独立 subpath/CSS、现有内置 Surface 改为消费同一 frame、package contract、README 示例、真实外部宿主验证。
- 非目标：不导出 URL 抓取、Markdown renderer、analytics、storage、skin registry、boss key、应用菜单、Monaco 内容模型，也不把汤问积分/AI/谜题状态加入上游。
- 不要求一次发布 npm，不改品牌文案，不重画已存在的皮肤。

## 要交付的结果

- 外部 React 应用可按 `@sneakread/react/<skin>` 独立导入任一皮肤 frame 与对应样式，不会把其它 skin、SneakRead app/core 或第二份 React 一起打包。
- 每个 frame 保留上游皮肤的 Logo、装饰、布局、移动端行为和菜单挂载点；宿主能注入其业务内容与必要控件。
- SneakRead 自己的 15 个 Surface 全部消费公共 frame，避免包内和官网各维护一份 UI。
- 先提交 umbrella issue；每个 PR 只迁移一个明确皮肤族，说明依赖、截图、外部宿主证据，并关联总 issue。
- 任一 frame 无法在不泄漏 reader/core 的前提下抽出时，该 PR 停在该 skin，不以复制内部类型或放宽 contract 绕过。

## 规矩

- 不许公共 package import `src/App`、`src/core`、`src/skins`、reader、analytics、storage 或 `react-dom`。
- 不许所有 subpath 汇成一个会加载 Monaco、Material、Fluent、Lucide 全家桶的单 bundle；依赖必须随实际 subpath 按需进入。
- 不许为了统一 API 抹平各软件独有结构；共享类型只提取真实重复的 host slot 合同。
- 现有 SneakRead 官网的 File 菜单挂载、链接连续阅读、首次引导、Esc 老板键和 10 语言展示不得回归。
- “package build 通过”不是充分证据；至少要让真实外部 React 19/Next 15 宿主消费该 PR 新增的 frame。

## 完成条件

- `@sneakread/react` 的公开 exports 覆盖 Word 和其余 14 个 skin，每个导出有类型、scoped CSS、README 用法与 artifact contract。
- SneakRead production build、lint、package contract 通过，官网各迁移皮肤与迁移前截图无明显结构差异，桌面与移动端无横向溢出。
- 汤问或等价外部宿主至少真实接入 Slack、飞书、钉钉，AI 消息、输入框和宿主菜单能工作且没有 SneakRead reader/core 依赖。
- Luna 逐一打开 15 个 skin，记录桌面与适用的移动端截图、菜单挂载和 console 结果；不能只用单元测试或静态截图代替真实渲染。
- 对 Slack、飞书、钉钉做迁移前后 DOM/截图对比，下游不复制其完整 chrome，仅通过上游 frame slots 注入业务内容。
- GitHub 上有 1 个总 issue；Word 沿用 PR `#7`，其余按 4 个独立 PR 逐批提交。首个聊天 PR 未获维护者确认或 contract review 阻塞时，停止创建后续 PR，并保留可复现证据。
