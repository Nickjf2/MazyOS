"use client";

import { usePathname } from "next/navigation";

// Landing pages de campanha (tráfego pago) não exibem o cabeçalho de navegação:
// menos saídas na página, mais foco na conversão. O rodapé continua, porque
// leva identificação do escritório, política e termos.
//
// Para criar uma nova LP sem menu, basta adicionar a rota aqui.
export const LANDING_ROUTES = [
  "/inventario-sucessoes",
  "/direito-do-consumidor",
];

// A página de links é o "link na bio": ela é a própria navegação, então não
// leva nem cabeçalho nem rodapé do site. A identificação do escritório e os
// links obrigatórios ficam no rodapé próprio dela.
export const BARE_ROUTES = ["/links"];

function casa(pathname: string | null, rotas: string[]) {
  return rotas.some(
    (r) => pathname === r || pathname?.startsWith(`${r}/`),
  );
}

export function HideOnLanding({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (casa(pathname, [...LANDING_ROUTES, ...BARE_ROUTES])) return null;
  return <>{children}</>;
}

/** Esconde o rodapé do site apenas nas rotas sem nenhuma moldura. */
export function HideOnBare({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (casa(pathname, BARE_ROUTES)) return null;
  return <>{children}</>;
}
