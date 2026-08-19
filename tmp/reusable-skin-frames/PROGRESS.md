# Reusable Skin Frames

状态：READY_FOR_ACCEPTANCE

## 当前基线

- Spec：`docs/specs/2026-08-17-reusable-skin-frames.md`（approved）
- Integration：`codex/reusable-skin-frames`
- 前置：Word package commit `1e0f84e`（对应 PR #7 的 `502ce20`）
- 禁止：READY 前不 push、不创建 PR、不合并 main、不部署；不把 reader/core/analytics/Monaco 内容模型或汤问业务带入 package。

## 执行顺序

1. 公共 package multi-entry、依赖隔离和 contract（foundation 已完成）
2. 四个 skin family lane 并行：chat、docs、communications、tools
3. 父代理按 checkpoint review-commit 后串行汇总
4. 外部 React host / 汤问聊天壳验证
5. Luna 用 Chrome 逐一打开 15 个 skin，检查 UI、交互、console、菜单挂载和响应式
6. 综合 build、lint、package check，rebase 到最新本地 main，READY_FOR_ACCEPTANCE

## 验证记录

- Foundation multi-entry 探针：Vite 8.1.3 使用对象 entry、`cssCodeSplit: true`、`entryFileNames: '[name].js'`、`assetFileNames: '[name][extname]'`，成功独立输出 `word.js/word.css` 与 `slack.js/slack.css`。
- 结论：可用 Node `readdirSync` 自动发现 `packages/react/src/<skin>.tsx`，配合 package exports wildcard；无需新增依赖，family lane 无需并发修改 manifest。
- 探针位于 `/tmp/sneakread-vite-entry-probe`，未修改生产 worktree。
- Package exports 探针：`./*` wildcard 可被 Node ESM 与 TypeScript bundler resolution 正确解析；CSS side-effect import 需要 types condition。
- 最小 CSS 类型合同：`./*/style.css` 的 `types` 统一指向一个空的 `dist/style.d.ts`，`default` 仍指向 `dist/*.css`。TypeScript 6 探针通过，无需为 15 个 CSS 生成声明文件。
- exports 探针位于 `/tmp/sneakread-exports-probe`，未修改生产 worktree。
- Foundation checkpoint commit：`00241ff feat(packages): build independent artifacts for React skin entries`；已串行汇总为 integration commit `2c4fab9 feat(packages): build independent artifacts for React skin entries`。
- Foundation review：Terra `PASS`、Sol critical `PASS`；复审闭合 ImportTypeNode、all `.d.ts`、bare dependency boundary、CSS namespace/nesting/at-rule、`data-appmenu`、React/Monaco external 与双参数 dynamic import。
- Foundation gates：`pnpm --filter @sneakread/react check`、`pnpm build`、`pnpm lint`（仅既有 warnings）、`pnpm --filter @sneakread/react exec npm pack --dry-run`、`git diff --check`、`node packages/react/contract.mjs --probe`、外部 TypeScript consumer 均通过。dist 具备独立 `index.js/index.d.ts`、`word.js/word.css/word.d.ts` 和共享 `style.d.ts`，无 stale artifact。
- Docs family checkpoint：lane commit `4000722 feat(packages): extract reusable document skin frames`；已串行汇总为 integration commit `1540aff feat(packages): extract reusable document skin frames`。WPS、Docs、Lark Docs、Notion 均提供独立 frame/CSS/types，四个官网 Surface 已改为薄适配器。
- Docs family review：首轮 Terra `BLOCK` 发现 Notion 未闭合 CSS 注释及 WPS sidetools/status controls 回归；Luna 最小修复后 Terra 复审 `PASS`。`pnpm --filter @sneakread/react check`、package/app `tsc --noEmit`、CSS scope、`data-appmenu`、依赖隔离及 `git diff --check` 通过；完整 `npm pack` 在 reviewer 只读环境受本机 root-owned npm cache 阻断，但 lane worker 与父代理 package contract 均已通过。
- Communications family checkpoint：lane commit `32373ca feat(packages): extract reusable communication skin frames`；已串行汇总为 integration commit `e54527f feat(packages): extract reusable communication skin frames`。Outlook、Gmail、Teams、WeCom 均提供独立 frame/CSS/types，四个官网 Surface 显式导入 package CSS 并消费对应 frame。
- Communications family review：Terra 连续发现并闭合 WeCom 中文 labels、Teams 重复 `data-appmenu`、Outlook/Teams/WeCom stage-fill 与四个 adapter CSS side-effect wiring；最终 Terra `PASS`。父代理 `pnpm --filter @sneakread/react check` 通过，dist 具备四套独立 JS/CSS/types，package/app `tsc --noEmit`、CSS scope、依赖隔离和 `git diff --check` 通过。
- Chat family checkpoint：lane commit `25e33e2 feat(packages): extract reusable chat skin frames`；已串行汇总为 integration commit `e113f0d feat(packages): extract reusable chat skin frames`。Slack、Lark、DingTalk 均提供独立 frame/CSS/types，三个官网 Surface 显式导入 package CSS 并消费对应 frame。
- Chat family review：Terra 连续闭合专用 `data-appmenu` trigger、alias/avatar、Lark/DingTalk typed chat-row metadata、原始 Logo、More/Panel 顺序及 DingTalk account alias；最终 Terra `PASS`。父代理 `pnpm --filter @sneakread/react check` 通过，package/app `tsc --noEmit`、CSS scope、依赖隔离、唯一菜单挂载和 `git diff --check` 通过。
- Tools family checkpoint：lane commit `60fba6e feat(packages): extract reusable tool skin frames`；已串行汇总为 integration commit `1cba716 feat(packages): extract reusable tool skin frames`。VS Code、Claude Code、Excel 均提供独立 frame/CSS/types，三个官网 Surface 显式导入 package CSS 并消费对应 frame。
- Tools family review：Terra 连续闭合 Excel Save/Undo/Redo、Claude `beforeContent` 与唯一菜单挂载、VS Code 真实 Codicon inline SVG 及 app CSS wiring；最终 Terra `PASS`。`packages/react/dist/vscode` 仅依赖 React runtime，未包含 Monaco/Codicon font/CSS；Monaco 与 app 内容模型按 Spec 保留在 Surface。父代理 package contract、package/app `tsc --noEmit`、CSS scope、依赖隔离和 `git diff --check` 通过。
- Cleanup checkpoint：lane commit `ff19a8f refactor(skins): remove duplicate chrome owners`；历史收敛后的 integration commit 为 `aa311be refactor(skins): remove duplicate chrome owners`。`App.css`、旧 DingTalk/WPS CSS 与无 caller 的 shared Microsoft chrome 共删除 5,812 行，package 成为唯一 frame chrome owner；README 同步全部 15 个独立 subpath。
- Cleanup review：首轮 Terra/Sol `BLOCK` 发现 WPS caption 依赖全局规则、VS Code Monaco 双层 scroll、`VscodeWelcome` 重复 chrome 与 Lark Docs watermark 双 owner；Luna 修复后 Terra 与 Sol 均 `PASS`。父代理 `npm_config_cache=/tmp/sneakread-npm-cache pnpm --filter @sneakread/react check`、`pnpm build`、`pnpm lint`（仅既有 warnings）、temp-cache `npm pack --dry-run`、`git diff --check` 全部通过；15 个 subpath 均有独立 JS/CSS/types，VS Code package artifact 无 Monaco。

