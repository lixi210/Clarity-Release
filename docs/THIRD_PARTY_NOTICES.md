# 第三方依赖许可

澄析的业务代码与界面独立实现，使用通用开源依赖。分发时须保留随依赖提供的 LICENSE、NOTICE、版权与归属文件。此文件不代替各依赖的完整许可证，也不改变其条款。

上下文估算使用 OpenAI 的 [tiktoken](https://github.com/openai/tiktoken) 和 [cl100k_base 词表](https://openaipublic.blob.core.windows.net/encodings/cl100k_base.tiktoken)。随包词表按原始编号保存为 Base64 数组，分词规则来自 tiktoken 0.14.0。原始词表 SHA-256 为 `223921b76ee99bde995b7ff738513eef100fb51d18c93597a113bcffe865b2a7`。

前端包含 React、TypeScript、Vite、Vega、Vega-Lite、ECharts、ECharts GL、flint-chart、TipTap、Lucide、DOMPurify 等。后端包含 Flask、Pandas、DuckDB、NumPy、PyArrow、OpenPyXL、python-docx、ReportLab、pypdfium2、vl-convert-python 及数据库连接库。当前任务环境使用随包提供的 Windows Python、Node、Git 和按需启动的 Chromium，不携带或启动 QEMU、Docker 客体或 WSL 引导。组件由清单固定版本与 SHA-256。Windows 宿主使用 Microsoft WebView2 SDK；WebView2 Runtime 及其引导程序遵循微软随附条款。

锁定的直接及间接依赖见 package-lock.json、requirements.txt 和成品中各包元数据。成品 licenses/index.json 列出包内许可证文件的位置。模型权重、外部推理引擎与云服务不随本程序提供，使用者需遵守自行选用产品的许可和服务条款。

原生编译版包含 Nuitka 的编译支持代码，完整 LICENSE、LICENSE-RUNTIME 与 NOTICE 保存在 `licenses/Nuitka`。构建器使用的 MinGW64、Nuitka 和 Inno Setup 版本及官方来源分别记录于 `scripts` 下的保护构建与安装工具锁文件；完整构建工具不进入安装包。Clarity 自研代码的原生编译不会改变所用第三方代码的许可。

发行版的自研 Windows 桌面和服务宿主使用 Obfuscar 2.2.50（MIT）进行保守混淆。工具仅用于构建，工具包不随安装包分发；上游许可保存在 `licenses/Obfuscar/LICENSE.txt`。构建版本、官方来源、包和工具文件摘要固定在 `scripts/managed-protection.lock.json`。公共 COM 接口、原生系统调用和序列化属性契约保留，混淆不作为密钥存储方式。

智能体浏览器工具随包提供 Chromium Headless Shell 151.0.7922.34，使用现有 CDP 工具连接，不调用用户安装的 Edge 或 Chrome。官方归档来源、版本和 SHA-256 见 `scripts/browser-component.lock.json`；上游完整版权及第三方许可保留在 `runtime/browser/chrome-headless-shell-win64/LICENSE.headless_shell`。Chromium 的 BSD 许可允许二进制分发，相关第三方组件仍遵守各自条款。来源：https://playwright.dev/docs/browsers 与 https://github.com/chromium/chromium/blob/main/LICENSE 。


## Document layout

The independent report-editor development uses the pinned `@docx-editor.dev/core` 2.42.1 and `@docx-editor.dev/i18n` 2.42.1 packages, licensed under Apache-2.0. No `@docx-editor.dev/pro`, `editor-api`, `docx-to-pdf`, or `telemetry` package is included by this dependency closure. The upstream repository excludes those separately licensed packages from its Apache-2.0 grant; availability of the free core does not grant rights to the excluded packages. Upstream: https://github.com/eigenpal/docx-editor/tree/a104b4a547e553c79d88cc005ac119f257b0b3bc .

The core and i18n LICENSE texts, the core's THIRD_PARTY_NOTICES.md, and its complete licenses directory are retained under `licenses/javascript/node_modules/@docx-editor.dev/` in packaged builds. The core's prebuilt assets include HarfBuzz shaping code (Old MIT), Material Symbols path data (Apache-2.0, Google LLC), and ECMA-376-derived standard tables under Ecma International's included Copyright License and Disclaimer. These terms are supplied in `licenses/HarfBuzz-COPYING.txt`, `licenses/MaterialSymbols-NOTICE.md`, and `licenses/ECMA-376.md` within the copied package directory.

Runtime dependencies include bidi-js, emf-converter, fast-xml-parser and its parsing dependencies, fflate, harfbuzzjs, ProseMirror packages, orderedmap, w3c-keyname, utif2 and pako. Their own license and copyright notices remain applicable and are retained with the packaged dependency notices; the main package's Apache-2.0 license does not replace them. The actual versions and archive integrity values are fixed by package-lock.json. The Nodable entity-parser notice and pako's additional zlib notice are reproduced below because the published dependency package does not place all relevant notices in a root LICENSE file.

Clarity's own report controls, revision transport, tool integration and task logic are separate application code. Existing 0.5.3 release artifacts still use the earlier Microsoft Word integration; development of an independent editor is not evidence that those earlier artifacts have changed. Word proprietary source and binaries are not redistributed. Neither the retired LibreOffice evaluation payload nor a virtual machine is shipped by the current independent-editor route. Fonts read from a user's system are not redistributed; any separately packaged fonts require their own license notices.

### @nodable/entities 3.1.0 — MIT

The npm-published version identifies commit `ac48e7ea591da372be023a481875c747535812b3` of https://github.com/nodable/val-parsers . Its MIT license is reproduced from https://raw.githubusercontent.com/nodable/val-parsers/ac48e7ea591da372be023a481875c747535812b3/LICENSE .

MIT License

Copyright (c) 2026 Nodable

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

### pako 1.0.11 — additional zlib notice

The MIT license from `node_modules/pako/LICENSE` is retained separately. The zlib-derived sources also carry the following notice, reproduced from `lib/zlib/deflate.js` in the installed 1.0.11 package:

(C) 1995-2013 Jean-loup Gailly and Mark Adler
(C) 2014-2017 Vitaly Puzrin and Andrey Tupitsin

This software is provided 'as-is', without any express or implied
warranty. In no event will the authors be held liable for any damages
arising from the use of this software.

Permission is granted to anyone to use this software for any purpose,
including commercial applications, and to alter it and redistribute it
freely, subject to the following restrictions:

1. The origin of this software must not be misrepresented; you must not
   claim that you wrote the original software. If you use this software
   in a product, an acknowledgment in the product documentation would be
   appreciated but is not required.
2. Altered source versions must be plainly marked as such, and must not be
   misrepresented as being the original software.
3. This notice may not be removed or altered from any source distribution.

## Microsoft WebView2 SDK

The SDK's redistributable libraries retain the following upstream license from
the pinned SDK package (`runtime/desktop-sdk/LICENSE.txt`). The WebView2 Runtime
and its Microsoft bootstrapper retain their own accompanying terms.

Copyright (C) Microsoft Corporation. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are
met:

   * Redistributions of source code must retain the above copyright
notice, this list of conditions and the following disclaimer.
   * Redistributions in binary form must reproduce the above
copyright notice, this list of conditions and the following disclaimer
in the documentation and/or other materials provided with the
distribution.
   * The name of Microsoft Corporation, or the names of its contributors
may not be used to endorse or promote products derived from this
software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
"AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

## Windows 开发测试组件

完整开发目录和本机任务运行组件包含 MinGit 2.56.1（GPL-2.0）和锁定的 Ruff 0.17.4（MIT）。MinGit 的原许可和其他组件声明位于 `runtime/development/git/LICENSE.txt` 及归档中的许可文件，来源为 https://github.com/git-for-windows/git/releases/tag/v2.56.1.windows.1 ，对应源代码见该版本的 Source code 链接；Ruff 的许可随 Windows Python 内的 dist-info 保留。下载包以官方 SHA-256 固定，准备脚本为 `scripts/prepare_development_tools.py`。当前任务使用随包本机工具，保留任务权限和进程归属检查。




## Retired task environments

Historical QEMU, Linux/Docker and Word integration descriptions are kept in migration records and prior delivery receipts. They do not authorize bundling those retired assets into a current native-task or independent-editor package. User-owned historical writable virtual disks are preserved as user data, not collected into release archives. Remaining protocol libraries, if present in the actual Python dependency closure, retain their own distribution license metadata; optional remote-execution and credential-auditing examples are excluded by `scripts/runtime_security.py`.

## 可视化文稿的直接引入源码与技能

2026-12-06 先锋源码内测增加以下直接复制内容。每份 `upstream.json` 记录实际复制的固定提交和文件列表，原始许可保留在对应目录。

- Deckium 的 `rules.ts`、`messages.ts`、相关类型与画布常量原始源码，MIT，Copyright (c) 2025 Deckium，并保留 Electron React Boilerplate 的原声明。来源为 https://github.com/sleipner42/Deckium ，文件位于 `server/vendor/deckium`。实际运行包由原规则与 Clarity 的薄数据适配层生成，供 PPT 按需版式检查使用。
- open-slide 的 `slide-authoring` 技能原文及其排版节选，MIT，Copyright (c) 2026 Yiwei Ho。来源为 https://github.com/open-slide/open-slide ，原件位于 `server/vendor/open-slide`，适配技能及许可位于 `server/builtin_skills/ppt-visual`。
- python-docx 的 Quickstart 和 Working with Styles 原文，MIT，Copyright (c) 2013 Steve Canny。来源为 https://github.com/python-openxml/python-docx ，原件位于 `server/vendor/python-docx`，可按需加载的制作资料与许可位于 `server/builtin_skills/word-visual`。随包 python-docx 库继续保留其自身的安装元数据与许可。


## 本机代理与账号授权

源码内测随包 OpenAI Codex app-server 0.177.3（Apache-2.0），只作为本机 stdio 账号、额度和模型决策运行时。原始 LICENSE、NOTICE 及版本与摘要保存在 runtime/codex；来源为 https://github.com/openai/codex/tree/rust-v0.177.3 。应用使用独立账号目录及官方凭据存储，不读取用户其他应用的登录资料，不运行反向代理监听。正式商用或托管分发仍须遵守官方账号接入规则，不能把本机源码内测当作商用接入授权。

本机代理使用 PySocks 1.7.1（BSD）；OAuth 身份令牌验证使用 PyJWT 2.14.0（MIT）及 cryptography 50.0.1（Apache-2.0 / BSD-3-Clause），跨进程刷新互斥使用 filelock 4.0.0（MIT）。版本固定在 requirements.txt 与 requirements-runtime.lock；发行依赖复制流程保留各依赖的原始安装元数据和许可文件。本实现没有引入 Cockpit Tools 源码，也不启动其反向代理服务。

## 应用内框选的浏览器兼容组件

html-to-image 1.11.13 采用MIT许可，仅在浏览器缺少桌面宿主的应用内画面捕获接口时按需加载，用于把用户框选的应用DOM渲染为图片。依赖版本与发行摘要固定在package-lock.json。原始许可如下。

MIT License

Copyright (c) 2017-2025 W.Y.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.



## PyAV 19.1.0

Clarity uses [PyAV 19.1.0](https://github.com/PyAV-Org/PyAV/tree/v19.1.0) for local media decoding. The Windows installer links this module to the separate, replaceable FFmpeg n9.1-34-g0cad0744d7 shared libraries from [BtbN](https://github.com/BtbN/FFmpeg-Builds/releases/tag/autobuild-2026-12-14-12-45). The dependency names in the staged PyAV extension were adjusted with delvewheel 1.13.4. The wheel's original codec DLL set is not distributed with the installer.

FFmpeg is copyright the FFmpeg developers and is supplied under LGPL v3 or later. See licenses/ffmpeg for library configuration and license texts. Compatible DLLs may be substituted in runtime/python/Lib/site-packages/av.libs. Modification of these libraries and reverse engineering for debugging such changes are permitted. No warranty is provided. The [corresponding sources and build files](https://github.com/lixi210/Clarity-Release/releases/download/v0.6.19/Clarity-media-sources.zip) accompany this release. See [FFmpeg licensing](https://ffmpeg.org/legal.html). The following license applies to PyAV.

```
Copyright retained by original committers. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:
    * Redistributions of source code must retain the above copyright
      notice, this list of conditions and the following disclaimer.
    * Redistributions in binary form must reproduce the above copyright
      notice, this list of conditions and the following disclaimer in the
      documentation and/or other materials provided with the distribution.
    * Neither the name of the project nor the names of its contributors may be
      used to endorse or promote products derived from this software without
      specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDERS BE LIABLE FOR ANY DIRECT,
INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING,
BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY
OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE,
EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

```
