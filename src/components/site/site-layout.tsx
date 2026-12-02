import { useEffect, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";
import { clinic } from "@/lib/clinic";
import { ContactButton } from "./contact-button";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function SiteLayout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useRouterState({
    select: (state) => ({ pathname: state.location.pathname, hash: state.location.hash }),
  });

  useEffect(() => {
    if (hash) {
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ block: "start" });
      });
      return () => window.cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    return undefined;
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">{children}</main>
      <SiteFooter />
      <ContactButton
        variant="floating"
        label={clinic.whatsappNumber ? "Falar pelo WhatsApp" : "Entrar em contato"}
      >
        {clinic.whatsappNumber ? <MessageCircle /> : <Mail />}
        <span>Contato</span>
      </ContactButton>
    </>
  );
}