## 当前 lane

- T0 foundation：已完成并汇总；package multi-entry、exports/build wiring、package contract 已闭合。
- T1 chat：已完成并汇总；Slack、Lark、DingTalk frame 与官网 adapters 已闭合。
- T2 docs：已完成并汇总；WPS、Docs、Lark Docs、Notion frame 与官网 adapters 已闭合。
- T3 communications：已完成并汇总；Outlook、Gmail、Teams、WeCom frame 与官网 adapters 已闭合。
- T4 tools：已完成并汇总；VS Code、Claude Code、Excel frame 与官网 adapters 已闭合。
- T5 cleanup：已完成并汇总；旧 chrome owner 已清理，package 成为唯一 frame chrome owner。
- T6 external host：已完成；React 19/Next 15 host 的 Slack、Lark、DingTalk evidence PASS。
- T7 visual E2E：已完成；history rewrite 前的 after-fix candidate `4e0fdcb` 最终 tree 已在历史收敛时原样保留，15 skin desktop、适用 mobile、compare 与 external evidence PASS。
- 当前 checkpoint：T0-T7、evidence review-commit、最新本地 `main` rebase 与 rebase 后综合验证全部完成；无 pending implementation 或 unresolved blocker。

## Task DAG 与 ownership

- T0 foundation（已完成）：`packages/react/**`、package build/exports/contract。已提供自动发现的 per-subpath entry 约定，family lane 无需并发修改 manifest。
- T1 chat（已完成并汇总）：`packages/react/src/{slack,lark,dingtalk}*`、`src/skins/{slack,lark,dingtalk}/**`。Slack/Lark 从 `src/App.css` 只读提取，DingTalk 复用目录 CSS；未修改 `App.css`。
- T2 docs（已完成并汇总）：`packages/react/src/{wps,docs,lark-docs,notion}*`、`src/skins/{wps,docs,lark-docs,notion}/**`。WPS 复用目录 CSS，其余从 `App.css` 只读提取；未修改 `App.css`。
- T3 communications（已完成并汇总）：`packages/react/src/{outlook,gmail,teams,wecom}*`、`src/skins/{outlook,gmail,teams,wecom}/**`。Outlook 从 `App.css` 只读提取，其余迁移目录 CSS；未修改 `App.css`。
- T4 tools（已完成并汇总）：`packages/react/src/{vscode,claude-code,excel}*`、`src/skins/{vscode,claude-code,excel}/**`。VS Code/Excel 从 `App.css` 只读提取，Claude Code 迁移目录 CSS；公共 frame 不导出 Monaco 内容模型。
- T5 cleanup（已完成并汇总）：删除已迁移 chrome 的旧 owner，保留 AppHome、reader、Markdown、menu、coach、Excel 内容及 Monaco app-only 样式；Terra/Sol 双 PASS。
- T6 external host（依赖 T1 汇总）：用 package artifact 在外部 React 19/Next 15 host 注入 Slack/Lark/DingTalk 消息、composer、menu；汤问只做本地 artifact 验证，不写入未 push SHA。
- T7 visual E2E（依赖 T5）：Luna 在 Chrome 逐一打开 15 个 skin，桌面全测、适用移动端复测，记录截图、`data-appmenu`、console、溢出；动态时间不做像素哈希，以迁移前后结构和人工视觉为准。

