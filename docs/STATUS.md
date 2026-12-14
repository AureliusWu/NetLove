## 2026-12-13 · 阅读帮助的键盘焦点

在阅读中打开帮助，焦点先落在可滚动的正文。空格用于翻阅帮助，右方向键不会把底层对话提前显示完整。Tab 可以切换到关闭按钮，Esc 退出后焦点回到帮助入口。标题页仍默认聚焦关闭按钮。

PWA 构建和 Chromium 桌面、手机共 10 项帮助与快捷键回归通过，覆盖打字进度、存档内容、自动阅读暂停和焦点归还。

## 2026-12-12 · 阅读快捷键

工具栏按钮获得焦点后，L、S、A 和右方向键可继续操作阅读界面。Enter 和空格仍由当前按钮处理，长按 A 不会反复切换自动阅读。出现选择或结束时不再启动自动阅读。输入、组字与弹窗操作不触发阅读快捷键。

PWA 构建及 Chromium 桌面、手机两项快捷键回归通过。单测首轮 72/73，补齐稀疏检出遗漏的原画后，受影响文件 4 项通过。另有 3 项后台阅读检查通过，未完成整套浏览器和 Windows 验收。保留现有剧情、存档身份与发行版本。

## 2026-10-30 · VN 共用工作流 R1

