<div align="center">

# Clarity

**让智能体和你在同一份项目里工作**

[打开交互预览](https://lixi210.github.io/Clarity-Release/)　·　[下载 Windows x64 安装包](https://github.com/lixi210/Clarity-Release/releases/download/v0.6.0/Clarity_0.6.0_Setup_x64.exe)　·　[发行说明](https://github.com/lixi210/Clarity-Release/releases/tag/v0.6.0)　·　[反馈问题](https://github.com/lixi210/Clarity-Release/issues)

[![Clarity 工作台，左侧为项目目录和任务对话，右侧为四区销售复盘演示文稿](assets/0.6.0/cover.png)](https://lixi210.github.io/Clarity-Release/?demo=slides)

</div>

Clarity 是一个 Windows 桌面智能体。你可以交给它一个小型开发项目，也可以把几份来源不同的表格变成图表、报告和演示文稿。项目留在本机，聊天、表格和文稿可以来回切换。

### 先用一分钟试试

| 想体验什么 | 打开后试一试 |
|---|---|
| [做一套销售汇报](https://lixi210.github.io/Clarity-Release/?demo=slides) | 选第 3 页，点「放映」，按方向键翻页，用 Esc 退出。 |
| [管理多个账号](https://lixi210.github.io/Clarity-Release/?demo=accounts) | 比较两张账号卡的 5 小时和每周额度，切换示例账号，点「详情」查看工作空间。 |
| [检查数据质量](https://lixi210.github.io/Clarity-Release/?demo=quality) | 找出哪个字段少了一条记录，再打开「处理规则」。 |
| [查看月度趋势](https://lixi210.github.io/Clarity-Release/?demo=chart) | 将鼠标放到折线上，对比四个区域的月销售额。 |
| [编辑经营报告](https://lixi210.github.io/Clarity-Release/?demo=report) | 在正文里选中文字，试试字号、段落和页面缩放。 |
| [试用智能体做的小应用](https://lixi210.github.io/Clarity-Release/?demo=agent) | 在待办网页里添加一项工作，再把它标为完成。 |

在线预览复用桌面前端，展示示例数据、任务回放和可操作的成果。账号和额度是演示值，刷新会重置本页更改。网页不连接你的电脑，不接收真实登录凭据。运行新任务、保存到项目和原生导出请使用桌面版。

## 一份数据，四种工作方式

### 01　把不同来源的数据放在一起

把 CSV 销售流水、Excel 渠道表、JSON 月度目标和 Parquet 结算字典放进同一个项目。打开任意一张表，可以直接改数、筛选，也可以把选中的数据交给智能体。

[![实际工作台，左侧按来源列出四种文件，右侧显示销售流水](assets/0.6.0/data.png)](https://lixi210.github.io/Clarity-Release/?demo=data)

<details>
<summary><b>展开看清洗、统计和来源追溯</b></summary>

48 条销售记录里，有一条缺少客户评分。先检查字段完整性，决定这条记录怎么处理，再汇总销售额。你可以对比处理规则和原始记录。

[![检查字段完整性和缺失值](assets/0.6.0/quality.png)](https://lixi210.github.io/Clarity-Release/?demo=quality)
[![处理规则及结果预览](assets/0.6.0/process.png)](https://lixi210.github.io/Clarity-Release/?demo=process)
[![查看数据历史、来源和修改详情](assets/0.6.0/lineage.png)](https://lixi210.github.io/Clarity-Release/?demo=lineage)

</details>

### 02　看清变化发生在哪个月

> 按月份和区域汇总销售额，做一张能对照四个区域的趋势图。

图表可以由智能体创建，也可以在设计页手动调整字段、颜色和图形。展示时回到看板，继续查看数据点和趋势。

[![四区销售趋势图与智能体工作区](assets/0.6.0/chart.png)](https://lixi210.github.io/Clarity-Release/?demo=chart)

### 03　把分析写进可编辑的报告

在内置编辑器里直接修改标题、正文、图片、表格和段落。选中需要修改的地方，再让智能体接着改同一份报告。支持导出 DOCX、PDF、HTML 和 Markdown。

[![内置报告编辑器，展示正文和按月统计表格](assets/0.6.0/report.png)](https://lixi210.github.io/Clarity-Release/?demo=report)

### 04　把关键数字变成一场演示

示例里，四个区域全年销售额合计 **11,861.2 万元**，12 月最高。打开演示文稿，试着从总览翻到月度趋势和区域占比。桌面版可以编辑文本和图形、调整配色、设置动效并导出 PPTX。

[![同一份销售数据生成的第三页月度趋势演示文稿](assets/0.6.0/studio.png)](https://lixi210.github.io/Clarity-Release/?demo=slides)

## 也可以交给它一个小项目

> 做一个离线待办网页，支持添加、完成、删除和筛选，附上说明和检查脚本。

展开工具记录能看到执行步骤。在成果卡片里直接试用页面，桌面版还能打开实际文件或进入所在目录。图片、音频和视频也能作为任务资料，读取方式取决于模型和接口能力。

[![智能体开发任务与可交互的待办网页](assets/0.6.0/agent.png)](https://lixi210.github.io/Clarity-Release/?demo=agent)

## ChatGPT 官方登录与多账号管理

打开「模型配置 → ChatGPT 账号 → 添加账号」，在官方授权页面完成登录。也可以选择「API / 兼容服务」填写自己的服务地址、密钥和模型。

- **账号卡片**　查看套餐、服务返回的额度窗口和重置时间，为不同账号添加备注。
- **全局切换**　选择账号或官方工作空间后，正在处理的请求先收尾，后续请求跟随新选择。项目、原稿和已完成的工具操作保留。
- **启动保护**　绑定的账号默认隔离。使用前请确认当前连接，浏览器登录需要可用的 Windows 系统代理。
- **按模型选择**　推理档位、Fast 和持续模式按模型及账号实际支持情况提供，消耗以服务商为准。

[![账号管理，两个虚构示例账号分别展示套餐、额度与重置时间](assets/0.6.0/accounts.png)](https://lixi210.github.io/Clarity-Release/?demo=accounts)

Clarity 是独立开发的客户端。登录与模型调用受账号权限、工作空间策略和服务可用性影响。切换前请确认目标空间适合处理当前任务。使用在线模型时，请求所需的内容会发送给所选服务。

## 安装和更新

Windows 10 2004 及以上或 Windows 11，x64。

1. [下载完整安装包](https://github.com/lixi210/Clarity-Release/releases/download/v0.6.0/Clarity_0.6.0_Setup_x64.exe)。已有安装版也可在设置中点「检查更新」，下载后退出替换，再启动生效。
2. 选定账号或配置 API，创建项目，导入资料，或直接发起一项任务。
3. 如遇问题，可在设置底部导出诊断日志。分享前请先检查内容并隐去个人信息。

[发行文件与校验值](https://github.com/lixi210/Clarity-Release/releases/tag/v0.6.0) · [第三方组件说明](docs/THIRD_PARTY_NOTICES.md) · [媒体库源码与构建资料](https://github.com/lixi210/Clarity-Release/releases/download/v0.6.0/Clarity-0.6.0-media-sources.zip)

本软件使用 [FFmpeg](https://ffmpeg.org/legal.html) 共享库。对应源码和构建资料可单独获取，日常安装只需要运行 Windows 安装包。
