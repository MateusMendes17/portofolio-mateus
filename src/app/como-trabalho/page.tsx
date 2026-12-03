import type { Metadata } from "next";
import { ComoTrabalhoView } from "@/components/views/ComoTrabalhoView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Como trabalho — Do primeiro contacto ao site no ar",
  description:
    "Fala diretamente com quem programa. Conversa de 15 minutos, proposta com preço fechado, link de teste e site no ar em seu nome. Sem agência nem intermediários.",
  path: "/como-trabalho",
});

export default function ComoTrabalhoPage() {
  return <ComoTrabalhoView />;
}
