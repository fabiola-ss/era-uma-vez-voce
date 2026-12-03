import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Páginas abertas sem login.
const PUBLICAS = ["/entrar", "/nova-senha", "/historia/exemplo", "/vendas"];

export async function middleware(request: NextRequest) {
  let resposta = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (lista) => {
          lista.forEach(({ name, value }) => request.cookies.set(name, value));
          resposta = NextResponse.next({ request });
          lista.forEach(({ name, value, options }) => resposta.cookies.set(name, value, options));
        },
      },
    },
  );

  // Renova a sessão e descobre quem está usando.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const caminho = request.nextUrl.pathname;
  const publica = PUBLICAS.some((p) => caminho === p || caminho.startsWith(`${p}/`));

  if (!user && caminho.startsWith("/api/")) {
    return NextResponse.json({ erro: "Entre de novo na sua conta." }, { status: 401 });
  }
  // Quem ainda não é cliente e abre o endereço principal vê a página de vendas.
  if (!user && caminho === "/") {
    const url = request.nextUrl.clone();
    url.pathname = "/vendas";
    return NextResponse.rewrite(url);
  }
  if (!user && !publica) {
    const url = request.nextUrl.clone();
    url.pathname = "/entrar";
    url.search = "";
    return NextResponse.redirect(url);
  }
  if (user && caminho === "/entrar") {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url);
  }
  return resposta;
}

export const config = {
  runtime: "nodejs",
  // Não passa pelo login: arquivos fixos, ícones, manifest e service worker.
  matcher: ["/((?!_next/static|_next/image|icons/|manifest.webmanifest|sw.js|favicon.ico).*)"],
};
