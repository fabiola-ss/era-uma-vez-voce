// Service worker do Era Uma Vez Você.
// Guarda os arquivos fixos (ícones, fontes, scripts) para o app abrir rápido.
// Páginas e dados sempre vêm da internet primeiro, para nunca mostrar história desatualizada.

const CACHE = "era-uma-vez-v1";

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const fixo = url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/");
  if (fixo) {
    event.respondWith(
      caches.match(request).then(
        (salvo) =>
          salvo ||
          fetch(request).then((resposta) => {
            const copia = resposta.clone();
            caches.open(CACHE).then((c) => c.put(request, copia));
            return resposta;
          }),
      ),
    );
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(
        () =>
          new Response(
            '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#121638;color:#eeeaff;font-family:system-ui;text-align:center;padding:24px"><div><h1 style="font-size:24px">Sem internet agora</h1><p>Confira a conexão e tente de novo.</p></div>',
            { headers: { "Content-Type": "text/html; charset=utf-8" } },
          ),
      ),
    );
  }
});
