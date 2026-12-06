"use strict";
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
const number = (value) => Number(String(value ?? "").replaceAll(",", "")) || 0;
const format = (value, digits = 1) => Number(value).toLocaleString("zh-CN", { maximumFractionDigits: digits, minimumFractionDigits: digits });
const colors = ["#28766a", "#6d9fc5", "#cc9c5f", "#9b86ae"];
const regionOrder = ["华东", "华南", "华北", "西部"];
const numericColumns = /* @__PURE__ */ new Set(["销售额(万元)", "成本(万元)", "订单量", "客户评分"]);
const regionName = (row) => String(row["区域"] ?? "").trim() || "未填写";
let fixture;
let rows = [];
let previousRows = null;
let imported = /* @__PURE__ */ new Set();
let activeTab = "data";
let activeSource = "sales";
let chartType = "line";
let tableMode = "rows";
let groupBy = "月份";
let cleaned = false;
let noticeTimer;
let reportDraft = "";
let reportDirty = false;
function notify(message) {
  clearTimeout(noticeTimer);
  $("#notice").textContent = message;
  $("#notice").classList.add("visible");
  noticeTimer = setTimeout(() => $("#notice").classList.remove("visible"), 3e3);
}
function saveDownload(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
  notify(`已下载 ${name}`);
}
function exportCsv() {
  const data = tableMode === "summary" && activeSource === "sales" ? aggregate() : currentRows();
  const columns = Object.keys(data[0] || {});
  const quote = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
  const content = [columns, ...data.map((row) => columns.map((key) => row[key]))].map((row) => row.map(quote).join(",")).join("\r\n");
  saveDownload(`${activeSource === "sales" ? "销售流水" : fixture.sources[Number(activeSource)].name.split(".")[0]}${tableMode === "summary" ? "_统计" : ""}.csv`, "\uFEFF" + content, "text/csv;charset=utf-8");
}
function currentRows() {
  return activeSource === "sales" ? rows : fixture.sources[Number(activeSource)].rows;
}
function duplicates() {
  return rows.length - new Set(rows.map((row) => JSON.stringify(row))).size;
}
function metrics() {
  return {
    total: rows.reduce((sum, row) => sum + number(row["销售额(万元)"]), 0),
    orders: rows.reduce((sum, row) => sum + number(row["订单量"]), 0),
    missing: rows.reduce((sum, row) => sum + Object.values(row).filter((value) => String(value).trim() === "").length, 0)
  };
}
function aggregate() {
  const groups = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const key = String(row[groupBy] ?? "").trim() || "未填写";
    const current = groups.get(key) || { [groupBy]: key, "销售额(万元)": 0, "成本(万元)": 0, "订单量": 0 };
    for (const column of ["销售额(万元)", "成本(万元)", "订单量"]) current[column] += number(row[column]);
    groups.set(key, current);
  }
  return [...groups.values()].sort((a, b) => a[groupBy].localeCompare(b[groupBy], "zh-CN")).map((row) => Object.fromEntries(Object.entries(row).map(([key, value]) => [key, typeof value === "number" ? Math.round(value * 10) / 10 : value])));
}
function cleanData() {
  previousRows = structuredClone(rows);
  const seen = /* @__PURE__ */ new Set();
  let removed = 0;
  let trimmed = 0;
  rows = rows.filter((row) => {
    const signature = JSON.stringify(row);
    if (seen.has(signature)) {
      removed++;
      return false;
    }
    seen.add(signature);
    return true;
  }).map((row) => Object.fromEntries(Object.entries(row).map(([key, value]) => {
    const next = String(value).trim();
    if (next !== String(value)) trimmed++;
    return [key, next];
  })));
  cleaned = true;
  reportDirty = true;
  render();
  notify(`清洗完成，删除 ${removed} 行重复，规范 ${trimmed} 处空格，缺失值保留`);
}
function renderTable(data, editable = false) {
  if (!data.length) return "<p>当前没有数据。</p>";
  const columns = Object.keys(data[0]);
  return `<table class="data-table"><thead><tr><th class="row-number">#</th>${columns.map((key) => `<th scope="col">${escapeHtml(key)}</th>`).join("")}</tr></thead><tbody>${data.map((row, index) => `<tr><td class="row-number">${index + 1}</td>${columns.map((key) => `<td${editable ? ` contenteditable="plaintext-only" data-row="${index}" data-key="${escapeHtml(key)}" aria-label="第 ${index + 1} 行 ${escapeHtml(key)}" spellcheck="false"` : ""}${String(row[key] ?? "").trim() === "" ? ' class="missing"' : ""}>${escapeHtml(row[key] ?? "")}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function renderData() {
  const sales = activeSource === "sales";
  const data = sales && tableMode === "summary" ? aggregate() : currentRows();
  const stats = metrics();
  const quality = cleaned ? "已去重并规范首尾空格。缺失评分保留为空，可继续直接编辑。" : `发现 ${duplicates()} 行完全重复、${stats.missing} 处缺失，试试一键清洗。`;
  return `<div class="toolbar">${sales ? `<button class="primary" id="clean-button">一键清洗</button><button id="undo-button" ${!previousRows ? "disabled" : ""}>撤销</button><button id="summary-button" class="${tableMode === "summary" ? "active" : ""}">${tableMode === "summary" ? "返回明细" : "分组统计"}</button>${tableMode === "summary" ? `<label>分组<select id="group-by"><option value="月份" ${groupBy === "月份" ? "selected" : ""}>月份</option><option value="区域" ${groupBy === "区域" ? "selected" : ""}>区域</option></select></label>` : ""}` : '<span class="toolbar-note">已转换为统一表格的格式样例</span>'}<span class="spacer"></span><button id="export-csv">导出 CSV ↓</button></div>${sales ? `<div class="metrics"><div class="metric"><small>当前数据</small><strong>${rows.length}<em>行</em></strong></div><div class="metric"><small>销售额合计</small><strong>${format(stats.total)}<em>万元</em></strong></div><div class="metric"><small>完全重复</small><strong>${duplicates()}<em>行</em></strong></div><div class="metric"><small>缺失值</small><strong>${stats.missing}<em>处</em></strong></div></div><div class="quality-note ${cleaned ? "cleaned" : ""}">${quality}</div>` : ""}<div class="data-scroll">${renderTable(data, sales && tableMode === "rows")}</div><div class="table-foot"><span>${data.length} 行 · ${Object.keys(data[0] || {}).length} 列${sales ? " · 合成演示数据" : " · 预置样例"}</span><span>${sales && tableMode === "rows" ? "双击单元格编辑 · Enter 确认" : "相同表格结构，统一查看"}</span></div>`;
}
function chartData() {
  const months = [...new Set(rows.map((row) => String(row["月份"]).trim()))].sort();
  const regions = [...new Set(rows.map(regionName))].sort((a, b) => {
    const left = regionOrder.indexOf(a);
    const right = regionOrder.indexOf(b);
    return (left < 0 ? 99 : left) - (right < 0 ? 99 : right) || a.localeCompare(b, "zh-CN");
  });
  const series = regions.map((region) => ({ name: region, values: months.map((month) => rows.filter((row) => String(row["月份"]).trim() === month && regionName(row) === region).reduce((sum, row) => sum + number(row["销售额(万元)"]), 0)) }));
  return { months, series };
}
function buildChart() {
  const { months, series } = chartData();
  const width = 760, height = 330, left = 52, right = 20, top = 18, bottom = 43;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const maximum = Math.max(1, ...series.flatMap((item) => item.values));
  const minimum = Math.min(0, ...series.flatMap((item) => item.values));
  const ceiling = Math.ceil(maximum / 100) * 100;
  const floor = Math.floor(minimum / 100) * 100;
  const x = (index) => left + (index + 0.5) * plotWidth / Math.max(months.length, 1);
  const y = (value) => top + plotHeight - (value - floor) / (ceiling - floor) * plotHeight;
  const grid = Array.from({ length: 5 }, (_, index) => {
    const value = floor + (ceiling - floor) * index / 4;
    return `<line x1="${left}" x2="${width - right}" y1="${y(value)}" y2="${y(value)}" stroke="#e6ece8"/><text x="${left - 10}" y="${y(value) + 4}" text-anchor="end" fill="#87948b" font-size="10">${format(value, 0)}</text>`;
  }).join("");
  const labels = months.map((month, index) => `<text x="${x(index)}" y="${height - 15}" text-anchor="middle" fill="#87948b" font-size="10">${escapeHtml(month)}</text>`).join("");
  const paths = series.map((item, seriesIndex) => {
    const points = item.values.map((value, index) => `${x(index)},${y(value)}`).join(" ");
    if (chartType === "bar") {
      const barWidth = plotWidth / Math.max(months.length, 1) / (series.length + 1.5);
      return item.values.map((value, index) => `<rect x="${x(index) + (seriesIndex - series.length / 2) * barWidth}" y="${Math.min(y(value), y(0))}" width="${Math.max(0.5, barWidth - 1)}" height="${Math.abs(y(0) - y(value))}" fill="${colors[seriesIndex % colors.length]}" rx="2"><title>${escapeHtml(item.name)} ${escapeHtml(months[index])} ${format(value)} 万元</title></rect>`).join("");
    }
    const area = chartType === "area" ? `<polygon points="${x(0)},${y(0)} ${points} ${x(months.length - 1)},${y(0)}" fill="${colors[seriesIndex % colors.length]}" fill-opacity=".10"/>` : "";
    return `${area}<polyline points="${points}" fill="none" stroke="${colors[seriesIndex % colors.length]}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>${item.values.map((value, index) => `<circle cx="${x(index)}" cy="${y(value)}" r="3" fill="white" stroke="${colors[seriesIndex % colors.length]}" stroke-width="1.7"><title>${escapeHtml(item.name)} ${escapeHtml(months[index])} ${format(value)} 万元</title></circle>`).join("")}`;
  }).join("");
  return `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="chart-title"><title id="chart-title">各区域月度销售额趋势，随销售流水编辑自动更新</title>${grid}${paths}${labels}</svg><div class="chart-legend">${series.map((item, index) => `<span><i style="background:${colors[index % colors.length]}"></i>${escapeHtml(item.name)}</span>`).join("")}</div>`;
}
function renderCharts() {
  return `<div class="toolbar"><button data-chart="line" class="${chartType === "line" ? "active" : ""}">折线图</button><button data-chart="bar" class="${chartType === "bar" ? "active" : ""}">柱状图</button><button data-chart="area" class="${chartType === "area" ? "active" : ""}">面积图</button><span class="spacer"></span><button id="export-chart">导出 SVG ↓</button></div><div class="chart-area"><h3>各区域月度销售趋势</h3><p>销售额 · 万元 &nbsp; 数据来源为当前销售流水</p>${buildChart()}<details class="stat-table"><summary>查看图表数据</summary>${chartTable()}</details></div><div class="table-foot"><span>${rows.length} 行参与计算 · 修改数据后同步</span><span>悬停数据点查看数值</span></div>`;
}
function chartTable() {
  const { months, series } = chartData();
  return renderTable(months.map((month, index) => Object.fromEntries([["月份", month], ...series.map((item) => [item.name, format(item.values[index])])])));
}
function generateReport() {
  const { months, series } = chartData();
  const totals = months.map((month, index) => series.reduce((sum, item) => sum + item.values[index], 0));
  const first = totals[0] || 0, last = totals.at(-1) || 0;
  const growth = first ? (last / first - 1) * 100 : 0;
  const leaders = series.map((item) => ({ name: item.name, total: item.values.reduce((sum, value) => sum + value, 0) })).sort((a, b) => b.total - a.total);
  const stats = metrics();
  reportDraft = `<h1>销售流水分析简报</h1><p class="report-meta">Clarity · 合成数据演示 · 根据当前工作台数据生成</p><h2>数据与清洗口径</h2><p>当前销售流水共 ${rows.length} 行，覆盖 ${months.length} 个月与 ${series.length} 个区域。${cleaned ? "已删除完全重复记录并规范首尾空格。" : "尚未执行清洗，统计包含原始数据的重复记录。"} 发现 ${stats.missing} 处缺失值，保留为空，未进行推测填补。</p><h2>主要发现</h2><p>1. 销售额合计 ${format(stats.total)} 万元。首月 ${format(first)} 万元，末月 ${format(last)} 万元，首末月变化 ${format(growth)}%。此数值描述样本首末月变化，不等同于同比增长率。</p><p>2. 按区域汇总，${escapeHtml(leaders[0]?.name || "")}销售额最高，共 ${format(leaders[0]?.total || 0)} 万元。可以切换至图表查看各区域月度变化。</p><p>3. 订单量合计 ${format(stats.orders, 0)} 单。客户评分存在缺失，解读评分时应注意样本完整性。</p><h2>各区域销售额汇总</h2><table><thead><tr><th>区域</th><th>销售额（万元）</th></tr></thead><tbody>${leaders.map((item) => `<tr><td>${escapeHtml(item.name)}</td><td>${format(item.total)}</td></tr>`).join("")}</tbody></table><h2>分析说明</h2><p>本简报由在线演示页按当前表格计算生成，支持直接修改文字。桌面版可由智能体创建和编辑报告，并使用独立 DOCX 编辑器继续排版。</p>`;
  reportDirty = false;
}
function renderReport() {
  if (!reportDraft || reportDirty) generateReport();
  return `<div class="toolbar"><button id="regenerate-report">按当前数据生成</button><button id="bold-report" aria-label="加粗所选报告文字"><b>B</b></button><span class="spacer"></span><button id="export-report">导出 HTML ↓</button></div><div class="report-canvas"><article class="report-paper" contenteditable="true" role="textbox" aria-label="可编辑分析报告" aria-multiline="true" spellcheck="false">${reportDraft}</article></div><div class="table-foot"><span>点击纸张直接编辑 · 文字仅在本页保留</span><span>浏览器报告演示</span></div>`;
}
function renderImport() {
  const samples = [{ name: "销售流水.csv", format: "CSV", description: "49 行经营数据，含重复、空格与缺失，可体验清洗。", index: "sales", count: 49 }, ...fixture.sources.map((source, index) => ({ ...source, index: String(index), description: ["区域、渠道、运营组，保留字段后可作为关联字典。", "按月份组织的目标值，与销售流水共用月份字段。", "渠道与结算方式，用于展示列式文件的统一表格入口。"][index], count: source.rows.length }))];
  return `<div class="import-view"><h3>不同来源，进入同一个工作台。</h3><p>选择预置样例，查看不同格式转换为统一表格后的结果。本页加载已转换样例，任意文件导入和关联处理可在桌面版体验。</p><div class="import-list">${samples.map((sample) => `<article class="import-card"><header><span class="file-type">${sample.format}</span><div><strong>${sample.name}</strong><small>${sample.count} 行 · 合成数据</small></div></header><p>${sample.description}</p><button data-import="${sample.index}">${sample.index === "sales" || imported.has(sample.index) ? "打开表格" : "载入样例"}</button><a class="sample-download" href="./samples/${encodeURIComponent(sample.name)}" download>下载源文件 ↓</a></article>`).join("")}</div><div class="import-summary">数据工作台已载入 ${imported.size + 1} 份样例。切换左侧数据表，可在同一套表格界面查看不同来源的字段与记录。</div></div>`;
}
function renderSidebar() {
  $("#imported-sources").innerHTML = [...imported].map((index) => `<button class="source-item ${activeSource === index ? "active" : ""}" data-source="${index}">${fixture.sources[Number(index)].name.split(".")[0]}<small>${fixture.sources[Number(index)].format}</small></button>`).join("");
  $('.source-item[data-source="sales"]').classList.toggle("active", activeSource === "sales");
  $$(".main-nav button").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === activeTab);
    if (button.dataset.tab === activeTab) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
}
function render() {
  const titles = { data: activeSource === "sales" ? "销售流水" : fixture.sources[Number(activeSource)].name.split(".")[0], charts: "区域销售趋势", report: "销售流水分析简报", import: "多格式统一导入" };
  const subtitles = { data: "统一表格 · 可直接编辑", charts: "同源数据 · 交互切换", report: "可编辑报告 · 直接交付", import: "CSV / XLSX / JSON / Parquet" };
  $("#view-title").textContent = titles[activeTab];
  $("#view-subtitle").textContent = subtitles[activeTab];
  $("#view-content").innerHTML = { data: renderData, charts: renderCharts, report: renderReport, import: renderImport }[activeTab]();
  renderSidebar();
}
function switchTab(tab) {
  if (activeTab === "report" && $(".report-paper")) reportDraft = $(".report-paper").innerHTML;
  activeTab = tab;
  render();
  if (matchMedia("(max-width:940px)").matches) $(".workspace").scrollIntoView({ behavior: "smooth", block: "start" });
}
document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || !fixture) return;
  if (button.dataset.tab) {
    switchTab(button.dataset.tab);
    return;
  }
  if (button.dataset.source) {
    activeSource = button.dataset.source;
    tableMode = "rows";
    switchTab("data");
    return;
  }
  if (button.dataset.chart) {
    chartType = button.dataset.chart;
    render();
    return;
  }
  if (button.dataset.import) {
    const source = button.dataset.import;
    if (source !== "sales") imported.add(source);
    activeSource = source;
    tableMode = "rows";
    switchTab("data");
    notify("已在统一工作台打开样例");
    return;
  }
  if (button.dataset.shot) {
    $("#actual-screenshot").src = `./assets/${button.dataset.shot}.png`;
    $("#actual-screenshot").alt = `Clarity 桌面版实际界面 · ${button.textContent}`;
    $$(".gallery-tabs button").forEach((item) => item.classList.toggle("active", item === button));
    return;
  }
  switch (button.id) {
    case "clean-button":
      cleanData();
      break;
    case "undo-button":
      rows = previousRows;
      previousRows = null;
      cleaned = false;
      reportDirty = true;
      render();
      notify("已撤销上一次清洗或编辑");
      break;
    case "summary-button":
      tableMode = tableMode === "summary" ? "rows" : "summary";
      render();
      break;
    case "export-csv":
      exportCsv();
      break;
    case "export-chart": {
      const { series } = chartData();
      const legendRows = Math.ceil(series.length / 5);
      const legend = series.map((item, index) => {
        const x = 65 + index % 5 * 135;
        const y = 355 + Math.floor(index / 5) * 23;
        return `<rect x="${x}" y="${y - 8}" width="9" height="9" rx="2" fill="${colors[index % colors.length]}"/><text x="${x + 16}" y="${y}" fill="#52635a" font-size="12">${escapeHtml(item.name)}</text>`;
      }).join("");
      const chart = $(".chart-svg").outerHTML.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ').replace('viewBox="0 0 760 330"', `viewBox="0 -42 760 ${420 + legendRows * 23}"`).replace("</svg>", `<text x="52" y="-18" fill="#25312f" font-size="18">各区域月度销售趋势</text><text x="52" y="0" fill="#69756f" font-size="10">销售额 · 万元 · 合成数据</text>${legend}</svg>`);
      saveDownload("区域月度销售趋势.svg", chart, "image/svg+xml;charset=utf-8");
      break;
    }
    case "regenerate-report":
      generateReport();
      render();
      notify("已按当前数据更新报告");
      break;
    case "bold-report":
      document.execCommand("bold");
      reportDraft = $(".report-paper").innerHTML;
      break;
    case "export-report": {
      reportDraft = $(".report-paper").innerHTML;
      const html = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>销售流水分析简报</title><style>body{font-family:"Microsoft YaHei",sans-serif;max-width:780px;margin:50px auto;padding:20px;line-height:1.9;color:#25312f}h1{text-align:center}table{border-collapse:collapse;width:100%}td,th{border:1px solid #cbd8d0;padding:8px}.report-meta{text-align:center;color:#66756c}@media print{body{margin:0}}</style><body>${reportDraft}</body></html>`;
      saveDownload("销售流水分析简报.html", html, "text/html;charset=utf-8");
      break;
    }
    case "reset-button":
      rows = structuredClone(fixture.sales);
      previousRows = null;
      imported.clear();
      activeSource = "sales";
      tableMode = "rows";
      cleaned = false;
      reportDraft = "";
      reportDirty = false;
      switchTab("data");
      notify("演示已重置为 49 行原始数据");
      break;
    case "screenshots-button":
      $("#screenshots-dialog").showModal();
      break;
    case "close-screenshots":
      $("#screenshots-dialog").close();
      break;
  }
});
document.addEventListener("change", (event) => {
  if (event.target.id === "group-by") {
    groupBy = event.target.value;
    render();
  }
});
document.addEventListener("focusout", (event) => {
  const cell = event.target.closest("td[data-row]");
  if (!cell) return;
  const row = Number(cell.dataset.row), key = cell.dataset.key, value = cell.textContent.trim();
  if (String(rows[row][key]) === value) return;
  const numericValue = Number(value.replaceAll(",", ""));
  if (numericColumns.has(key) && value !== "" && (!Number.isFinite(numericValue) || Math.abs(numericValue) > Number.MAX_SAFE_INTEGER)) {
    cell.textContent = rows[row][key];
    notify(`${key}请输入有效数字`);
    return;
  }
  previousRows = structuredClone(rows);
  rows[row][key] = value;
  reportDirty = true;
  cell.classList.add("changed");
  const stats = metrics();
  const elements = $$(".metric strong");
  if (elements.length) {
    elements[1].innerHTML = `${format(stats.total)}<em>万元</em>`;
    elements[2].innerHTML = `${duplicates()}<em>行</em>`;
    elements[3].innerHTML = `${stats.missing}<em>处</em>`;
  }
  const undo = $("#undo-button");
  if (undo) undo.disabled = false;
});
document.addEventListener("keydown", (event) => {
  if (event.target.matches("td[data-row]") && event.key === "Enter") {
    event.preventDefault();
    event.target.blur();
  }
});
document.addEventListener("paste", (event) => {
  if (!event.target.closest("[contenteditable]")) return;
  event.preventDefault();
  document.execCommand("insertText", false, event.clipboardData.getData("text/plain"));
});
$("#bold-report")?.addEventListener("mousedown", (event) => event.preventDefault());
document.addEventListener("mousedown", (event) => {
  if (event.target.closest("#bold-report")) event.preventDefault();
});
$("#screenshots-dialog").addEventListener("click", (event) => {
  if (event.target === $("#screenshots-dialog")) $("#screenshots-dialog").close();
});
async function initialize() {
  try {
    const response = await fetch("./demo-data.json");
    if (!response.ok) throw new Error(`数据加载失败 (${response.status})`);
    fixture = await response.json();
    rows = structuredClone(fixture.sales);
    $("#task-question").textContent = fixture.question;
    $("#agent-answer").innerHTML = escapeHtml(fixture.answer).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    render();
  } catch (error) {
    $("#view-content").innerHTML = '<div class="import-view"><h3>演示数据暂时没有加载成功</h3><p>请刷新页面重试，也可以通过右上方 GitHub 查看真实界面和下载桌面版。</p><button id="reload-demo">重新加载</button></div>';
    $("#reload-demo").addEventListener("click", initialize);
    console.error(error);
  }
}
initialize();
