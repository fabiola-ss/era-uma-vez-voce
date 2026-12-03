"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabaseNavegador } from "@/lib/supabase/cliente";
import { Cena } from "./Cena";
import { Logo } from "./Logo";

type Modo = "entrar" | "criar" | "esqueci";

const SENHA_MINIMA = 8;

function traduzirErro(mensagem: string, status?: number) {
  const m = mensagem.toLowerCase();
  if (m.includes("invalid login credentials")) return "E-mail ou senha incorretos.";
  if (m.includes("already registered") || m.includes("already been registered"))
    return "Esse e-mail já tem conta. Toque em Entrar e use sua senha.";
  if (m.includes("email not confirmed")) return "Falta confirmar o e-mail. Procure a mensagem na sua caixa de entrada.";
  if (m.includes("password")) return `A senha precisa ter pelo menos ${SENHA_MINIMA} caracteres, com letras e números.`;
  if (status === 429 || m.includes("rate limit")) return "Muitas tentativas. Espere um minutinho e tente de novo.";
  return "Algo deu errado. Confira a internet e tente de novo.";
}

const estiloInput =
  "mt-2 h-14 w-full rounded-2xl border-2 border-tinta/15 bg-superficie px-4 text-lg outline-none placeholder:text-suave/70 focus:border-destaque";

export function Entrar() {
  const router = useRouter();
  const [modo, setModo] = useState<Modo>("entrar");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [repetir, setRepetir] = useState("");
  const [verSenha, setVerSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");

  function trocarModo(novo: Modo) {
    setModo(novo);
    setErro("");
    setAviso("");
    setSenha("");
    setRepetir("");
  }

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setAviso("");
    const limpo = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(limpo)) return setErro("Confira o e-mail: parece que falta alguma coisa.");

    const supabase = supabaseNavegador();

    if (modo === "esqueci") {
      setCarregando(true);
      const { error } = await supabase.auth.resetPasswordForEmail(limpo, {
        redirectTo: `${window.location.origin}/nova-senha`,
      });
      setCarregando(false);
      if (error) return setErro(traduzirErro(error.message, error.status));
      return setAviso("Se esse e-mail tiver conta, enviamos um link para criar uma senha nova. Olhe também o spam.");
    }

    if (senha.length < SENHA_MINIMA) return setErro(`A senha precisa ter pelo menos ${SENHA_MINIMA} caracteres.`);

    if (modo === "criar") {
      if (senha !== repetir) return setErro("As duas senhas estão diferentes. Digite de novo.");
      setCarregando(true);
      const { data, error } = await supabase.auth.signUp({ email: limpo, password: senha });
      setCarregando(false);
      if (error) return setErro(traduzirErro(error.message, error.status));
      // Sem sessão: o Supabase está pedindo confirmação por e-mail.
      if (!data.session) return setAviso("Conta criada! Confirme pelo link que enviamos ao seu e-mail e depois entre.");
    } else {
      setCarregando(true);
      const { error } = await supabase.auth.signInWithPassword({ email: limpo, password: senha });
      setCarregando(false);
      if (error) return setErro(traduzirErro(error.message, error.status));
    }

    router.replace("/");
    router.refresh();
  }

  const titulos: Record<Modo, { h: string; p: string; botao: string }> = {
    entrar: { h: "Que bom ver você de novo", p: "Entre para ler a história de hoje.", botao: "Entrar" },
    criar: { h: "Histórias em que seu filho é o herói", p: "Crie sua conta da família. Leva menos de um minuto.", botao: "Criar conta" },
    esqueci: { h: "Esqueceu a senha?", p: "Digite seu e-mail e enviamos um link para criar uma nova.", botao: "Enviar link" },
  };
  const t = titulos[modo];

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div className="h-40 overflow-hidden rounded-[28px]">
        <Cena semente={3} />
      </div>

      <div className="mt-5 flex items-center gap-3">
        <Logo tamanho={44} />
        <p className="font-titulo text-2xl font-extrabold leading-none">Era Uma Vez Você</p>
      </div>

      {modo !== "esqueci" && (
        <div className="mt-5 grid grid-cols-2 rounded-full bg-superficie p-1" role="tablist" aria-label="Entrar ou criar conta">
          {(["entrar", "criar"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={modo === m}
              onClick={() => trocarModo(m)}
              className={`h-11 rounded-full font-bold transition-colors ${
                modo === m ? "bg-destaque text-sobre-destaque" : "text-suave"
              }`}
            >
              {m === "entrar" ? "Entrar" : "Criar conta"}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={enviar} noValidate className="mt-5 flex flex-1 flex-col">
        <h1 className="text-[1.75rem] font-extrabold">{t.h}</h1>
        <p className="mt-1 text-suave">{t.p}</p>

        <label htmlFor="email" className="mt-5 font-bold">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErro("");
          }}
          placeholder="voce@email.com"
          className={estiloInput}
        />

        {modo !== "esqueci" && (
          <>
            <div className="mt-4 flex items-end justify-between">
              <label htmlFor="senha" className="font-bold">
                Senha
              </label>
              <button type="button" onClick={() => setVerSenha((v) => !v)} className="-mb-2 h-11 px-2 text-sm font-semibold text-suave">
                {verSenha ? "Esconder" : "Mostrar"}
              </button>
            </div>
            <input
              id="senha"
              type={verSenha ? "text" : "password"}
              autoComplete={modo === "criar" ? "new-password" : "current-password"}
              value={senha}
              onChange={(e) => {
                setSenha(e.target.value);
                setErro("");
              }}
              placeholder={modo === "criar" ? `Pelo menos ${SENHA_MINIMA} caracteres` : "Sua senha"}
              className={estiloInput}
            />
          </>
        )}

        {modo === "criar" && (
          <>
            <label htmlFor="repetir" className="mt-4 font-bold">
              Repita a senha
            </label>
            <input
              id="repetir"
              type={verSenha ? "text" : "password"}
              autoComplete="new-password"
              value={repetir}
              onChange={(e) => {
                setRepetir(e.target.value);
                setErro("");
              }}
              className={estiloInput}
            />
          </>
        )}

        {modo === "entrar" && (
          <button type="button" onClick={() => trocarModo("esqueci")} className="mt-1 h-11 self-start text-sm font-semibold text-suave underline underline-offset-4">
            Esqueci minha senha
          </button>
        )}

        {erro && (
          <p role="alert" className="mt-3 font-semibold text-destaque">
            {erro}
          </p>
        )}
        {aviso && (
          <p role="status" className="mt-3 rounded-2xl bg-superficie px-4 py-3 font-semibold">
            {aviso}
          </p>
        )}

        <div className="mt-auto pt-6">
          <button
            type="submit"
            disabled={carregando}
            className="h-14 w-full rounded-full bg-destaque text-lg font-extrabold text-sobre-destaque disabled:opacity-60"
          >
            {carregando ? "Aguarde..." : t.botao}
          </button>
          {modo === "esqueci" && (
            <button type="button" onClick={() => trocarModo("entrar")} className="mt-1 h-11 w-full font-semibold text-suave">
              Voltar para entrar
            </button>
          )}
        </div>
      </form>
    </main>
  );
}
