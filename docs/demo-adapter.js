(function() {
  "use strict";
  const originalFetch = window.fetch.bind(window);
  const clone = (value) => structuredClone(value);
  const missing = (value) => value === null || value === void 0 || String(value).trim() === "";
  const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
  const demoError = (message = "在线预览使用浏览器内的合成数据。此操作请在桌面版中使用。", status = 400) => json({ error: message, demo: true }, status);
  const finiteNumber = (value) => {
    if (missing(value)) return null;
    const parsed = Number(String(value ?? "").replaceAll(",", ""));
    return Number.isFinite(parsed) ? parsed : null;
  };
  let fixtures = {};
  let state;
  let liveViews;
  let change = 0;
  const tables = /* @__PURE__ */ new Map();
  const requests = [];
  const generatedDownloads = /* @__PURE__ */ new Map();
  function fixtureRecord(path, method = "GET") {
    const route = path.split("?")[0];
    return fixtures[`${method} ${path}`] ?? fixtures[path] ?? fixtures[`${method} ${route}`] ?? fixtures[route];
  }
  function fixtureBody(path, method = "GET") {
    const record = fixtureRecord(path, method);
    return record === void 0 ? void 0 : clone(Object.hasOwn(record, "body") ? record.body : record);
  }
  function canonicalPath(url) {
    const api = url.pathname.indexOf("/api/");
    return api >= 0 ? url.pathname.slice(api) + url.search : null;
  }
  async function fixtureResponse(record) {
    if (record.asset) {
      const response = await originalFetch(new URL(record.asset, document.baseURI));
      if (!response.ok) return demoError("演示成果暂时未能加载，请刷新重试。", 404);
      return new Response(await response.arrayBuffer(), { status: record.status || 200, headers: record.headers || {} });
    }
    return json(Object.hasOwn(record, "body") ? record.body : record, record.status || 200);
  }
  function previewChart(body) {
    const entry = tables.get(body.table_id);
    if (!entry) return demoError("请选择可用的演示数据表。");
    const preview = fixtureBody("/api/studio/preview", "POST");
    if (!preview?.chart?.vega_spec) return demoError("这份图表演示暂时尚未加载完成。");
    const marks = { "Line Chart": "line", "Bar Chart": "bar", "Area Chart": "area", "Scatter Plot": "point" };
    const mark = marks[body.chart_type];
    if (!mark) return demoError("在线预览可试用折线、柱状、面积和散点图。完整图表类型请在桌面版中使用。");
    const chart = preview.chart;
    const semantics = Object.fromEntries(entry.meta.columns.map((column) => [
      column,
      entry.rows.every((row) => missing(row[column]) || finiteNumber(row[column]) !== null) ? "Quantity" : "Category"
    ]));
    const rows = applyView(entry, { filters: body.filters || [] }).map((item) => Object.fromEntries(entry.meta.columns.map((column) => [
      column,
      semantics[column] === "Quantity" ? finiteNumber(item.row[column]) : item.row[column]
    ])));
    chart.title = body.title || entry.meta.name;
    chart.table_id = entry.meta.id;
    chart.source_version = entry.meta.version;
    chart.row_count = rows.length;
    chart.valid_rows = rows.length;
    chart.omitted_rows = 0;
    chart.columns = entry.meta.columns;
    chart.semantics = semantics;
    chart.encodings = body.encodings;
    chart.spec = { ...body, version: entry.meta.version };
    chart.vega_spec.data = { values: rows };
    chart.vega_spec.title = chart.title;
    chart.vega_spec.mark = { type: mark, tooltip: true, ...mark === "line" && body.properties?.showPoints !== false ? { point: true } : {} };
    for (const channel of ["x", "y", "color"]) {
      const field = body.encodings?.[channel];
      if (!field || !entry.meta.columns.includes(field)) {
        delete chart.vega_spec.encoding[channel];
        continue;
      }
      chart.vega_spec.encoding[channel] = { ...chart.vega_spec.encoding[channel], field, type: semantics[field] === "Quantity" ? "quantitative" : "nominal" };
      if (channel === "y") chart.vega_spec.encoding[channel].scale = { zero: mark === "bar" || mark === "area" };
    }
    return json(preview);
  }
  function updateMeta(entry) {
    entry.meta.rows = entry.rows.length;
    entry.meta.can_undo = entry.history.size > 1;
    entry.meta.updated = (/* @__PURE__ */ new Date()).toISOString();
    const index = state.tables.findIndex((table) => table.id === entry.meta.id);
    if (index >= 0) state.tables[index] = clone(entry.meta);
    else state.tables.push(clone(entry.meta));
    state.live_revision = `online-${++change}`;
  }
  function commit(entry, rows, columns = entry.meta.columns) {
    entry.rows = clone(rows);
    entry.meta.columns = [...columns];
    entry.meta.version += 1;
    entry.history.set(entry.meta.version, { rows: clone(entry.rows), columns: [...columns] });
    updateMeta(entry);
    return { table: clone(entry.meta) };
  }
  function applyView(entry, view = {}) {
    let records = entry.rows.map((row, index) => ({ row, index }));
    const search = String(view.search || "").toLocaleLowerCase();
    if (search) records = records.filter(({ row }) => Object.values(row).some((value) => String(value ?? "").toLocaleLowerCase().includes(search)));
    for (const filter of view.filters || []) {
      records = records.filter(({ row }) => {
        const value = row[filter.column];
        const text = String(value ?? "");
        switch (filter.operator) {
          case "contains":
            return text.toLocaleLowerCase().includes(String(filter.value ?? "").toLocaleLowerCase());
          case "eq":
            return text === String(filter.value ?? "");
          case "ne":
            return text !== String(filter.value ?? "");
          case "missing":
            return missing(value);
          case "present":
            return !missing(value);
          case "gt":
            return finiteNumber(value) !== null && finiteNumber(value) > Number(filter.value);
          case "ge":
            return finiteNumber(value) !== null && finiteNumber(value) >= Number(filter.value);
          case "lt":
            return finiteNumber(value) !== null && finiteNumber(value) < Number(filter.value);
          case "le":
            return finiteNumber(value) !== null && finiteNumber(value) <= Number(filter.value);
          default:
            return false;
        }
      });
    }
    if (view.sort) {
      const column = view.sort;
      const numeric = records.filter(({ row }) => !missing(row[column])).every(({ row }) => finiteNumber(row[column]) !== null);
      records.sort((left, right) => {
        const a = left.row[column], b = right.row[column];
        if (missing(a)) return missing(b) ? left.index - right.index : 1;
        if (missing(b)) return -1;
        const result = numeric ? finiteNumber(a) - finiteNumber(b) : String(a).localeCompare(String(b), "zh-CN");
        return (view.direction === "desc" ? -result : result) || left.index - right.index;
      });
    }
    return records;
  }
  function tablePage(entry, query) {
    let filters;
    try {
      filters = JSON.parse(query.get("filters") || "[]");
    } catch {
      return demoError("筛选参数无效。");
    }
    const records = applyView(entry, { search: query.get("search"), sort: query.get("sort"), direction: query.get("direction"), filters });
    const pageSize = Math.max(25, Math.min(500, Number(query.get("page_size")) || 100));
    const page = Math.max(0, Math.min(Number(query.get("page")) || 0, Math.max(0, Math.ceil(records.length / pageSize) - 1)));
    const selected = records.slice(page * pageSize, (page + 1) * pageSize);
    return json({ table: entry.meta, rows: selected.map((item) => item.row), row_indices: selected.map((item) => item.index), filtered_rows: records.length, page, page_size: pageSize });
  }
  function quality(entry) {
    const counts = Object.fromEntries(entry.meta.columns.map((column) => [column, entry.rows.filter((row) => missing(row[column])).length]));
    const duplicateRows = entry.rows.length - new Set(entry.rows.map((row) => JSON.stringify(entry.meta.columns.map((column) => row[column] ?? null)))).size;
    return {
      rows: entry.rows.length,
      columns: entry.meta.columns,
      missing: counts,
      missing_rows: entry.rows.filter((row) => Object.values(row).some(missing)).length,
      duplicate_rows: duplicateRows,
      checks: [],
      passed: null,
      scope: "当前浏览器演示数据的完整统计。"
    };
  }
  function editTable(entry, body) {
    if (Number(body.version) !== entry.meta.version) return demoError("数据已有新版本，请重新读取后再修改。", 409);
    let rows = clone(entry.rows);
    let columns = [...entry.meta.columns];
    const setCell = (row, column, value) => {
      if (!rows[row] || !columns.includes(column)) throw new Error("修改位置不存在。");
      rows[row][column] = value;
    };
    switch (body.operation) {
      case "cell":
        setCell(body.row, body.column, body.value);
        break;
      case "cells":
        for (const item of body.cells || body.changes || []) setCell(item.row, item.column, item.value);
        break;
      case "append_rows":
        rows.push(...(body.rows || []).map((row) => Object.fromEntries(columns.map((column) => [column, row[column] ?? null]))));
        break;
      case "delete_rows":
        rows = rows.filter((row, index) => !(body.indices || []).includes(index));
        break;
      case "add_column":
        if (!body.name || columns.includes(body.name)) return demoError("字段名称不能为空或重复。");
        columns.push(body.name);
        rows.forEach((row) => {
          row[body.name] = body.value ?? null;
        });
        break;
      case "delete_column":
        if (columns.length < 2) return demoError("至少保留一个字段。");
        columns = columns.filter((column) => column !== body.column);
        rows.forEach((row) => {
          delete row[body.column];
        });
        break;
      case "rename_column":
      case "rename_columns": {
        const mapping = body.operation === "rename_column" ? { [body.column]: body.name } : body.mapping;
        const next = columns.map((column) => mapping[column] || column);
        if (new Set(next).size !== next.length || next.some(missing)) return demoError("字段名称不能为空或重复。");
        rows = rows.map((row) => Object.fromEntries(columns.map((column) => [mapping[column] || column, row[column]])));
        columns = next;
        break;
      }
      case "undo":
      case "restore_version": {
        const target = body.operation === "restore_version" ? Number(body.target_version) : [...entry.history.keys()].filter((version) => version < entry.meta.version).at(-1);
        const snapshot = entry.history.get(target);
        if (!snapshot) return demoError("演示中没有这个历史版本。");
        rows = clone(snapshot.rows);
        columns = [...snapshot.columns];
        break;
      }
      case "replace_values":
        rows.forEach((row) => {
          for (const column of body.columns || columns) if (String(row[column] ?? "") === String(body.before ?? "")) row[column] = body.value;
        });
        break;
      default:
        return demoError();
    }
    return json(commit(entry, rows, columns));
  }
  function aggregation(values, operation) {
    const numbers = values.map(finiteNumber).filter((value) => value !== null);
    switch (operation) {
      case "count":
        return values.length;
      case "nunique":
        return new Set(values.map((value) => JSON.stringify(value))).size;
      case "sum":
        return numbers.reduce((sum, value) => sum + value, 0);
      case "mean":
        return numbers.length ? numbers.reduce((sum, value) => sum + value, 0) / numbers.length : null;
      case "min":
        return numbers.length ? Math.min(...numbers) : null;
      case "max":
        return numbers.length ? Math.max(...numbers) : null;
      case "median": {
        const sorted = numbers.sort((a, b) => a - b);
        const middle = Math.floor(sorted.length / 2);
        return !sorted.length ? null : sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
      }
      default:
        throw new Error("当前统计方式未在在线预览开放。");
    }
  }
  function processTable(entry, body) {
    if (Number(body.version) !== entry.meta.version) return demoError("数据已有新版本，请重新读取。", 409);
    let rows = clone(applyView(entry, body.view).map((item) => item.row));
    let columns = [...entry.meta.columns];
    for (const step of body.steps || []) {
      const selected = step.columns || columns;
      switch (step.operation) {
        case "trim":
          rows.forEach((row) => {
            for (const column of selected) if (typeof row[column] === "string") row[column] = row[column].trim();
          });
          break;
        case "fill_missing":
          rows.forEach((row) => {
            for (const column of selected) if (missing(row[column])) row[column] = step.value;
          });
          break;
        case "drop_missing":
          rows = rows.filter((row) => selected.every((column) => !missing(row[column])));
          break;
        case "deduplicate": {
          const seen = /* @__PURE__ */ new Set();
          rows = rows.filter((row) => {
            const signature = JSON.stringify(selected.map((column) => row[column] ?? null));
            if (seen.has(signature)) return false;
            seen.add(signature);
            return true;
          });
          break;
        }
        case "replace_values":
          rows.forEach((row) => {
            for (const column of selected) if (String(row[column] ?? "") === String(step.before ?? "")) row[column] = step.value;
          });
          break;
        case "numeric":
          rows.forEach((row) => {
            for (const column of selected) row[column] = missing(row[column]) ? null : finiteNumber(row[column]);
          });
          break;
        case "select_columns":
          columns = selected;
          rows = rows.map((row) => Object.fromEntries(columns.map((column) => [column, row[column]])));
          break;
        case "rename_columns": {
          rows = rows.map((row) => Object.fromEntries(columns.map((column) => [step.mapping?.[column] || column, row[column]])));
          columns = columns.map((column) => step.mapping?.[column] || column);
          if (new Set(columns).size !== columns.length) return demoError("字段名称重复，请修改规则。");
          break;
        }
        case "aggregate": {
          const groups = step.groups || [];
          const buckets = /* @__PURE__ */ new Map();
          for (const row of rows) {
            const key = JSON.stringify(groups.map((column) => row[column] ?? null));
            if (!buckets.has(key)) buckets.set(key, []);
            buckets.get(key).push(row);
          }
          const metric = step.aggregation === "count" || !step.aggregation ? "记录数" : `${step.metric}_${step.aggregation}`;
          rows = [...buckets.values()].map((bucket) => ({ ...Object.fromEntries(groups.map((column) => [column, bucket[0][column]])), [metric]: aggregation(bucket.map((row) => row[step.metric]), step.aggregation || "count") }));
          columns = [...groups, metric];
          break;
        }
        case "pivot": {
          const rowKeys = [...new Set(rows.map((row) => row[step.row]))];
          const columnKeys = [...new Set(rows.map((row) => row[step.column]))];
          rows = rowKeys.map((key) => Object.fromEntries([[step.row, key], ...columnKeys.map((column) => [String(column), aggregation(rows.filter((row) => row[step.row] === key && row[step.column] === column).map((row) => row[step.metric]), step.aggregation || "count")])]));
          columns = [step.row, ...columnKeys.map(String)];
          break;
        }
        case "join": {
          const other = tables.get(step.other_id);
          if (!other) return demoError("请选择可用的演示关联表。");
          const rightColumns = other.meta.columns.filter((column) => column !== step.right_on);
          const additions = rightColumns.map((column) => columns.includes(column) ? `${column}_right` : column);
          rows = rows.flatMap((row) => {
            const matches = other.rows.filter((otherRow) => String(otherRow[step.right_on] ?? "") === String(row[step.left_on] ?? ""));
            if (!matches.length) return step.how === "inner" ? [] : [{ ...row, ...Object.fromEntries(additions.map((column) => [column, null])) }];
            return matches.map((match) => ({ ...row, ...Object.fromEntries(rightColumns.map((column, index) => [additions[index], match[column]])) }));
          });
          if (step.how === "outer") return demoError("在线预览支持左关联和内关联，完整外关联请使用桌面版。");
          columns.push(...additions);
          break;
        }
        default:
          return demoError("这项处理可在桌面版使用。在线预览支持去重、空格处理、填补、数值转换、分组、透视和左关联。");
      }
    }
    const result = {
      results: [{ name: body.name || `${entry.meta.name}_处理结果`, rows: rows.length, columns, sample: rows.slice(0, 30), quality: quality({ rows, meta: { ...entry.meta, columns } }) }],
      source_versions: { [entry.meta.id]: entry.meta.version },
      steps: (body.steps || []).map((step) => ({ operation: step.operation, before: entry.rows.length, after: rows.length }))
    };
    if (body.save) {
      if (body.replace) Object.assign(result, commit(entry, rows, columns));
      else {
        const id = `t_demo_${Date.now().toString(36)}`;
        const meta = { ...clone(entry.meta), id, name: body.name || `${entry.meta.name}_处理结果`, columns, rows: rows.length, version: 1, parents: { [entry.meta.id]: entry.meta.version }, can_undo: false };
        const next = { meta, rows, history: /* @__PURE__ */ new Map([[1, { rows: clone(rows), columns: [...columns] }]]) };
        tables.set(id, next);
        updateMeta(next);
        result.table = clone(meta);
      }
      result.tables = [result.table];
    }
    return json(result);
  }
  function exportTable(body) {
    const id = body.table_id || body.table;
    const entry = tables.get(typeof id === "object" ? id.id : id);
    if (!entry) return demoError("请选择要导出的演示数据表。");
    const format = String(body.format || "csv").toLowerCase();
    let content, type;
    const rows = applyView(entry, body.view || {}).map((item) => item.row);
    const columns = body.columns?.length ? body.columns : entry.meta.columns;
    if (format === "csv" || format === "tsv") {
      const separator = format === "csv" ? "," : "	";
      const quoted = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
      const expected = [columns, ...rows.map((row2) => columns.map((column) => String(row2[column] ?? "")))];
      content = "\uFEFF" + expected.map((row2) => row2.map(quoted).join(separator)).join("\r\n");
      const readback = [];
      let row = [], cell = "", quotedField = false;
      const source = content.slice(1);
      for (let index = 0; index < source.length; index++) {
        const character = source[index];
        if (character === '"') {
          if (quotedField && source[index + 1] === '"') {
            cell += '"';
            index++;
          } else quotedField = !quotedField;
        } else if (!quotedField && character === separator) {
          row.push(cell);
          cell = "";
        } else if (!quotedField && character === "\r" && source[index + 1] === "\n") {
          row.push(cell);
          readback.push(row);
          row = [];
          cell = "";
          index++;
        } else cell += character;
      }
      row.push(cell);
      readback.push(row);
      if (JSON.stringify(readback) !== JSON.stringify(expected)) return demoError("导出校验没有通过，请重试。");
      type = format === "csv" ? "text/csv;charset=utf-8" : "text/tab-separated-values;charset=utf-8";
    } else if (format === "json") {
      content = JSON.stringify(rows.map((row) => Object.fromEntries(columns.map((column) => [column, row[column]]))), null, 2);
      type = "application/json;charset=utf-8";
    } else return demoError("在线预览可导出 CSV、TSV 或 JSON。其他文件格式请在桌面版中导出。");
    const url = URL.createObjectURL(new Blob([content], { type }));
    const filename = `${body.filename || entry.meta.name}.${format}`;
    generatedDownloads.set(url, filename);
    return json({
      exported: true,
      rows: rows.length,
      path: `浏览器下载 / ${filename}`,
      file_id: `demo_export_${change}`,
      download_url: url,
      file: { id: `demo_export_${change}`, name: filename, format, bytes: new Blob([content]).size, download_url: url }
    });
  }
  async function handle(path, method, body) {
    const url = new URL(path, location.origin);
    const route = url.pathname;
    if(window.clarityShowcase) {
      const answer=await window.clarityShowcase({route, url, method, body, state, json});
      if(answer!==undefined) return answer;
    }
    if (window.clarityDemoHandleReport) {
      const report = await window.clarityDemoHandleReport(path, method, body);
      if (report !== void 0) return report;
    }
    if (window.clarityDemoHandleArtifact) {
      const artifact = await window.clarityDemoHandleArtifact(path, method, body);
      if (artifact !== void 0) return artifact;
    }
    if (route === "/api/state") return json(state);
    if (route === "/api/exploration") return json({ charts: state.charts || [], reports: state.reports || [] });
    if (route === "/api/live/state") return json({
      changed: url.searchParams.get("revision") !== state.live_revision,
      revision: state.live_revision,
      tables: state.tables,
      documents: state.documents || [],
      resources: state.resources || [],
      charts: state.charts || [],
      reports: state.reports || []
    });
    if (route === "/api/view-state" && method === "POST") {
      Object.assign(state.view_state, body.changes || {});
      return json({ saved: true });
    }
    if (route === "/api/diagnostics/ui") return json({ saved: true, local_only: true });
    if (route === "/api/export" && method === "POST") return exportTable(body);
    if (route === "/api/studio/preview" && method === "POST") return previewChart(body);
    if (route === "/api/studio/charts") return json({ charts: state.charts || [] });
    if (route === "/api/studio/save" && method === "POST") {
      const response = previewChart(body.chart || {});
      if (!response.ok) return response;
      const result = await response.json();
      const chart = result.chart;
      chart.id = !body.duplicate && body.chart.id ? body.chart.id : `chart_demo_${Date.now().toString(36)}`;
      chart.spec.id = chart.id;
      state.charts ||= [];
      const index = state.charts.findIndex((item) => item.id === chart.id);
      if (index >= 0) state.charts[index] = clone(chart);
      else state.charts.push(clone(chart));
      state.live_revision = `online-${++change}`;
      return json({ chart });
    }
    if (route === "/api/studio/export-view" && method === "POST") {
      let blob;
      const format = body.format || "png";
      if (format === "json") blob = new Blob([JSON.stringify(body.chart, null, 2)], { type: "application/json;charset=utf-8" });
      else if (format === "png" && /^data:image\/png;base64,/.test(body.image || "")) {
        const encoded = body.image.split(",")[1];
        const bytes = Uint8Array.from(atob(encoded), (character) => character.charCodeAt(0));
        blob = new Blob([bytes], { type: "image/png" });
      } else return demoError("在线预览可导出当前绘制的 PNG 或图表 JSON。");
      const download = URL.createObjectURL(blob);
      const filename = `${body.chart?.title || "Clarity图表"}.${format}`;
      generatedDownloads.set(download, filename);
      return json({ download_url: download, filename });
    }
    if (route === "/api/live/views") {
      if (method === "POST") {
        if (body.table_id && Array.isArray(body.charts)) liveViews.views[body.table_id] = clone(body.charts);
        if (body.remove && body.chart) liveViews.views[body.chart.table_id] = (liveViews.views[body.chart.table_id] || []).filter((chart) => chart.view_id !== body.chart.view_id);
        liveViews.revision = `online-view-${++change}`;
      }
      return json(liveViews);
    }
    if (route === "/api/live/selection" && method === "POST") {
      liveViews.selection = (body.table_ids || []).filter((id) => tables.has(id));
      return json({ selection: liveViews.selection });
    }
    if (route.startsWith("/api/live/summary/")) {
      const entry = tables.get(route.split("/").at(-1));
      if (entry) return json({ filtered_rows: applyView(entry, { filters: JSON.parse(url.searchParams.get("filters") || "[]") }).length, rows: entry.rows.length });
    }
    const match = /^\/api\/tables\/([^/]+)(?:\/(edit|process|quality|lineage|fields))?$/.exec(route);
    if (match) {
      const entry = tables.get(decodeURIComponent(match[1]));
      if (!entry) return demoError("该演示数据表不存在。", 404);
      switch (match[2]) {
        case void 0:
          return tablePage(entry, url.searchParams);
        case "quality":
          return json(quality(entry));
        case "edit":
          return editTable(entry, body);
        case "process":
          return processTable(entry, body);
        case "fields":
          return json({ table: entry.meta, fields: entry.meta.columns.map((column) => ({
            name: column,
            suggested_name: column,
            needs_name: false,
            type: entry.rows.every((row) => missing(row[column]) || finiteNumber(row[column]) !== null) ? "quantitative" : "nominal",
            missing: entry.rows.filter((row) => missing(row[column])).length,
            unique: new Set(entry.rows.map((row) => row[column])).size,
            samples: [...new Set(entry.rows.map((row) => String(row[column] ?? "")))].slice(0, 5)
          })) });
        case "lineage": {
          const original = fixtureBody(route) || {};
          const revisions = new Map((original.revisions || []).map((revision) => [revision.version, revision]));
          for (const [version, snapshot] of entry.history) revisions.set(version, {
            version,
            rows: snapshot.rows.length,
            columns: snapshot.columns,
            created: entry.meta.updated,
            description: version === Math.min(...entry.history.keys()) ? "演示初始数据" : "浏览器内修改"
          });
          return json({ ...original, revisions: [...revisions.values()], current: entry.meta.version });
        }
      }
    }
    if (method === "POST" || method === "PATCH" || method === "DELETE") return demoError();
    const record = fixtureRecord(path, method);
    if (record !== void 0) return fixtureResponse(record);
    return demoError("这部分操作需要桌面版。在线预览可查看已完成任务、数据、图表和报告。", 404);
  }
  window.clarityDemoReady = (async function initializeDemo() {
    const response = await originalFetch(new URL("./fixtures.json", document.baseURI));
    if (!response.ok) throw new Error("在线预览数据暂时未能加载，请刷新重试。");
    const loaded = await response.json();
    fixtures = loaded.fixtures || loaded;
    state = fixtureBody("/api/state");
    if (!state?.tables) throw new Error("在线预览缺少初始工作区。");
    state.view_state ||= {};
    state.live_revision ||= "online-0";
    state.running = false;
    const requestedSession = !["agent","project"].includes(new URLSearchParams(location.search).get("demo")) ? "s_47b77533fa04" : "s_d018cf294509";
    if (state.sessions?.some((session) => session.id === requestedSession)) {
      state.view_state["nav:session"] = requestedSession;
      try {
        localStorage.setItem(`campus-studio-session-${state.workspace_id}`, requestedSession);
        localStorage.removeItem(`campus-view-v1:${state.view_namespace || "legacy"}:${state.workspace_id}:nav:session`);
      } catch {
      }
    }
    state.view_state["nav:assistant"] = true;
    liveViews = fixtureBody("/api/live/views") || { views: {}, selection: [] };
    for (const meta of state.tables) {
      const detail = fixtureBody(`/api/tables/${meta.id}`);
      if (!detail?.rows) continue;
      const rows = clone(detail.rows);
      tables.set(meta.id, { meta: clone(meta), rows, history: /* @__PURE__ */ new Map([[meta.version, { rows: clone(rows), columns: [...meta.columns] }]]) });
    }
    window.clarityDemo = { get state() {
      return state;
    }, tables, fixtureBody, fixtureRecord, originalFetch, json, demoError, requests };
    const NativeEventSource = window.EventSource;
    window.EventSource = class DemoEventSource extends EventTarget {
      constructor(value, options) {
        super();
        const url = new URL(value, location.href);
        if (url.origin !== location.origin || !canonicalPath(url) || !url.pathname.includes("/conversations/")) {
          if (NativeEventSource) return new NativeEventSource(value, options);
          throw new Error("在线预览不连接外部事件流。");
        }
        this.url = url.href;
        this.readyState = 0;
        this.timer = setTimeout(() => {
          if (this.readyState === 2) return;
          this.readyState = 1;
          const path = canonicalPath(url).replace("/events?", "/activity?");
          const snapshot = fixtureBody(path);
          if (snapshot) {
            const event = new MessageEvent("message", { data: JSON.stringify(snapshot) });
            this.onmessage?.(event);
            this.dispatchEvent(event);
          }
          this.heartbeat = setInterval(() => {
            this.dispatchEvent(new Event("heartbeat"));
          }, 15e3);
        }, 0);
      }
      close() {
        this.readyState = 2;
        clearTimeout(this.timer);
        clearInterval(this.heartbeat);
      }
    };
    Object.assign(window.EventSource, { CONNECTING: 0, OPEN: 1, CLOSED: 2 });
    window.fetch = async function demoFetch(input, init = {}) {
      const requestUrl = typeof input === "string" || input instanceof URL ? String(input) : input.url;
      const url = new URL(requestUrl, location.href);
      const path = url.origin === location.origin ? canonicalPath(url) : null;
      if (!path) return originalFetch(input, init);
      const method = String(init.method || (input instanceof Request ? input.method : "GET")).toUpperCase();
      let body = init.body;
      if (body === void 0 && input instanceof Request && method !== "GET" && method !== "HEAD") body = await input.clone().text();
      if (typeof body === "string") {
        try {
          body = JSON.parse(body);
        } catch {
        }
      }
      requests.push({ path, method, at: Date.now() });
      if (requests.length > 300) requests.shift();
      if (init.signal?.aborted) throw new DOMException("操作已取消", "AbortError");
      try {
        return await handle(path, method, body || {});
      } catch (error) {
        return demoError(error instanceof Error ? error.message : "在线演示操作未完成。");
      }
    };
    async function downloadApiAnchor(anchor) {
      const url = new URL(anchor.href, location.href);
      const response2 = await window.fetch(url);
      if (!response2.ok) {
        const result = await response2.json().catch(() => ({}));
        window.alert(result.error || "请在桌面版中打开此成果。");
        return;
      }
      const disposition = response2.headers.get("Content-Disposition") || "";
      const name = /filename\*=UTF-8''([^;]+)/i.exec(disposition)?.[1];
      const blob = await response2.blob();
      const download = document.createElement("a");
      const objectUrl = URL.createObjectURL(blob);
      download.href = objectUrl;
      download.download = name ? decodeURIComponent(name) : anchor.download || "Clarity-demo";
      download.click();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1e3);
    }
    const nativeAnchorClick = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function demoAnchorClick() {
      const filename = generatedDownloads.get(this.href);
      if (filename) this.download = filename;
      const url = new URL(this.href, location.href);
      if (url.origin === location.origin && canonicalPath(url)) {
        void downloadApiAnchor(this);
        return;
      }
      return nativeAnchorClick.call(this);
    };
    document.addEventListener("click", (event) => {
      const anchor = event.target.closest?.("a[href]");
      if (!anchor) return;
      const filename = generatedDownloads.get(anchor.href);
      if (filename) anchor.download = filename;
      const url = new URL(anchor.href, location.href);
      const path = url.origin === location.origin ? canonicalPath(url) : null;
      if (!path) return;
      event.preventDefault();
      void downloadApiAnchor(anchor);
    }, true);
    window.addEventListener("unload", () => {
      for (const url of generatedDownloads.keys()) URL.revokeObjectURL(url);
    });
    return window.clarityDemo;
  })();
})();