每个 T0-T5 checkpoint：Luna 实现并验证 → Terra reviewer；T0/T5 另加 Sol critical reviewer 审 public package contract。父代理只串行汇总已 PASS 的 commit。

## 阻塞

- blocker `agent-runtime-1`：已于 2026-08-17 通过 Codex CLI 解阻；历史恢复证据保留在 `BLOCKED.md`，当前无 active blocker。

## 下一步

- 等待用户验收；停止在 feature worktree，不 push、不合并 `main`、不部署。

## T6/T7 fresh Chrome evidence (2026-08-18)

- Chrome session `🧪 SneakRead skin E2E`，browser id `-02a9-4200-9b07-692a184f7af0`；candidate tab `54531982` (`4312`)，baseline tab `54532070` (`4311`)，external tab `54532071` (`3415`)。
- T6 external host：Slack、Lark、DingTalk 三页真实 package frame 与宿主消息列表、AI waiting、composer/input、File slot 同时存在；每页唯一 `data-appmenu="file"`、body/document overflow `0/0`、page-origin console `0`。Send 在输入后启用，点击后 input 清空。T6 contract PASS。
- T7 candidate desktop：按 Word、VS Code、Claude Code、Google Docs、Notion、Lark Docs、Slack、Lark、DingTalk、WeCom、WPS、Excel、Outlook、Teams、Gmail 顺序逐一真实打开；15 项 frame、唯一菜单、链接、console、overflow 和桌面菜单开关均采样，skin switch 全部 changed/restored。发现 desktop frame sizing 回归：Slack `.sr-slack` 1329/1440、Docs `.sr-docs` 1245.8125/1440、Lark Docs `.sr-lark-docs` 1147/1440、DingTalk `.sr-dingtalk` 1428.65625/1440；baseline Slack/DingTalk 为 flex `1 1 0%` 且 1440 宽。T7 verdict BLOCK，未修改生产代码。
- T7 mobile：按 CSS media query 测试 Word、Claude Code、Google Docs、Notion、Lark Docs（探索）、Slack、Lark、DingTalk、WeCom、WPS、Outlook、Gmail，viewport `390x844`；所有测试项唯一菜单节点、body/document overflow `0/0`、page-origin console `0`。Lark Docs 因宽侧栏导致内容视觉裁切，不计为适配 mobile skin；VS Code/Excel 未强行计入。
- 完整报告：`/tmp/sneakread-chrome-e2e-report.md`。
- Screenshot directory：`/Users/admin/code/opensource/sneakread/.worktrees/reusable-skin-frames/tmp/reusable-skin-frames/screenshots/`
- Desktop screenshots：`candidate-desktop-{word,vscode,claude-code,docs,notion,lark-docs,slack,lark,dingtalk,wecom,wps,excel,outlook,teams,gmail}.png`
- Mobile screenshots：`candidate-mobile-{word,claude-code,docs,notion,lark-docs,slack,lark,dingtalk,wecom,wps,outlook,gmail}.png`
- Baseline/candidate compare screenshots：`baseline-compare-{slack,lark,dingtalk}.png`、`candidate-compare-{slack,lark,dingtalk}.png`
- External screenshots：`external-{slack,lark,dingtalk}.png`

