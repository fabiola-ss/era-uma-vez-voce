"use client";

import { useRouter } from "next/navigation";
import { supabaseNavegador } from "@/lib/supabase/cliente";

export function BotaoSair() {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        await supabaseNavegador().auth.signOut();
        router.replace("/entrar");
        router.refresh();
      }}
      className="h-11 rounded-full px-3 text-sm font-semibold text-suave"
    >
      Sair
    </button>
  );
}
