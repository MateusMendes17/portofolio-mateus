/**
 * Sem animação ao mudar de página (pedido do Mateus, 2026-12-02): a cortina
 * e a entrada "page-enter" atrapalhavam a navegação.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