接入 `.vn/workflow.json`、AGENTS 制作入口与[本作 R1 约定](production/VN-WORKFLOW-R1.md)。六仓只读清单、三仓15项共用文件哈希及命令入口核对通过；工作流 PASS 不授予运行、内容或发布 PASS。本轮未改玩家程序与素材，未重跑原生/浏览器发布验收，当前玩家版本与历史证据各自保留。中央工具回归、范围及证据见 [R1 报告](https://github.com/AureliusWu/VN-Engine-v2/blob/main/docs/portfolio/R1-REUSE.md)。

# 2026-10-25 · 本轮修复与正式构建核验

现有内容的工程发行 v1.1.1 已通过对应运行提交的 Web / Windows 与公开下载回读。新增手机震动、通话结束和车铃的 4 处事件绑定。人物语音播放时 BGM 按用户音乐设置降至 32%，暂停恢复，语音音量独立。修正开场周一问句和结尾计划关灯的两段旁白，并将 17 处时间标签与正文多日推进对齐。跨窗口备份测试补前台切换。

类型、十项状态、剩余缺口见 [实际验收](production/ACCEPTANCE-20261025.md)；精确提交与机器证据见 `production/VERIFIED-DELIVERY-20261025.json`。完整作品最终验收仍未通过，不能将工程发行等同创作定案。

---

# 2026-10-25 · 按实际类型验收

本轮标准与当前状态见 `production/PROJECT-ACCEPTANCE.md`、`production/ACCEPTANCE-20261025.md`。保留 v1.1.0 音乐暂停修复；补人声播放压低音乐并在暂停后恢复，音效不随开关面板重复。v1.1.1 平台 / 发布门槛待本提交 CI。

---

# v1.1.0 · 原创纯音乐候选

接入《屏幕那端的灯》《离线以后还在》两个本地循环文件，复用音频总线、暂停、音量与离线缓存。专属事件配乐保留。曲目来源、原始脚本、MIDI、音符JSON、SHA-256与乐器库许可已归档。

本地候选，Windows实际安装/启动、公开PWA和附件回读待完成。旧版验证不替代本版；真人试听待审。详细验证见 ../production/MUSIC-INTEGRATION-20261024.md。

---

# 2026-10-23 · 已发布版本的素材质量检查与审阅工具

发布后素材质检：220 条对白、16 张美术全部完成摘要 / 解码与信号测量，客观错误为 0；15 项保留为人工优先审阅线索。逐句试听、画面查看、独立备注及版本绑定的 JSON 导入 / 导出已通过桌面、手机视口与本地文件检查。 运行与素材固定于 v1.0.0 的 `6e53a29d653b`。详见[本轮结果](production/quality-20261023/README.md)。本轮交付为作者工具与检查凭据，真人结论仍待统一回报。

---

# 2026-10-23 · v1.0.0 已正式发布并完成本轮验收

标题与阅读中的玩家帮助、完整发行验证已交付；本轮实际 Windows、公开 PWA、全部公开附件回读及四作共同断网复验通过。运行 / tag 为 `6e53a29d653b7b0a1095c999ab03415655fb7f80`。各平台、失败重试与未完成人工事项分别记录在 [发布凭据](production/PUBLISHED-v1.0.0.json) 和 [四作闭环](production/FOUR-GAMES-CLOSURE-20261023.md)。真人试听、阅读计时、普通电脑 / DPI、实体设备和最终创作审阅仍集中待验。下方较早候选与旧版状态保留为历史记录。

---

# v1.0.0 五章完整正式版候选 · 2026-10-23

标题页 / 阅读中游玩帮助与先草稿校验后公开的发行流程已实现，版本 / 锁文件更新至1.0.0，中文字体覆盖全部新增界面文字。五章、43场景、507段、六次选择、288路线、四结局、220条人物对白、noSprite 与存档身份保持。

18项发行失败路径、67项逻辑、10项素材工具、生产构建、完整66项浏览器检查（含新增8项帮助）以及220条人物对白与保留运行图的字节 / 解码校验通过。Windows、公开 PWA / 附件及四作共存的真实进度分别记录在[本轮状态](production/RELEASE-READINESS-20261022.json)，未执行不记成功。[实施记录](production/RELEASE-v1.0.0.md) · [发行说明](releases/v1.0.0.md)。以下旧版结果按日期保留。

---

# v0.5.0 全对白与完整角色素材已发布 · 2026-10-21

220 条配音、五位角色图鉴与《写给自己的信》CG 已进入 Windows 和 PWA。运行提交 `7cab876b5f1a178099afbd31c1fae6e638fba297`；[构建 39596383055](https://github.com/AureliusWu/NetLove/actions/runs/39596383055) 和 [公开 PWA 39597413596](https://github.com/AureliusWu/NetLove/actions/runs/39597413596) 均成功，v0.5.0 沿用项目可玩预览版发布标记。

67 项逻辑与 58 项浏览器全通过；Windows 源码、ASAR、实际安装升级和便携外壳通过。线上三屏离线通过，公开下载字节回读见 [本版凭据](production/PUBLISHED-v0.5.0-full-media.json)。旧备份恢复到已经完成的结局时，会正确解锁新 CG；其他原进度逐项保持。聊天/通话继续遵循 noSprite。真人听感与最终创作选择仍待实际体验。

---

# v0.5.0 全对白与完整角色素材候选 · 2026-10-21

220 条人物对白已接入，含两条以系统消息容器表示的人物书面消息及一个条件变体；保持原聊天/通话表现和 noSprite 规则。新增陆衡、周既明、外婆立绘及《写给自己的信》CG；原文、段落、选择和存档身份保持。

本地 67 项逻辑、10 项素材工具、生产构建及 220 条录音完整解码通过；新增四张运行图完整解码。Windows、完整浏览器、线上离线与公开附件待对应提交的 CI，未提前记为发布。原始生成请求缺失的恢复 CG 如实保留原图及摘要；真人听感和创作定案待实际体验。

---

# 2026-10-21 · v0.4.1 引擎补丁已验证

58 项浏览器检查、Windows 源码 / 成品 / 实际安装升级与便携检查、公开 PWA 均已通过；0.4.1 可玩预览已发布。 [精确 CI 与下载状态](production/ENGINE-SYNC-20261021.md)。

---

# 2026-10-21 · v0.4.1 引擎优化候选

本轮完成资源生命周期优化与回归，正在接续平台验证。具体改动和实际结果见 [引擎同步记录](production/ENGINE-SYNC-20261021.md)。下面已发布版本与验收证据按日期保留。

---

# v0.4.0 已发布 · 2026-10-20

友情线c5-friends新增《四碗面》事件CG与约42秒专属原创程序配乐。画面和音乐随真实到达解锁，纳入回看与完整备份；43场景、507段、288条路线和netlove-v1保持。

本版验证与来源见[制作记录](production/SCENE-MEDIA-20261020.md)。v0.4.0可玩预览及公开PWA已发布，当前Build、Windows包、线上与PWA下载字节回读通过。

---

# v0.3.1 已发布 · 2026-10-19

按已读章节、说话人和关键词筛选，并保持原回看索引已交付，Windows 实际运行与公开三屏断网复验通过。[发布凭据](production/PUBLISHED-v0.3.1.json)。下面较早版本和候选状态按日期保留。

---

# v0.3.0 声音与事件画面预览已发布 — 2026-10-18

[可玩预览 v0.3.0](https://github.com/AureliusWu/NetLove/releases/tag/v0.3.0) 与 [在线PWA](https://aureliuswu.github.io/NetLove/) 已完成本版交付。新增8句独立离线录音、两张按真实分支解锁的事件CG，延续43场景、507段、288路线和netlove-v1存档。

冻结运行/tag：`1858eb52dfb59939c5f5ffe407e34744ccbe8b43`。[Build 39139742321](https://github.com/AureliusWu/NetLove/actions/runs/39139742321) 全部成功：59项逻辑、52项浏览器、24个音频源/成品解码及8句ASR指纹；Windows源码、win-unpacked、NSIS同profile真实v0.2.6旧档升级，以及portable外层和其真实子程序分别通过。各形态均实际检查全屏与保存位置，包内ASAR完全相同。

四份公开文件已无凭证下载回读，与同次验收工件逐字节一致；三个SHA256SUMS条目、PWA ZIP CRC和33个载荷文件全部通过。[Pages 39140284348](https://github.com/AureliusWu/NetLove/actions/runs/39140284348) 的入口/worker精确字节及电脑、手机、横屏离线续读通过，三屏0页面错误。

本版继续为预览发行。真人听感、阅读计时、实体设备/普通电脑/DPI和创作定案继续待实际体验；CG原图已恢复，原生成请求缺失明确留档。详见[发布凭据](production/PUBLISHED-v0.3.0.json)与[闭环说明](production/RELEASE-CLOSURE-v0.3.0.md)。下面较早的候选与旧版状态为历史记录。

---

# 2026-10-18 · v0.3.0 声音与事件画面候选

已接入8句本作独立Qwen离线录音、谢听禾/许弥两张分支CG及按实际到达解锁。原场景、台词、选择与结局身份保持；计划内其余2句尚未录制。本轮新增安装版旧profile升级与portable外层启动门禁。当前本地检查与远端构建/正式预览发行分别留证，不借用v0.2.6的Windows结果。

录音的24个源/成品完整解码、正文/请求/字节指纹与8句独立ASR均通过；真人听感待验。CG原图及来源已恢复，原生成请求缺失，清单明确记录。

> 2026-10-18：v0.2.6 预览补丁已发布；57 项逻辑、44 项浏览器、Windows 源码/实际 EXE 和公开 PWA 通过。实际配音/CG 和封装器运行仍待补验。见 [发布回读](production/RELEASE-CLOSURE-20261018.md)。

# v0.2.5 已发布并完成验证 · 2026-10-17

下一版计划为 v0.3.0：关键语音、两分支事件 CG 与安装/便携封装补验；当前仍为 v0.2.5 可玩预览。四站 PWA 实际清单与图标核验通过，详见 [四仓更新规划](production/FOUR-GAMES-NEXT-20261017.md)。

更新与推送最终核验已完成：四份下载、PWA ZIP 与线上入口/worker 一致，主线无待发布玩家程序差异；v0.2.5 保持可玩预览。见 [闭环回执](production/RELEASE-CLOSURE-20261017.md)。

后台打字暂停、同段显式读档重新打字、标题页同路线继续和载入首帧结局边界已更新。运行提交 `8e4236e` 的 [Build 39004333641](https://github.com/AureliusWu/NetLove/actions/runs/39004333641) 全部成功：49 项逻辑（288 路线）、44 项完整浏览器、素材与生产构建通过；Windows 源码和实际 win-unpacked EXE 均完成 v0.2.5 启动、存档与全屏检查，NSIS/portable 构建成功。

[v0.2.5 可玩预览发行](https://github.com/AureliusWu/NetLove/releases/tag/v0.2.5) 标签精确指向该运行提交；四个公开文件已实际下载并核对大小、服务端摘要与三行校验表，PWA ZIP 的 22 文件与已验证构建逐项一致。[Pages 39004628048](https://github.com/AureliusWu/NetLove/actions/runs/39004628048) 通过桌面、手机、横屏的真实断网续读及无页面错误检查；独立回读线上 index.html / sw.js 与公开包逐字节一致。安装器安装/升级、portable 封装器启动及实体设备体验保持独立验收范围。详见 [发布回执](production/PUBLISHED-v0.2.5.json) 与 [实现记录](production/READING-LIFECYCLE-20261017.md)。

# v0.2.4 已完成发布验证 · 2026-10-16

已读文字支持关键词和说话人检索、原场景/表情回看及安全重读；可以重新选择，并返回原段落和未完成的打字位置。完整阅读备份包含存档、章首和消息归档。临时重读保留原路线、自动存档与解锁记录，原剧情和 `netlove-v1` / `netlove:v1` 身份保持。

正式代码提交 `58503cc4e9cbe6827008245b49cbe6ea6acc4c39` 已通过 [Build 38827582748](https://github.com/AureliusWu/NetLove/actions/runs/38827582748)：49 项逻辑（含 288 条路线）、34 项完整浏览器、TypeScript/Vite 构建、素材校验及导出通过。Windows 源码和实际 win-unpacked EXE 均通过 v0.2.4 启动、全屏与进度检查；NSIS 安装包和 portable 构建成功。

[v0.2.4 可玩预览发行](https://github.com/AureliusWu/NetLove/releases/tag/v0.2.4) 已发布，标签精确指向上述 main 提交。安装版、便携版、PWA ZIP 和 SHA256SUMS.txt 均已匿名实际下载：大小及 SHA-256 与 GitHub digest 一致，三个载荷与校验表一致；公开 PWA ZIP 的 22 个文件与同次 CI PWA 逐项一致。

[Pages 38828223622](https://github.com/AureliusWu/NetLove/actions/runs/38828223622) 使用同次已测 PWA，部署后验证 index.html、sw.js 实际字节一致，并通过桌面、手机、横屏的 v0.2.4 显示、精确 scope、隐藏恢复、断网刷新续读、图像及无溢出检查；三屏页面错误均为空。安装器实际安装/升级、portable 封装器启动及实体设备手工体验未执行。见 [发布凭据](production/PUBLISHED-v0.2.4.json)、[制作记录](production/HISTORY-REREAD-REVIEW.md) 与 [发布说明](releases/v0.2.4.md)。

# v0.2.3 本地阶段记录 · 2026-10-15

以下保留当时断点，后续平台检查由本页 v0.2.4 记录接续。

已读记录可查看原段落对应的场景与表情，上一段/下一段沿当前已读路线移动；返回记录保留筛选与焦点，关闭回看到原阅读位置与打字进度。画面由原生 replay 重建，只使用该时刻之前的选择。当前游戏状态、分数、自动/手动存档、章首与消息归档独立保留。

本地 47 项逻辑（含 288 条路线）、TypeScript/Vite 构建及 15 份共享文件哈希已通过；本轮浏览器、Windows、公开 PWA 尚待执行。详情见 [制作记录](production/HISTORY-PREVIEW-REVIEW.md)。v0.2.2 的完整阅读备份保留，既有 `netlove-v1` / `netlove:v1` 不变。

# v0.2.1 本地阶段记录 · 2026-10-14

本地 37 项逻辑、288 路线与 20 项浏览器通过；双端 CI / 公网待当前提交验收。见 [本轮记录](production/HISTORY-REVIEW.md)。

# v0.2.0 剧情与美术精修已交付 · 2026-10-13

修订 42 段、两位角色各六表情与 38 处明确注解。34 项逻辑、288 条路线、18 项浏览器、Windows 源码/实际 EXE 和公开 PWA 三屏通过。运行提交 `5ec6e4648b8c0410283e18683cb3b75888f3d68e`；[v0.2.0 下载](https://github.com/AureliusWu/NetLove/releases/tag/v0.2.0)、[精修记录](production/CREATIVE-REVIEW.md)、[发布凭据](production/PUBLISHED-v0.2.0.json)。共用制作契约 v1.2.0 的 14 项文件及实际导出包通过核对。

---

# v0.1.1 双端可靠性补丁

2026-10-11：v0.1.1 双端工程交付完成，继续定位为五章可玩预览。测试代码 `d013a9a95b18ddeab23fb72df12fe67efa509b96` 已通过本次 GitHub CI、版本发行与公开 PWA 验收。v0.1.0 历史记录保留在下方，新版使用自己的独立凭据。

修补 PWA 就绪误认、多安装路径缓存互相清理与资源改名不更新缓存三处缺口。已激活的本作品 Worker 才能显示离线完成；首装失败可重试，更新等窗口全部关闭才接管。五章正文、人物、图像、引擎、`netlove-v1` 和 `netlove:v1` 都保持原有内容与身份。

`npm run check` 完整通过：5 项素材工具检查、31 项 Vitest 检查、TypeScript/Vite 构建、14 项真实 Chromium 145 浏览器交互。新增子目录首装失败恢复、父 scope Worker、多路径离线、完整更新后存档续读覆盖；既有 43 场景/288 路线、四结局、角色、旋转与隐藏恢复仍通过。

Windows x64 NSIS 与 portable 重新构建成功；源码与 win-unpacked 实际 EXE 各自通过原生全屏进出、保存段落保持和原有九项 smoke 检查。两次最终 `hiddenWindow:true`；原生全屏转换仍可能短暂显示窗口，测试禁止抢焦点并静音，不能称为全程无窗口。ASAR 的全部 20 个 dist 文件与最终已测构建逐字节一致。安装器真实升级与设备手工体验继续独立验收。

Rain、NetLove、Healing 使用共用制作契约 v1.1.0；素材索引 13 项/36 文件、共用哈希 9 项校验通过。实际导出 6 项/21 文件并逐项回查，排除 7 项作品专属人物/场景。代码、PWA 适配器、字体和加工模板的来源与许可随材料包提供。

同机三次前后测量保留全部组与方法边界：dist 增加 151 字节，JS/CSS gzip 增加 11 字节；真实点击后阅读资源与画面就绪中位 41.7→37.6ms。墙钟样本受自动等待与并行负载影响，百分比有波动，记录为 WARN；没有笼统宣称性能全 PASS。

[Build 38110158252](https://github.com/AureliusWu/NetLove/actions/runs/38110158252) 的 web、windows、release 全部成功：CI 的素材工具 5 项、逻辑 31 项、浏览器 14 项通过；Windows 源码与实际包分别报告 v0.1.1、原生全屏和进度保持通过、最终窗口隐藏。v0.1.1 标签精确指向该测试提交，[预发布](https://github.com/AureliusWu/NetLove/releases/tag/v0.1.1) 已提供安装版、便携版、PWA ZIP 和 SHA256SUMS.txt。两份公开 EXE 与 ZIP 均实际下载核对大小、GitHub digest 和校验表，ZIP 解包后 20 文件与 CI PWA 逐字节相同；这些发行哈希独立于本机构建。

[Pages 38110407401](https://github.com/AureliusWu/NetLove/actions/runs/38110407401) 使用同次 CI 的 PWA，发布前再次核对 main，并在部署后通过真实公网门禁。CI Chromium 153.0.8010.12 与独立系统 Chrome 154.0.8037.98 各自验证三个视口：v0.1.1、精确 `/NetLove/` scope、隐藏恢复、手机旋转、真断网刷新后从第 1 段续读、图像和全窗口显示，页面错误均为空。公开入口 SHA-256 为 `ba45b77a3bd7fa535390a5ee15f9bc430a8d9252c388c6030b9cc791d24293bc`，sw.js 为 `58ed5ffd91d513be8d7caf47dfcd320ef29296f316b2eb56f15c3d3c9deefe09`，均与 CI 字节相同。

发布详细记录：[PUBLISHED-v0.1.1.json](production/PUBLISHED-v0.1.1.json)。本地记录：[LOCAL-VALIDATION-v0.1.1.json](production/LOCAL-VALIDATION-v0.1.1.json)、[PERFORMANCE-v0.1.1.json](production/PERFORMANCE-v0.1.1.json)。复用约定：[REUSABLE-MATERIALS](production/REUSABLE-MATERIALS.md)。公开 EXE 的 Authenticode 均为 NotSigned；实体手机安装、真实 NSIS 安装/升级与数据保留未执行，继续按独立设备体验记录，不借用自动 smoke 结果。

## v0.1.0 历史发布记录

完成五章分支正文、两位角色基础立绘、五张场景、独立存档、横屏 PWA 与 Windows 客户端源码。18 项逻辑检查通过，288 条真实选择路线全部结束，完整路线可导出并重放恢复。中文字体已重新覆盖 JSON 和界面，7 张图的原图、实际资源、最终请求和 SHA-256 已归档。

生产构建通过。本地和 GitHub 标准浏览器的电脑/手机 8 项交互测试均通过；Windows 源码与 win-unpacked 中的实际 EXE 分别通过启动、存档、两位角色、结局与归档检查。v0.1.0 可玩初版已发布，安装版、便携版和 PWA ZIP 带 SHA-256 校验表。

[在线 PWA](https://aureliuswu.github.io/NetLove/) 已验证 HTTP 200、完整 18 项缓存和断网重开后续读；没有页面脚本错误。仓库归档 22 张实机预览，Windows 源码与实际包截图另见本次构建附件，源 PNG 哈希写入 BUILD-v0.1.0.json。公开地址缓存结果见 docs/production/PUBLIC-PWA-v0.1.0.json。

共用制作契约 v1.0.0 与结构检查已经提交至 Project1（4a79d30）和 Test（72d1389）。两个来源项目仍保留自身原生引擎、存档与既有发行版本。

当前角色各一张基础立绘，没有三视图/表情图集、事件 CG 或角色配音。五处背景在真实到达后进入消息归档。音乐复用 Project1 的六首程序音序。

下次恢复先读取本页、VALIDATION.md 和 CI；不重建故事、不重复生成已存在的资产。主分支保持单一 main。后续审美、配音与阅读节奏可在已可玩的初版上继续迭代。


## 2026-10-25 · 本轮续推复验（运行版保持）

当前 v1.1.1；73项逻辑、生产构建与220录音完整解码通过。当前四作版本为 Rain1.7.0 / Healing1.5.4 / NetLove1.1.1 / Circuit1.10.1，同源1268缓存与各自存档共同断网重开通过。刷新 quality-20261025 的冻结媒体目录与可试听页，保留历史审阅记录；新目录未冒用旧版人工意见。运行代码、文本、资产与公开包保持，未将历史Windows全套说成本轮重跑。实际范围与未验听感见 production/ACCEPTANCE-20261025.md 和 production/VERIFIED-DELIVERY-20261025.json。
## 2026-12-01 · 阅读偏好持久化候选

阅读进度与面板变化继续更新声音状态。偏好选项的保存仅在偏好变化时执行。新增桌面和移动视口回归，核对继续阅读、打开关闭面板、隐藏恢复和调整音量。

## 2026-12-14 · 离线构建控制内存和文件句柄

旧脚本会一次性打开全部资源，两个 Linux 构建子进程各自限制 128 个文件描述符时，原版触发 EMFILE，新版正常完成。核对 8304c16abb1df281aa1699350b522eb95ce2fc4a 后，采用 Healing 8b2f03f154e26b529e1d1d2557860dce54675ea7 的 scripts/pwa-build.mjs 分块哈希方法（SHA-256 d62adba757a7d21e525446d9a02c7f065c2bbdd42299df72c744567691abfffb），仅沿用工具；保留 NetLove 的入口、命名空间和媒体。文件与来源记录在 docs/production/REUSABLE-ASSETS.json。

同一份 260 项资源的本地构建，三次独立 Node 24 指纹进程峰值 RSS 中位数约 63.8 → 44.8 MiB，耗时中位数 73 → 28 ms；仅指纹生成阶段，无整机加速结论。新旧 sw.js 逐字节一致，SHA-256 均为 7e03c00d453cbb5de4241ced8e619b7885425d27fcdbdb567cdf4ff3f24ecd72。测试覆盖空文件、Unicode 路径、整块、非整块尾字节与文件缺失。npm run check 通过：74 个 Vitest（含 288 条路线及重放）、10 个共用工具测试和 84 个 Chromium 桌面与手机视口用例全部通过。 本轮未发布新版本，未验证 Windows 安装包。
