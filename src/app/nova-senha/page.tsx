"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabaseNavegador } from "@/lib/supabase/cliente";
import { Logo } from "@/components/Logo";

/**
 * Aberta pelo link do e-mail "Esqueci minha senha".
 * O link traz um código que o Supabase troca por uma sessão; aí a pessoa define a senha nova.
 */
export default function NovaSenha() {
  const router = useRouter();
  const [pronto, setPronto] = useState<boolean | null>(null);
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    const supabase = supabaseNavegador();
    const codigo = new URLSearchParams(window.location.search).get("code");
    const verificar = codigo
      ? supabase.auth.exchangeCodeForSession(codigo).then(({ error }) => !error)
      : supabase.auth.getSession().then(({ data }) => !!data.session);
    verificar.then(setPronto).catch(() => setPronto(false));
  }, []);

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    if (senha.length < 8) return setErro("A senha precisa ter pelo menos 8 caracteres.");
    setCarregando(true);
    const { error } = await supabaseNavegador().auth.updateUser({ password: senha });
    setCarregando(false);
    if (error) return setErro("Não conseguimos salvar. Tente uma senha diferente, com letras e números.");
    router.replace("/");
    router.refresh();
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <Logo tamanho={48} />
      {pronto === null && <p className="mt-6 text-suave">Abrindo...</p>}
      {pronto === false && (
        <div className="mt-6">
          <h1 className="text-3xl font-extrabold">Link vencido</h1>
          <p className="mt-2 text-suave">Esse link já foi usado ou expirou. Peça um novo na tela de entrar.</p>
          <a href="/entrar" className="mt-6 flex h-14 items-center justify-center rounded-full bg-destaque text-lg font-extrabold text-sobre-destaque">
            Ir para entrar
          </a>
        </div>
      )}
      {pronto && (
        <form onSubmit={salvar} noValidate className="mt-6 flex flex-1 flex-col">
          <h1 className="text-3xl font-extrabold">Crie sua senha nova</h1>
          <label htmlFor="senha" className="mt-6 font-bold">
            Senha nova
          </label>
          <input
            id="senha"
            type="password"
            autoComplete="new-password"
            value={senha}
            onChange={(e) => {
              setSenha(e.target.value);
              setErro("");
            }}
            placeholder="Pelo menos 8 caracteres"
            className="mt-2 h-14 w-full rounded-2xl border-2 border-tinta/15 bg-superficie px-4 text-lg outline-none placeholder:text-suave/70 focus:border-destaque"
          />
          {erro && (
            <p role="alert" className="mt-3 font-semibold text-destaque">
              {erro}
            </p>
          )}
          <button
            type="submit"
            disabled={carregando}
            className="mt-auto h-14 w-full rounded-full bg-destaque text-lg font-extrabold text-sobre-destaque disabled:opacity-60"
          >
            {carregando ? "Salvando..." : "Salvar e entrar"}
          </button>
        </form>
      )}
    </main>
  );
}
