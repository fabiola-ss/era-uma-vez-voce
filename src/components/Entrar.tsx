"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabaseNavegador } from "@/lib/supabase/cliente";
import { Cena } from "./Cena";
import { Logo } from "./Logo";

/**
 * Login sem senha: a pessoa recebe um código por e-mail e digita aqui.
 * Usamos código (e não link) porque, no iPhone, o link abriria no Safari
 * e não dentro do app instalado na tela inicial.
 */
export function Entrar() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [codigo, setCodigo] = useState("");
  const [etapa, setEtapa] = useState<"email" | "codigo">("email");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  async function pedirCodigo(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    const limpo = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(limpo)) return setErro("Confira o e-mail: parece que falta alguma coisa.");
    setCarregando(true);
    const { error } = await supabaseNavegador().auth.signInWithOtp({
      email: limpo,
      options: { shouldCreateUser: true },
    });
    setCarregando(false);
    if (error) {
      return setErro(
        error.status === 429
          ? "Muitas tentativas. Espere um minutinho e tente de novo."
          : "Não conseguimos enviar o código agora. Tente de novo em instantes.",
      );
    }
    setEmail(limpo);
    setEtapa("codigo");
  }

  async function confirmarCodigo(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    const token = codigo.replace(/\D/g, "");
    if (token.length < 6) return setErro("O código tem 6 números. Confira no seu e-mail.");
    setCarregando(true);
    const { error } = await supabaseNavegador().auth.verifyOtp({ email, token, type: "email" });
    setCarregando(false);
    if (error) return setErro("Código inválido ou vencido. Confira os números ou peça um novo.");
    router.replace("/");
    router.refresh();
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div className="h-52 overflow-hidden rounded-[28px]">
        <Cena semente={3} />
      </div>

      <div className="mt-6 flex items-center gap-3">
        <Logo tamanho={48} />
        <p className="font-titulo text-2xl font-extrabold leading-none">Era Uma Vez Você</p>
      </div>

      {etapa === "email" ? (
        <form onSubmit={pedirCodigo} noValidate className="mt-6 flex flex-1 flex-col">
          <h1 className="text-3xl font-extrabold">Histórias em que seu filho é o herói</h1>
          <p className="mt-2 text-suave">Entre com seu e-mail. Enviamos um código, sem senha para decorar.</p>
          <label htmlFor="email" className="mt-6 font-bold">
            Seu e-mail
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
            {carregando ? "Enviando..." : "Receber código"}
          </button>
        </form>
      ) : (
        <form onSubmit={confirmarCodigo} className="mt-6 flex flex-1 flex-col">
          <h1 className="text-3xl font-extrabold">Confira seu e-mail</h1>
          <p className="mt-2 text-suave">
            Mandamos um código de 6 números para <strong className="text-tinta">{email}</strong>. Se não chegar em
            1 minuto, olhe a caixa de spam.
          </p>
          <label htmlFor="codigo" className="mt-6 font-bold">
            Código
          </label>
          <input
            id="codigo"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={codigo}
            onChange={(e) => {
              setCodigo(e.target.value.replace(/\D/g, "").slice(0, 8));
              setErro("");
            }}
            placeholder="000000"
            className="mt-2 h-16 w-full rounded-2xl border-2 border-tinta/15 bg-superficie px-4 text-center font-titulo text-3xl font-extrabold tracking-[0.3em] outline-none placeholder:text-suave/40 focus:border-destaque"
          />
          {erro && (
            <p role="alert" className="mt-3 font-semibold text-destaque">
              {erro}
            </p>
          )}
          <div className="mt-auto">
            <button
              type="submit"
              disabled={carregando}
              className="h-14 w-full rounded-full bg-destaque text-lg font-extrabold text-sobre-destaque disabled:opacity-60"
            >
              {carregando ? "Entrando..." : "Entrar"}
            </button>
            <button
              type="button"
              onClick={() => {
                setEtapa("email");
                setCodigo("");
                setErro("");
              }}
              className="mt-1 h-11 w-full font-semibold text-suave"
            >
              Usar outro e-mail
            </button>
          </div>
        </form>
      )}
    </main>
  );
}
