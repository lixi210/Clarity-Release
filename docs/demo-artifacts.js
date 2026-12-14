/* Actual delivered-file and isolated-preview transport for Clarity's own UI. */
(() => {
  "use strict";

  const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: {"Content-Type": "application/json; charset=utf-8"},
  });
  const htmlResource = "res_d46a19f18e714d8f8430ec5b6c4ad1f5";
  const zipResource = "res_2043209cd8de43138ddd36027376633f";
  const previewAsset = "./artifacts/light-todo-preview.html";

  function resourceFor(id) {
    return window.clarityDemo.fixtureBody(`/api/resources/${id}`)?.resource;
  }

  function contentRecord(id, path) {
    return window.clarityDemo.fixtureRecord(path) ||
      window.clarityDemo.fixtureRecord(`/api/resources/${id}/content`);
  }

  async function fileResponse(id, path, download) {
    const resource = resourceFor(id);
    const record = contentRecord(id, path);
    if (!resource || !record?.asset) return undefined;
    const url = new URL(record.asset, document.baseURI);
    const allowed = new URL("./artifacts/", document.baseURI);
    if (url.origin !== location.origin || !url.pathname.startsWith(allowed.pathname)) {
      return json({error: "演示成果地址无效"}, 400);
    }
    const response = await window.clarityDemo.originalFetch(url);
    if (!response.ok) return json({error: "演示成果暂时无法读取"}, 404);
    const headers = new Headers(record.headers || {});
    headers.set("Content-Type", resource.media_type || "application/octet-stream");
    if (download) {
      const name = resource.metadata?.filename || resource.title;
      headers.set("Content-Disposition", `attachment; filename*=UTF-8''${encodeURIComponent(name)}`);
    }
    return new Response(await response.arrayBuffer(), {status: 200, headers});
  }

  window.clarityDemoHandleArtifact = async (path, method, body) => {
    const pathname = path.split("?")[0];
    if (pathname === "/api/artifacts/local" && method === "GET") {
      const query = new URL(path, location.origin).searchParams;
      const resource = resourceFor(query.get("resource_id"));
      if (!resource) return undefined;
      return json({
        available: false,
        materializable: false,
        filename: resource.metadata?.filename || resource.title,
        bytes: resource.size,
        can_open: false,
        can_reveal: false,
        can_open_in_app: resource.resource_id === htmlResource,
      });
    }
    let match = pathname.match(/^\/api\/resources\/([^/]+)\/(content|download)$/);
    if (match && (method === "GET" || method === "HEAD")) {
      return fileResponse(match[1], path, match[2] === "download");
    }
    match = pathname.match(/^\/api\/resources\/([^/]+)\/preview$/);
    if (match && method === "POST" && match[1] === htmlResource) {
      const resource = resourceFor(match[1]);
      if (!resource) return json({error: "演示成果不存在"}, 404);
      if (body.revision && Number(body.revision) !== resource.revision) {
        return json({error: "演示成果版本不存在"}, 404);
      }
      const url = new URL(previewAsset, document.baseURI);
      return json({
        content_kind: "file",
        media_type: resource.media_type,
        preview_url: url.pathname,
        resource_id: resource.resource_id,
        revision: resource.revision,
        title: resource.title,
      });
    }
    if (pathname === "/api/artifacts/open" && method === "POST") {
      const resource = resourceFor(body.resource_id);
      if (!resource) return undefined;
      if (body.revision && Number(body.revision) !== resource.revision) {
        return json({error: "演示成果版本不存在"}, 404);
      }
      if (resource.resource_id === htmlResource) return json({resource});
      if (resource.resource_id === zipResource) return json({
        download_only: true,
        message: "此格式暂不提供直接打开，可保存后用对应软件查看。",
        name: resource.metadata?.filename || resource.title,
      });
    }
  };
})();
