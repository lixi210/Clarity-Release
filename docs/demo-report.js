/* Static transport for Clarity's actual embedded DOCX editor. */
(() => {
  const sessions = new Map();
  const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status, headers: {'Content-Type':'application/json; charset=utf-8'}
  });
  async function sessionForReport(reportId) {
    if (sessions.has(reportId)) return sessions.get(reportId);
    const demo = window.clarityDemo;
    const descriptor = structuredClone(demo.fixtureBody('/api/reports/' + reportId + '/editor-session','POST'));
    if (!descriptor?.demo_document) return null;
    const response = await demo.originalFetch(new URL(descriptor.demo_document, document.baseURI));
    if (!response.ok) throw new Error('演示报告文件加载失败');
    const entry = {descriptor, bytes:new Uint8Array(await response.arrayBuffer())};
    sessions.set(reportId, entry);
    return entry;
  }
  async function sessionById(sessionId) {
    for (const report of window.clarityDemo.state.reports || []) {
      const entry = await sessionForReport(report.id);
      if (entry?.descriptor.session_id === sessionId) return entry;
    }
  }
  window.clarityDemoHandleReport = async (path, method, body) => {
    const pathname = path.split('?')[0];
    const detailMatch = pathname.match(/^\/api\/reports\/([^/]+)$/);
    if (detailMatch && method === 'GET' && sessions.has(detailMatch[1])) {
      const entry = sessions.get(detailMatch[1]);
      const detail = structuredClone(window.clarityDemo.fixtureBody(pathname));
      detail.report.body.revision = entry.descriptor.revision;
      return json(detail);
    }
    let match = pathname.match(/^\/api\/reports\/([^/]+)\/(editor-session|native-session)$/);
    if (match && method === 'POST') {
      const entry = await sessionForReport(match[1]);
      return entry ? json(entry.descriptor) : undefined;
    }
    match = pathname.match(/^\/api\/report-editor-sessions\/([^/]+)\/(document|save|status|close)$/);
    if (match) {
      const entry = await sessionById(match[1]);
      if (!entry) return json({error:'演示报告会话不存在'},404);
      const descriptor = entry.descriptor;
      if (match[2] === 'document') return new Response(entry.bytes.slice(), {headers:{
        'Content-Type':'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition':`attachment; filename*=UTF-8''${encodeURIComponent(descriptor.title + '.docx')}`
      }});
      if (match[2] === 'save') {
        const file = body instanceof FormData ? body.get('document') : null;
        if (!(file instanceof Blob)) return json({error:'缺少编辑后的文档'},400);
        if (Number(body.get('revision')) !== descriptor.revision || body.get('expected_sha256') !== descriptor.sha256)
          return json({error:'文档版本已变化，请重新打开'},409);
        entry.bytes = new Uint8Array(await file.arrayBuffer());
        descriptor.sha256 = [...new Uint8Array(await crypto.subtle.digest('SHA-256',entry.bytes))]
          .map(value=>value.toString(16).padStart(2,'0')).join('');
        descriptor.revision += 1;
        const report = structuredClone(window.clarityDemo.fixtureBody('/api/reports/' + descriptor.report_id).report);
        report.body.revision = descriptor.revision;
        return json({report,revision:descriptor.revision,sha256:descriptor.sha256,
          session_id:descriptor.session_id,state:'open',unchanged:false});
      }
      return json({...descriptor,closed:match[2] === 'close'});
    }
    match = pathname.match(/^\/api\/reports\/([^/]+)\/export$/);
    if (match && method === 'POST') {
      const format = body?.format || 'docx';
      if (format !== 'docx') return json({error:'在线演示可导出编辑后的 DOCX，其他格式请在桌面版使用。'},422);
      const entry = await sessionForReport(match[1]);
      if (!entry) return json({error:'报告不存在'},404);
      const url = entry.descriptor.document_url;
      return json({url,download_url:url,name:entry.descriptor.title + '.docx',
        path:entry.descriptor.title + '.docx',format:'docx'});
    }
  };
})();