## T7 after-fix Chrome evidence (2026-08-18)

- Immutable candidate `4e0fdcb` 在用户 Chrome session `🧪 SneakRead skin E2E` 复测；新 report：`/tmp/sneakread-chrome-e2e-after-fix-report.md`。
- T7 desktop：Word、VS Code、Claude Code、Docs、Notion、Lark Docs、Slack、Lark、DingTalk、WeCom、WPS、Excel、Outlook、Teams、Gmail 全部真实打开；每项 root/stage 均 `1440/1440`（误差 0），`flex` 为 `1 1 0%`（Word 为 `1 1 auto`），唯一 `data-appmenu="file"`，File 开关、link、skin changed/restored、document/body overflow `0/0`、page-origin console `0` 全部通过。
- T7 baseline/candidate compare：Slack、Lark、DingTalk 均在 `1440x1000` 重拍；root/stage 均 `1440/1440`，flex 均 `1 1 0%`，唯一菜单和 File 开关、overflow `0/0` 通过。Slack head class 与 DingTalk SVG 计数有迁移实现差异，但 Logo/装饰、rail/list/header/composer、颜色和布局无明显视觉回归。
- T7 mobile：Docs、Notion、Lark Docs（仅探索）、Slack、Lark、DingTalk 在 `390x844` 真实渲染；root/stage 均 `390/390`，唯一菜单、overflow `0/0`、console `0`。Lark Docs 因宽侧栏内容裁切，明确不宣称 mobile 适配。
- T6 external host：Slack、Lark、DingTalk 在 Next 15.5.7 + React 19.1.0、`1440x1000` 下 host/frame 均 `1404x886`，`flex: 1 1 0%`；两条宿主消息、AI waiting、composer/input、File slot 同时存在；Send disabled -> enabled -> input cleared；唯一菜单、overflow `0/0`、console `0`。
- Screenshots：新增/覆盖 `after-fix-desktop-*` 15 张、`after-fix-baseline-compare-*` 3 张、`after-fix-candidate-compare-*` 3 张、`after-fix-mobile-*` 6 张、`after-fix-external-*` 3 张，均写入指定 screenshots 目录。
- **T7 verdict：PASS**，从上一轮 `BLOCK`（Slack/Docs/Lark Docs/DingTalk desktop root 未填满 stage）变为 `PASS`；本轮未修改生产代码。独立 theme toggle 不存在，主题恢复按实际 skin switch/restore 路径验证。

## Final integration verification (2026-08-18)

- 历史整理：将 flex-host sizing 修复收敛进 cleanup commit `aa311be`，并 rebase 到最新本地 `main` `4223b14`；rewrite 前后 `git diff --exit-code` 证明最终 tree 不变。
- Rebase 后 fresh gates：`pnpm --filter @sneakread/react check`、`pnpm build`、`pnpm lint`（仅既有 warnings）、temp-cache `npm pack --dry-run`、`git diff --check main...HEAD` 全部通过。
- Artifact audit：15 个 subpath 各有独立 JS/CSS/types；entry 仅保留 external React runtime 与实际 Fluent icon import；无 `src/`、reader、core、analytics、storage、`react-dom`、无关 skin 或第二份 React；VS Code package artifact 不含 Monaco 内容模型。
- External host 与 Chrome evidence 在 history rewrite 前后的 identical tree 上有效；66 张截图均可读，其中 after-fix 30 张。当前无 active blocker，feature worktree clean。

## Slack 用户验收修正（2026-08-18）

