<div align="center">

# Clarity 0.6.8

**在 Windows 上，和智能体一起整理数据、修改报告、制作 PPT，也能从零开发小应用。**

[**下载 Windows x64**](https://github.com/lixi210/Clarity-Release/releases/download/v0.6.8/Clarity_0.6.8_Setup_x64.exe)　 ·　 [**打开交互预览**](https://lixi210.github.io/Clarity-Release/)　 ·　 [发行说明](https://github.com/lixi210/Clarity-Release/releases/tag/v0.6.8)　 ·　 [反馈问题](https://github.com/lixi210/Clarity-Release/issues)

[![Clarity 原稿编辑示例。对话和 PPT 并排，右边是四区销售复盘第 3 页。](assets/0.6.0/highlights/hero.png)](https://lixi210.github.io/Clarity-Release/?demo=slides)

</div>

## 0.6.8 更新内容

- **工作中随时调整上下文**　当前回复和工具继续执行，下一次请求采用最后保存的容量。调小保留原记录，调大后可重新取用。
- **看清模型容量与任务进度**　修复默认窗口误显 32,768、重启后丢失 API 容量、重复汇报计划和工具参数混入正文的问题。

- **在新聊天里修改上次的成果**　打开聊天标题旁的菜单，点目标对话旁的「引用」。只想改一份文件，也可以直接说出文件名。
- **直接和子 Agent 对话**　点成员名称查看分工和操作结果，工作中也能追加要求。批量工具记录可以展开查看，回复、代码和文档预览支持一键复制。
- **长任务接着做**　切换账号或工作空间后保留当前进度，较早的工具结果按需查回。修复中断后反复等待、推理档位被覆盖和用量突然归零的问题。
- **大表和长聊天打开更快**　表格文件拖进工作台即可识别。长聊天先显示最近的消息，文件对比按需加载。优化图表预览、报告统计和 PPT 保存。

[查看改动与实测数据 →](https://lixi210.github.io/Clarity-Release/updates/0.6.8/)　·　[体验数据工作台](https://lixi210.github.io/Clarity-Release/?demo=data)　·　[试用 PPT 编辑器](https://lixi210.github.io/Clarity-Release/?demo=slides)

## 在 Clarity 里可以做什么？

| 你想做什么 | 在 Clarity 里这样做 |
|---|---|
| 用已有的 ChatGPT 账号开始工作 | 通过官方页面授权。账号和模型支持时，无需手填 API 密钥。也可以继续使用兼容 API。 |
| 在个人和团队工作空间之间切换 | 左下角头像可选已授权空间。账号卡片并排显示套餐、可用额度和重置时间。 |
| 修改某一页，不想从头描述位置 | 按 **Ctrl + Shift + X** 框选目标，把位置和局部画面一起加入消息。 |
| 看着智能体做报告和 PPT | 打开发送框的眼睛图标，工作台跟随正在编辑的内容。你可以接手修改同一份原稿。 |
| 在交付前自己排版、放映 | 打开内置 PPT 工作台，选择版式与配色，调整对象、动效和转场，导出 PPTX。 |
| 处理录音、视频或更复杂的任务 | 把音视频文件加入对话。支持的模型还可选择 **Fast** 或 **持续** 模式。 |

**现在就能试**　[切换示例账号](https://lixi210.github.io/Clarity-Release/?demo=accounts) · [翻页看 PPT](https://lixi210.github.io/Clarity-Release/?demo=slides) · [打开报告](https://lixi210.github.io/Clarity-Release/?demo=report) · [操作智能体做的应用](https://lixi210.github.io/Clarity-Release/?demo=agent)

在线预览使用桌面版前端、示例数据和任务回放。可直接操作部分成果，刷新后重置。真实登录、运行新任务和本机文件交付请使用桌面版。

## 用 ChatGPT 登录，切换账号后接着工作

[![示例账号卡片，展示套餐、5 小时和 7 天剩余额度、重置时间与当前账号](assets/0.6.0/highlights/accounts.png)](https://lixi210.github.io/Clarity-Release/?demo=accounts)

1. 打开 **模型配置 → ChatGPT 账号 → 添加账号**，在官方授权页面登录。浏览器登录需要可用的 Windows 系统代理。重新启动 Clarity 后，已绑定的账号默认保持隔离，确认本次连接后启用。
2. 可以为账号添加备注，在卡片上查看套餐、剩余额度和重置时间。按服务返回的额度窗口显示，只有周额度时就只显示周额度。
3. 换账号，或从左下角头像切换同一账号下已授权的工作空间。**选择对整个应用生效**。当前模型请求先收尾，后续的 ChatGPT 请求使用新选择。项目、原稿、聊天和已完成的步骤都保留，独立 API 配置不变。

[试着在两张示例卡片之间切换 →](https://lixi210.github.io/Clarity-Release/?demo=accounts) 点击另一张卡片的「使用」，再点「详情」查看该账号的工作空间。

Clarity 是独立开发的客户端。账号权限、工作空间策略和模型可用性以服务商为准。切换前请确认目标账号或空间适合处理当前任务。在线模型会收到本次请求需要的内容。

## 只改第 3 页，其他页保持原样

> 保留前 11 个月的柱形，在 12 月上方标出全年峰值。

打开演示文稿，按 **Ctrl + Shift + X** 框住最右侧的柱形，确认后发送这句话。Clarity 会把所在文稿、页面和选区等可用信息带入对话。即使其他页面也出现过「12 月」，智能体也能找到你指的是哪一处。

[![桌面版框选反馈实拍，选中了第 3 页中 12 月对应的柱形](assets/0.6.0/highlights/region.png)](https://lixi210.github.io/Clarity-Release/?demo=slides)

开启「可视化操作」后，PPT 跟随当前页面和对象，报告跟随正在写入的段落。手动编辑时，当前的跟随动画会停止。需要安静处理任务时，可关闭这个开关。

### 在 Clarity 里完成排版和放映

[![PPT 素材库实际界面，包含 8 种版式、4 套配色和 32 种图形](assets/0.6.0/highlights/gallery.png)](https://lixi210.github.io/Clarity-Release/?demo=slides)

[打开演示文稿 →](https://lixi210.github.io/Clarity-Release/?demo=slides) 点「插入 → 素材库」，在深海青、鸢尾蓝、陶土橙和松林绿之间切换。关闭素材库，选第 2 页开始放映，按方向键翻页，按 Esc 返回编辑。

桌面版可继续调整文字、图片、图形、图表和表格，设置转场与对象动画。内置编辑器可独立工作，无需启动 Word 或 PowerPoint。复杂外部文稿的特殊版式和动画请以导入预览为准。

## 赶时间选 Fast，多步骤任务可用持续模式

![同一推理菜单的两种状态，左图开启 Fast，右图选择持续模式，均为示例配置](assets/0.6.0/highlights/modes.png)

点击发送框右下角的**推理程度**。六档推理仍然可选。支持 Fast 的 ChatGPT 或 API 模型可打开闪电开关，请求优先处理，可能消耗更多额度或产生额外费用。「持续」是单独的推理选项，适合需要多步分析和编辑的任务。实际可用选项取决于模型和接入方式。

### 也可以把录音和视频交给智能体

把 MP3、WAV、MP4 或 WebM 文件加入对话，可以先在本机预览，再请智能体分析具体片段。

> 看第 12 秒和第 25 秒，列出两个画面中变化的数字。把能确认的数据整理成表，听不清或看不清的地方单独标出来。

不同模型和接口支持的读取方式不同。有的能处理音频或请求视频片段，有的只能查看指定时间点的画面。这项能力用于已添加的文件，不会持续采集桌面或麦克风。

## 从四份数据到一场汇报

把 CSV 销售流水、Excel 渠道表、JSON 月度目标和 Parquet 结算字典放在同一个项目里。人工编辑与智能体共用工作台，处理后的表格可以接着用于图表、报告和 PPT。

[![工作台中同时列出四种来源的文件，右侧可编辑销售流水](assets/0.6.0/data.png)](https://lixi210.github.io/Clarity-Release/?demo=data)

| 在示例项目里试试 | 观察结果 |
|---|---|
| [检查数据质量](https://lixi210.github.io/Clarity-Release/?demo=quality) | 49 行流水去重后剩 48 行。找出缺失的客户评分，决定是否保留为空。 |
| [查看处理规则](https://lixi210.github.io/Clarity-Release/?demo=process) · [追溯来源](https://lixi210.github.io/Clarity-Release/?demo=lineage) | 对照清洗前后的字段与处理记录，检查汇总口径。 |
| [查看月度趋势](https://lixi210.github.io/Clarity-Release/?demo=chart) | 鼠标移到折线上，比较四个区域的月销售额。 |
| [编辑经营报告](https://lixi210.github.io/Clarity-Release/?demo=report) | 选中正文，试试字号和段落格式。桌面版支持导出 DOCX、PDF、HTML 和 Markdown。 |
| [打开四区销售复盘](https://lixi210.github.io/Clarity-Release/?demo=slides) | 第 3 页看月度趋势，第 4 页看各区域贡献。 |

<details>
<summary><b>展开查看清洗、来源追溯、图表和报告的实际界面</b></summary>

[![缺失值与字段完整性](assets/0.6.0/quality.png)](https://lixi210.github.io/Clarity-Release/?demo=quality)
[![处理规则和结果预览](assets/0.6.0/process.png)](https://lixi210.github.io/Clarity-Release/?demo=process)
[![历史记录与数据来源](assets/0.6.0/lineage.png)](https://lixi210.github.io/Clarity-Release/?demo=lineage)
[![月度销售趋势](assets/0.6.0/chart.png)](https://lixi210.github.io/Clarity-Release/?demo=chart)
[![报告正文和统计表格](assets/0.6.0/report.png)](https://lixi210.github.io/Clarity-Release/?demo=report)

</details>

## 也能从零做一个小应用

> 做一个离线待办网页，支持添加、完成、删除和筛选，附上说明和检查脚本。

[![智能体项目开发回放与可操作的待办网页](assets/0.6.0/agent.png)](https://lixi210.github.io/Clarity-Release/?demo=agent)

[打开待办应用 →](https://lixi210.github.io/Clarity-Release/?demo=agent) 写下一件事，按 Enter 添加，再勾选完成。展开聊天里的工具记录，还能查看制作过程。桌面版可直接打开成果或进入文件所在目录。

## 安装与更新

适用于 Windows 10 2004 及以上或 Windows 11，x64。

- **首次安装**　只需下载 [Clarity_0.6.8_Setup_x64.exe](https://github.com/lixi210/Clarity-Release/releases/download/v0.6.8/Clarity_0.6.8_Setup_x64.exe)。安装程序尚未附 Windows 发行者签名，可用 [SHA256SUMS.txt](https://github.com/lixi210/Clarity-Release/releases/download/v0.6.8/SHA256SUMS.txt) 核对文件。
- **已有安装版**　在「设置 → 检查更新」下载，选择「重启安装」。
- **遇到问题**　在设置底部导出诊断日志，分享前先检查并隐去个人信息。

本软件使用 [FFmpeg](https://ffmpeg.org/legal.html) 共享库，按 LGPL v3 或更高版本提供。[第三方组件说明](docs/THIRD_PARTY_NOTICES.md) · [媒体依赖的对应源码与构建资料](https://github.com/lixi210/Clarity-Release/releases/download/v0.6.0/Clarity-0.6.0-media-sources.zip)

GitHub 自动生成的 Source code 压缩包仅包含此发布仓库的文件。媒体依赖包供查阅第三方组件，使用 Clarity 无需下载这两类附件。
