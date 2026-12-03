import type { Metadata } from "next";
import { Suspense } from "react";
import { Questionario } from "@/components/Questionario";

export const metadata: Metadata = { title: "Perfil da criança · Era Uma Vez Você" };

export default function PaginaCrianca() {
  return (
    <Suspense>
      <Questionario />
    </Suspense>
  );
}