- 用户反馈：将 Slack 办公工具放到 channel header 右上角三点位置，移除汤问宿主不需要的左下 rail footer，并让左上 Home 返回汤问首页且延续首页 office preference。
- Package lane commit：`2eb04a0 feat(packages): expose Slack frame navigation and menu slots`；串行汇总为 integration commit `614e9ef feat(packages): expose Slack frame navigation and menu slots`。`SlackFrame` 新增 typed `fileMenuPlacement`、`onHome`、`railFooter` slots；默认 sidebar/default footer 行为保持兼容，channel 模式仍只有一个 `data-appmenu="file"` owner。
- 汤问 lane commit：`31f57ebeb fix(office): 将 Slack 办公工具移至右上并让 Home 返回首页`；串行汇总为汤问 integration commit `0c472b6e8 fix(office): 将 Slack 办公工具移至右上并让 Home 返回首页`。Slack 使用 channel file-menu slot、隐藏默认 footer、Home 走 locale router 与 `getNavigationHref('/')`；飞书和钉钉保持各自 native header slot。
- Review：第一轮 Terra `PASS`；Sol `BLOCK` 仅指出 declaration/runtime contract 与 Home test 断言不够精确。修复后最终 Terra `PASS`、Sol critical `PASS`，无 findings。
- 自动验证：`pnpm --filter @sneakread/react check` PASS；package build/contract 覆盖精确 declarations、sidebar/channel、`railFooter` undefined/null、Home callback 与唯一菜单 owner。汤问 focused Vitest `28/28` PASS、Biome PASS、`git diff --check` PASS；本地 artifact 仅用于验证，未写入 package manifest 或 lockfile。
- Chrome 首轮复测进一步定位左下白圆：不是 Slack rail footer，而是汤问非 production `TailwindIndicator` breakpoint 调试标记；办公模式样式覆盖其文字后表现为空白圆。汤问 lane commit `ba79fe679 fix(office): 隐藏办公模式的断点调试圆点` 经 Terra `PASS` 后，串行汇总为 integration commit `42eb5c09b fix(office): 隐藏办公模式的断点调试圆点`。非办公开发页面仍保留该指示器，所有 `data-office-skin` 页面隐藏。
- Fresh Chrome candidate：`http://localhost:3000/zh/puzzle/ritual?office=slack`。真实渲染 PASS；唯一 `data-appmenu="file"` 位于 `.sl-chan-actions`，不在 `.sl-side-head`；`.sl-rail-foot/.sl-rail-new/.sl-rail-me` 数量均为 0；breakpoint indicator `display:none`；document 横向溢出 0；console error 0。右上办公工具菜单可打开并包含返回、首页、谜题切换、皮肤切换、退出办公模式和全屏动作。
- Home 真实鼠标验收：从 Slack 左上 Home 导航到 `http://localhost:3000/zh?office=vscode`，随后返回 Slack 候选页。最终截图：`tmp/reusable-skin-frames/screenshots/slack-acceptance-right-menu-home.png`。
- 状态：本轮 Slack 验收修正达到 `READY_FOR_ACCEPTANCE`；候选服务保留在 `3000`，仍不 push、不合并 `main`、不部署。

## 办公引导箭头验收修正（2026-08-19）

- 用户反馈：不同办公模式的引导 callout 箭头没有指向实际菜单，Slack 菜单迁到右上后最明显。根因是 callout 会被视口边缘夹住，但 `.office-coach-arrow` 始终固定在 callout 左侧 `18px`；移动端还用 `!important` 覆盖动态 callout 坐标。
- 汤问 lane commit：`86bf1a1a3 fix(office): 让办公引导箭头对准实际菜单`；Terra 首轮指出移动端固定坐标覆盖、第二轮指出右边缘仍有 2.5px 近似偏差，逐项修复后最终 `PASS`。串行汇总为 integration commit `77cbe29ec fix(office): 让办公引导箭头对准实际菜单`。
- 实现：callout 继续在 12px 视口边距内定位；箭头中心直接使用 `target center - callout left` 计算，不再做产生近似误差的二次 clamp；删除移动端覆盖动态 `left/top` 的规则。右边缘几何回归测试验证全局 arrow center 精确等于 target center。
- 自动验证：focused Vitest `3/3` PASS、Biome PASS、`git diff --check` PASS。Terra 只读沙箱因临时目录权限不能复跑 Vitest，但静态复核与 Biome/diff-check 均通过并给出最终 `PASS`；父进程测试证据有效。
- Chrome desktop：Word、WPS、VS Code、Excel、飞书、钉钉、Slack 七个实际皮肤逐一触发 per-skin coach；每项 `arrowCenter - targetCenter = 0`、横向溢出 0。Slack 右上 target center/arrow center 均为 `1892px`；Word 左上均为 `30px`；console error 0。
- Chrome mobile：Slack 在 `390x844` 下 target center/arrow center 均为 `362px`，delta 0、横向溢出 0；临时 viewport 已恢复。
- 截图：`tmp/reusable-skin-frames/screenshots/office-coach-slack-right-desktop.png`、`office-coach-slack-right-mobile.png`、`office-coach-word-left-desktop.png`。保留验收页：`http://coach.localhost:3000/zh/puzzle/ritual?office=slack`。
- 状态：达到 `READY_FOR_ACCEPTANCE`；候选服务仅保留 `3000`，不 push、不合并 `main`、不部署。

