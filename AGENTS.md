# 《“网”恋》制作约定

阅读 docs/STORY.md、docs/CHARACTERS.md、docs/ARCHITECTURE.md、docs/production/SHARED-VN.md 和 docs/STATUS.md 后继续。

- 2020 年架空城市梧城，疫情时期的日常、匿名相识和线下关系。保留人物独立动机，具体行动推进冲突。
- 剧情唯一来源 src/story/story.json，场景和台词 ID 稳定；改结构需要存档迁移。独立 netlove-v1 与 netlove:v1，不接收其他项目存档。
- 复用 Project1 的 React/Electron 双端基础。PWA 优先横屏，全窗口背景与立绘，底部一体半透明阅读层；隐藏界面暂停且恢复不推进。
- 美术是内置图像生成工具制作的原创二维资源。原图、最终提示词、授权说明与 SHA-256 留档。编码转换保留 alpha，禁止滤镜冒充表情。
- docs/production/SHARED-VN.md 与 scripts/vn-contract.mjs 是三项目共用契约，更新时记录版本与哈希。引擎与人物素材不跨项目强行统一。
- 使用 Node.js 24 和 `npm ci` 安装锁定依赖。开发与浏览器测试步骤见 `README.md`，完整双端验证见 `.github/workflows/build.yml`。
- 遍历全部路线并验证重放、非法存档、离线重开、横竖屏旋转。Windows 源码与实际包分别验收；未执行不记成功。
- 只维护 main，保留远端改动，不 force push。先验证再提交。保留真实断点和可复用经验。

剧情、美术精修另读 [协作方法](docs/production/CREATIVE-PLAYBOOK.md)。保留原段落、路线与录音句，检查点与实际平台证据分别留档。

项目类型和完成标准另读 [本作验收](docs/production/PROJECT-ACCEPTANCE.md)，以用户 2026-10-25 四作要求为准。按各作实际玩法验收，不强制统一 Galgame 模板；资源必须实际触发并验证效果，才能标记完成。

跨仓制作工作流另读 [VN 工作流 R1](docs/production/VN-WORKFLOW-R1.md) 与 `.vn/workflow.json`。复用方法按本作语义适配；清单检查 PASS 不授予运行、内容或发布 PASS。
