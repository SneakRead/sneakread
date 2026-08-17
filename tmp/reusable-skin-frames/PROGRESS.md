# Reusable Skin Frames

状态：执行中

## 当前基线

- Spec：`docs/specs/2026-08-17-reusable-skin-frames.md`（approved）
- Integration：`codex/reusable-skin-frames`
- 前置：Word package commit `1e0f84e`（对应 PR #7 的 `502ce20`）
- 禁止：READY 前不 push、不创建 PR、不合并 main、不部署；不把 reader/core/analytics/Monaco 内容模型或汤问业务带入 package。

## 执行顺序

1. 公共 package multi-entry、依赖隔离和 contract（串行基础）
2. 四个 skin family lane 并行：chat、docs、communications、tools
3. 父代理按 checkpoint review-commit 后串行汇总
4. 外部 React host / 汤问聊天壳验证
5. Luna 用 Chrome 逐一打开 15 个 skin，检查 UI、交互、console、菜单挂载和响应式
6. 综合 build、lint、package check，rebase 到最新本地 main，READY_FOR_ACCEPTANCE

## 验证记录

- 尚未开始 foundation。