## 飞书引导真实按钮锚点修正（2026-08-19）

- 用户截图反馈：飞书右上引导仍像指向办公工具右侧空框。浏览器测量确认 `data-appmenu="file"` 是 package 提供的 `34x34` 外层 slot，真实 `OfficeChatTools` button/svg 为 `24x24`；旧 ring 在外层 slot 上再扩 5px，形成 `44x42` 大框，造成视觉错位。
- 汤问 lane commit：`809aa77da fix(office): 让飞书引导高亮真实办公按钮`；Terra `PASS`。串行汇总为 integration commit `51dd8225d fix(office): 让飞书引导高亮真实办公按钮`。
- 实现：coach 找到 `data-office-skin-selector` / `data-appmenu="file"` owner 后，优先锚定 owner 自身或后代的真实 `button/[role="button"]`；只有没有交互节点时才回退 owner。文档皮肤直接按钮路径保持不变，飞书/钉钉/Slack 的 slot wrapper 路径改为真实 trigger。
- 自动验证：focused Vitest `3/3` PASS、Biome PASS、`git diff --check` PASS；测试显式构造 `34px wrapper -> 24px button` 并验证箭头中心按 button 定位。Terra 只读沙箱无法创建 Vitest 临时目录，但静态复核、Biome 和 diff-check 通过并最终 `PASS`；父进程测试证据有效。
- Chrome `350px` 复测飞书：owner `34x34`、button `24x24`；fresh reload 后 ring 从旧 `44x42` 收紧为 `34x32`，ring/button/arrow center 均为 `317px`，delta 0、横向溢出 0。截图：`tmp/reusable-skin-frames/screenshots/office-coach-feishu-real-trigger-mobile.png`。
- 状态：达到 `READY_FOR_ACCEPTANCE`；候选服务仅保留 `3000`，不 push、不合并 `main`、不部署。

## 聊天办公工具合并为公文包入口（2026-08-19）

- 用户反馈：Slack、飞书、钉钉不再保留独立三点办公菜单；三个皮肤统一使用右上公文包，点击后直接打开完整调查工具面板。
- 汤问 lane commit：`89facde7b fix(office): 将聊天办公工具合并为右上公文包入口`；串行汇总为汤问 integration commit `b0b562cbb fix(office): 将聊天办公工具合并为右上公文包入口`。
- 实现：删除重复 `OfficeChatTools` 与 `chat.tools.label`/三点 trigger；Slack、飞书、钉钉的唯一 `fileMenu` slot 均消费既有 `InvestigationTools`，图标统一为 `BriefcaseBusiness`。Slack 继续使用 channel header，飞书/钉钉继续使用各自 native header。
- 面板保留登录（非正式用户）、返回、首页、线索、答案、设置、返回列表、跳过、下一题、换肤、退出办公模式和全屏；所有 command 在执行前关闭受控 Popover，保持原 `DropdownMenuItem` 的关闭语义。
- Review：Terra 首轮 `BLOCK` 指出完整动作测试不足；第二轮 `BLOCK` 定位 Popover command 未关闭；最终 closure review `PASS`，无 findings。
- 自动验证：focused Vitest `29/29` PASS、两文件 Biome PASS、`git diff --check` PASS。本地 `@sneakread/react` artifact 仅用于验证，package manifest 与 lockfile未改动。
- Chrome desktop `1440x1000`：Slack、飞书、钉钉均为唯一 `data-appmenu="file"`、唯一公文包 trigger、frame `1440/1440`、document overflow `0`。Slack trigger 位于 `.sl-chan-actions`，飞书位于 `.lk-convo-actions`，钉钉位于 `.dt-head-actions`；三者完整面板真实可见。Slack 设置 command 实际验证执行后面板关闭并打开设置 dialog。
- Chrome mobile `390x844`：三者 frame 均为 `390/390`、唯一菜单与公文包、document overflow `0`；面板宽 `280px` 且四边均在 viewport 内。页面 console error `0`。
- 截图：`office-tools-merged-{slack,feishu,dingtalk}-{desktop,mobile}.jpg`，均位于 `tmp/reusable-skin-frames/screenshots/`。
- 用户验收入口：`http://localhost:3000/zh/puzzle/ritual?office=slack`；Chrome 已保留该页并打开调查工具面板。
- 状态：达到 `READY_FOR_ACCEPTANCE`；候选服务仅保留 `3000`，不 push、不合并 `main`、不部署。

