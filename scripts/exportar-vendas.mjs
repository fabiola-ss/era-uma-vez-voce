// Gera a página de vendas como site estático em docs/, para o GitHub Pages.
// Uso: npm run build && npx next start -p 3100 (em outro terminal) && node scripts/exportar-vendas.mjs
// O app continua na Vercel; os links "Entrar" e "história de exemplo" apontam para ele.

import { mkdir, rm, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";

const ORIGEM = process.env.ORIGEM || "http://localhost:3100";
const APP = (process.env.APP_URL || "https://era-uma-vez-voce.vercel.app").replace(/\/$/, "");
const SAIDA = "docs";

async function baixar(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r;
}

await rm(SAIDA, { recursive: true, force: true });
await mkdir(path.join(SAIDA, "assets"), { recursive: true });

let html = await (await baixar(`${ORIGEM}/vendas`)).text();

// Sem JavaScript: a página é toda estática (as dúvidas abrem com <details>).
html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
html = html.replace(/<link[^>]+rel="(?:preload|modulepreload)"[^>]+as="script"[^>]*\/?>/g, "");
html = html.replace(/<link[^>]+rel="manifest"[^>]*\/?>/g, "");

// CSS e fontes: copia para assets/ e troca os caminhos.
const folhas = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"[^>]*\/?>/g)].map((m) => m[1]);
for (const href of new Set(folhas)) {
  let css = await (await baixar(ORIGEM + href)).text();
  for (const [, url] of css.matchAll(/url\((\/_next\/static\/media\/[^)]+)\)/g)) {
    const nome = path.basename(url);
    await writeFile(path.join(SAIDA, "assets", nome), Buffer.from(await (await baixar(ORIGEM + url)).arrayBuffer()));
    css = css.replaceAll(url, nome);
  }
  const nome = path.basename(href);
  await writeFile(path.join(SAIDA, "assets", nome), css);
  html = html.replaceAll(href, `assets/${nome}`);
}
// Fontes pré-carregadas pelo Next.
html = html.replace(/<link[^>]+rel="preload"[^>]+as="font"[^>]*\/?>/g, "");

// Ícones da aba.
for (const icone of ["favicon-48.png", "apple-touch-icon.png"]) {
  await copyFile(path.join("public/icons", icone), path.join(SAIDA, "assets", icone));
}
html = html.replaceAll('"/icons/', '"assets/');

// Links: o início fica aqui; entrar e história de exemplo vão para o app.
html = html.replaceAll('href="/vendas"', 'href="./"');
html = html.replaceAll('href="/entrar"', `href="${APP}/entrar"`);
html = html.replaceAll('href="/historia/exemplo"', `href="${APP}/historia/exemplo"`);

// A página de vendas é clara: o fundo da página toda acompanha.
html = html.replace("</head>", "<style>html,body{background:#FBFAFF}</style></head>");

const sobrou = html.match(/(?:href|src)="\/(?!\/)[^"]*"/g);
if (sobrou) console.warn("Caminhos que ainda apontam para a raiz:", [...new Set(sobrou)]);

await writeFile(path.join(SAIDA, "index.html"), html);
await writeFile(path.join(SAIDA, ".nojekyll"), "");
console.log(`Pronto: ${SAIDA}/index.html (app em ${APP})`);
