<div align="center">

# Clarity

### 把需求做成项目、文件和分析成果

**通用智能体，与人工共用的数据、图表和报告工作台**

用对话开发可运行的小项目、处理文件与资料，也能在同一工作台修改数据、调整图表和编辑报告。

**多格式导入 → 统一数据 → 清洗统计 → 图表分析 → 报告 → 导出**

**Windows x64 · 0.5.13 · 自备兼容模型 API**

[在线体验](https://lixi210.github.io/Clarity-Release/) · [下载完整安装包](https://github.com/lixi210/Clarity-Release/releases/download/v0.5.13/Clarity_0.5.13_Setup_x64.exe) · [查看发行页](https://github.com/lixi210/Clarity-Release/releases/tag/v0.5.13) · [反馈问题](https://github.com/lixi210/Clarity-Release/issues)

</div>

![以真实应用界面展示 Clarity 智能体与数据工作台](assets/cover.png)

## 直接体验软件界面

[体验项目开发任务](https://lixi210.github.io/Clarity-Release/?demo=project) · [体验数据与报告任务](https://lixi210.github.io/Clarity-Release/?demo=data)

在线页复用桌面版实际前端，保留原对话、工具分组、文件变更、数据工作台、图表设计和独立 DOCX 编辑器。免配置查看真实任务原文与成果，打开智能体完成的网页项目，也可以修改合成数据和报告。任务执行记录为已完成回放，自由执行新任务通过桌面版使用。

## 从一句需求，开发一个可运行的小项目

> 做一个离线待办网页，支持添加、完成、删除与筛选，保存任务，并附上说明和关键逻辑检查脚本。

智能体实际创建了 `index.html`、`README.md` 和 `check.cjs`，执行 Node 检查与页面预览后交付网页入口和完整 ZIP。8 项关键逻辑检查通过，375px 和 1280px 宽度均未出现横向溢出。在线页保留原回复、工具调用与文件变更，可以打开项目并实际添加和完成待办。

![在 Clarity 实际界面中打开智能体交付的离线待办网页项目](assets/agent-project.png)

## 说出需求，看到数据和成果一起变化

> 检查销售流水中的重复和缺失，清洗后按月份、区域统计销售额，生成趋势图，并把三条主要发现写成简报。

下面是这次实际智能体演示的完成界面。49 行销售流水去重为 48 行，得到月度区域汇总、趋势图和可继续编辑的报告。演示使用合成数据。

![真实应用中的项目资料、智能体对话与数据工作台同屏展示](assets/agent-workspace.png)

同一项目的新对话继续使用已交付成果。调整已有数据、图表和报告时沿用原对象并保存新修订，来源与历史可以回看。

## 多种格式，进入同一个工作台

从一个入口选择 CSV、TSV、Excel、JSON、Parquet 等资料，预览后导入。Word、PDF、文本与图片也能作为项目资料保留。

![实际导入窗口同时选择 CSV、Excel、JSON 和 Parquet 文件](assets/workflow-01-multi-format-import.png)

下面用一组合成经营数据展示完整流程。销售流水、区域渠道、月度目标和结算字典通过关联字段形成统一总表，继续用于清洗、统计和报告。

## 检查质量，清洗并关联数据

查看缺失、重复和字段质量，组合去空格、填补、类型转换与去重等步骤。先预览处理结果，再保存当前数据的新版本。也可以把检查与处理交给智能体。

![数据质量检查展示缺失、重复和字段完整性](assets/workflow-04-data-quality.png)

![在真实工作台中设置清洗规则和处理步骤](assets/workflow-05-clean-and-join.png)

需要合并资料时，选择目标表与两边的关联字段，继续补齐数据。演示销售流水由 49 行整理为 48 行，再衔接渠道、目标和结算信息。

<details>
<summary>查看多表关联与来源历史</summary>

![选择另一张表、关联字段与关联方式](assets/workflow-05b-link-sources.png)

![查看数据来源、处理步骤和历史修订](assets/workflow-03-source-lineage.png)

</details>

## 从明细到统计，再到可编辑的图表

按区域汇总、按月份透视，把明细整理成可比较的结果。SQL 与 Python 入口支持进一步处理，并将结果保存为项目数据。

![按月份和区域生成经营数据的透视统计](assets/workflow-06-pivot-statistics.png)

让智能体制作图表，或直接选择字段与图型，调整标题、颜色和样式，加入看板。已有图表可以继续修改。

![趋势图与图表设计面板同屏展示，可继续调整字段和样式](assets/workflow-07-chart-analysis.png)

<details>
<summary>查看三维分析图表</summary>

![以三维图表查看销售、成本与订单的关系](assets/workflow-08-3d-analysis.png)

</details>

## 生成报告，直接继续编辑

把分析结论、统计表和图表整理成报告，在应用内继续编辑正文、字体、段落和页面布局。随包独立 DOCX 编辑器提供分页显示，无需另装 Word 或 WPS。

![智能体已保存分析简报，右侧打开独立 DOCX 编辑器继续修改](assets/agent-report.png)

<details>
<summary>查看包含图表和统计表的报告示例</summary>

![在报告页编辑含统计表与图表的 DOCX 文档](assets/workflow-09-report.png)

</details>

人工与智能体接续修改同一份成果，保存为新的修订。需要回看数据依据或继续调整内容时，可以留在当前项目中处理。

## 文件保存在本机，按需要导出

表格可导出 CSV、TSV、Excel、JSON、Parquet，选择范围、字段与保存位置。报告支持 DOCX、PDF、HTML、Markdown，图表可导出图片或配置。成果可以直接打开，也可以定位所在文件夹。

![从当前项目选择数据范围、字段与导出格式](assets/workflow-11-export.png)

## 工具怎么执行，展开就能看见

![展开实际任务的工具活动，查看数据处理、图表生成和报告操作](assets/agent-tools.png)

- 连续工具活动折叠归组，按需展开命令、参数和结果。文本文件修改提供红删绿增与前后对照。
- 切换模型，按支持情况选择低、中、高、更高、Max、Ultra 六档推理。Ultra 需要在当前对话明确确认完全访问。
- 使用本机环境与按需启动的工具，任务保留执行断点，可恢复连接故障最多自动重试五次。
- 设置底部可导出单个 JSON 诊断文件，便于反馈执行、连接和用量问题。

## 也能处理网页与视觉文件任务

通过对话制作 HTML、SVG 动画等文件，在项目中预览、打开并继续提出修改。

![用户提供的鹈鹕骑自行车 SVG 任务实际界面](assets/pelican-demo.png)

*鹈鹕骑自行车任务的实际界面，展示 SVG 动画的制作与预览。*

## 三步开始

1. 下载 `Clarity_0.5.13_Setup_x64.exe`，按提示安装。
2. 在设置中填写自己的兼容模型 API 地址、模型名称与密钥。
3. 新建项目，导入资料，在对话中提出任务，或直接使用数据、图表与报告工作台。

支持 Windows 10 2004 及以上或 Windows 11，x64。模型服务由你配置，调用费用按所选服务商规则产生。应用内支持检查更新，下载后正常退出替换，重启生效。

[下载 Windows 完整安装包](https://github.com/lixi210/Clarity-Release/releases/download/v0.5.13/Clarity_0.5.13_Setup_x64.exe) · [通过 Issues 反馈问题](https://github.com/lixi210/Clarity-Release/issues)

> 智能体同屏截图来自本次实际模型任务，使用合成经营数据。导入、规则、透视等操作截图来自独立合成项目的真实工作台演示。鹈鹕图片来自用户提供的实际任务截图。