## 聊天公文包 rebase 后闭合（2026-08-19）

- 汤问 integration 已 rebase 到最新本地 `main` `1b954acad8e58665bd7a8fb28dba8828de956ec9`；当前 tip 为 `47da4e24c fix(office): 让 Excel 筛选复用主线评分可用性`。聊天公文包实现对应 `476c54605 fix(office): 将聊天办公工具合并为右上公文包入口`，rebase 兼容测试为 `8065b5994 test(office): 让办公验收覆盖反馈入口和六人房容量`。
- rebase 冲突保留主线真实行为：marketing layout 同时保留 `OfficeRouteShell` 与 `FeedbackFloatingButton`，mobile navbar 同时保留 `Badge` 与 office selector；主线 `ca6b1e659 perf(stats): 将谜题统计改为单题缓存读取` 已 supersede 旧 stats retry patch。Excel 主线评分可用性冲突由 `47da4e24c` 闭合。
- Rebase 后自动验证：`pnpm exec vitest run src/components/puzzle/office-chat/__tests__/office-chat.test.tsx src/components/office/root/office-route-shell.test.tsx src/components/layout/navbar-mobile.test.tsx src/hooks/__tests__/usePuzzleStats.test.ts src/components/puzzle/__tests__/puzzle-grid.test.tsx src/components/puzzle/puzzle-grid/PuzzleCard.test.tsx src/components/puzzle/puzzle-grid/office-excel/OfficeExcelBackgroundGuard.test.tsx src/components/puzzle/puzzle-grid/office-excel/OfficeExcelGrid.test.tsx` 输出 `8 passed`、`94 passed`；`pnpm exec biome check .` 检查 `1049` 个文件且无修改；`pnpm build` PASS（含 typecheck 与 `3962` 个静态页面）；`git diff --check main...HEAD` PASS。
- Rebase 后 fresh Chrome 排除旧 chunk/cache：全新 tab 正常加载 `http://localhost:3000/zh/puzzle/ritual?office=slack`，未复现 `Something went wrong`、`SyntaxError` 或 `ChunkLoadError`；Next dev 服务端正常编译 puzzle route，页面 console error `0`。
- Chrome desktop `1440x1000`：Slack、飞书、钉钉分别只有一个 `data-appmenu="file"` 与一个 `BriefcaseBusiness`；入口分别位于 `.sl-chan-actions`、`.lk-convo-actions`、`.dt-head-actions`。三者 frame/stage 均 `1440/1440`、横向溢出 `0`，完整调查工具面板真实可见；Slack “设置”命令执行前关闭 Popover，再打开设置 dialog。
- Chrome mobile `390x844`：三者均只有一个公文包入口、横向溢出 `0`；面板为 `280px` 宽且完整落在 viewport 内。临时 viewport override 已恢复。
- 六张截图已覆盖为真实 JPEG：`office-tools-merged-{slack,feishu,dingtalk}-{desktop,mobile}.jpg`，分辨率分别为 `1440x1000` 与 `390x844`。Chrome 只保留唯一 Slack 验收页并打开公文包面板；本机仅监听候选服务 `3000`，`4311/4312/3415` 均未运行。
- 状态：重新达到 `READY_FOR_ACCEPTANCE`；不 push、不合并 `main`、不部署。
