import fs from 'node:fs';
import path from 'node:path';
import { getBoardsCatalog } from './data/boards';
import { BOARD_MAP_CSS } from './web/styles';
import { BOARD_MAP_HTML_BODY } from './web/template';

export function resolveProjectRoot(): string {
  let dir = __dirname;
  for (let i = 0; i < 6; i++) {
    if (fs.existsSync(path.join(dir, 'package.json'))) {
      return dir;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return path.resolve(__dirname, '../..');
}

export function build404Html(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Board Map — Page Not Found</title>
  <style>
    :root { color-scheme: dark; }
    body {
      margin: 0;
      min-height: 100vh;
      background-color: #05080e;
      background-image:
        linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
      background-size: 28px 28px;
      color: #f1f5f9;
      font-family: 'Segoe UI', Inter, system-ui, -apple-system, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .box {
      max-width: 440px;
      width: 100%;
      background: #0c111b;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-top: 3px solid #10b981;
      border-radius: 14px;
      padding: 28px 24px;
      text-align: center;
      box-shadow: 0 18px 40px -16px rgba(0, 0, 0, 0.9);
    }
    h1 {
      margin: 0 0 10px;
      font-size: 1.2rem;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    p {
      margin: 0 0 20px;
      color: #94a3b8;
      font-size: 0.92rem;
      line-height: 1.5;
    }
    a {
      display: inline-block;
      background: #141a27;
      color: #f1f5f9;
      border: 1px solid rgba(16, 185, 129, 0.4);
      text-decoration: none;
      font-weight: 600;
      font-size: 0.85rem;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      padding: 11px 20px;
      border-radius: 9px;
    }
    a:hover {
      background: linear-gradient(135deg, #059669, #0284c7);
      border-color: #38bdf8;
      color: #ffffff;
    }
  </style>
</head>
<body>
  <main class="box">
    <h1>Page Not Found</h1>
    <p>This route does not exist. Return directly to Board Map to explore motherboard circuits and components.</p>
    <a id="back-link" href="./">Back to Board Map</a>
  </main>
  <script>
    (function () {
      const link = document.getElementById('back-link');
      if (!link) return;
      if (window.location.hostname.endsWith('.github.io')) {
        const segs = window.location.pathname.split('/').filter(Boolean);
        link.href = segs.length > 0 ? '/' + segs[0] + '/' : '/';
      } else {
        link.href = '/';
      }
    })();
  </script>
</body>
</html>
`;
}

export function buildBoardMapParts(rootDir = resolveProjectRoot()): {
  css: string;
  body: string;
  boardsJs: string;
  appJs: string;
} {
  const webJsPath = path.join(rootDir, 'dist', 'web', 'web', 'main.js');
  if (!fs.existsSync(webJsPath)) {
    throw new Error(`Compiled TypeScript web bundle not found at ${webJsPath}. Run tsc -p tsconfig.web.json first.`);
  }
  const compiledAppJs = fs
    .readFileSync(webJsPath, 'utf-8')
    .replace(/^\s*export\s*\{\s*\};?\s*$/gm, '')
    .replace(/<\/script/gi, '<\\/script');
  const boardsJson = JSON.stringify(getBoardsCatalog()).replace(/<\//g, '<\\/');

  return {
    css: BOARD_MAP_CSS,
    body: BOARD_MAP_HTML_BODY,
    boardsJs: `window.__BOARDS__ = ${boardsJson};\n`,
    appJs: `${compiledAppJs}\n`,
  };
}

export function buildBoardMapHtml(rootDir = resolveProjectRoot()): string {
  const parts = buildBoardMapParts(rootDir);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Dynamic PCB — beauty of Hardware</title>
  <style>
${parts.css}
  </style>
</head>
<body>
${parts.body}
  <script>
${parts.boardsJs}
  </script>
  <script>
${parts.appJs}
  </script>
</body>
</html>
`;
}

export function buildModularIndexHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Dynamic PCB — beauty of Hardware</title>
  <link rel="stylesheet" href="./assets/styles.css" />
</head>
<body>
${BOARD_MAP_HTML_BODY}
  <script src="./assets/boards.js"></script>
  <script src="./assets/app.js"></script>
</body>
</html>
`;
}

export function saveStaticPages(rootDir = resolveProjectRoot()): string {
  const parts = buildBoardMapParts(rootDir);
  const assetsDir = path.join(rootDir, 'assets');
  fs.mkdirSync(assetsDir, { recursive: true });
  fs.writeFileSync(path.join(assetsDir, 'styles.css'), parts.css, 'utf-8');
  fs.writeFileSync(path.join(assetsDir, 'boards.js'), parts.boardsJs, 'utf-8');
  fs.writeFileSync(path.join(assetsDir, 'app.js'), parts.appJs, 'utf-8');

  const indexPath = path.join(rootDir, 'index.html');
  fs.writeFileSync(indexPath, buildModularIndexHtml(), 'utf-8');
  fs.writeFileSync(path.join(rootDir, '404.html'), build404Html(), 'utf-8');
  return indexPath;
}

if (require.main === module) {
  const out = saveStaticPages();
  console.log(`Built standalone Board Map HTML at ${out}`);
}
