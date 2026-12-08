import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface RedirectRule {
  from: string;
  to: string;
  status: number;
}

function loadRedirects(filePath: string): RedirectRule[] {
  if (!fs.existsSync(filePath)) return [];
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  const rules: RedirectRule[] = [];
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const parts = line.split(/\s+/);
    if (parts.length >= 2) {
      const from = parts[0];
      const to = parts[1];
      const parsedStatus = Number(parts[2]);
      const status = parsedStatus === 301 || parsedStatus === 302 ? parsedStatus : 301;
      rules.push({ from, to, status });
    }
  }
  return rules;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const HOST = '0.0.0.0';
  const isProduction = process.env.NODE_ENV === 'production';

  const redirectsPath = fs.existsSync(path.join(__dirname, 'public', '_redirects'))
    ? path.join(__dirname, 'public', '_redirects')
    : path.join(__dirname, '_redirects');
  const redirects = loadRedirects(redirectsPath);
  for (const rule of redirects) {
    app.get(rule.from, (_req: Request, res: Response) => {
      res.redirect(rule.status, rule.to);
    });
  }

  const staticDocPages = ['doc', 'terms', 'service'] as const;
  for (const page of staticDocPages) {
    app.get(`/${page}`, (_req: Request, res: Response) => {
      const targetDir = isProduction ? path.join(__dirname, 'dist') : path.join(__dirname, 'public');
      res.sendFile(path.join(targetDir, `${page}.html`));
    });
  }

  app.use((req: Request, res: Response, next: NextFunction) => {
    if (/^\/(server\.(ts|js)|package(-lock)?\.json|(public\/)?_redirects|tsconfig\.json|vite\.config\.ts)$/i.test(req.path)) {
      res.status(404).end();
      return;
    }
    next();
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir, { dotfiles: 'ignore' }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Stable Night Vite server running at http://${HOST}:${PORT}`);
  });
}

startServer();
