import { ArrowUpRight, MessageCircle } from "lucide-react";
import { clinic } from "@/lib/clinic";
import { ContactButton } from "./contact-button";

export function FinalCta() {
  return (
    <section className="final-section" aria-labelledby="final-title">
      <div className="site-container final-inner">
        <div>
          <p className="section-label final-label">Um espaço para você</p>
          <h2 id="final-title">Dê o primeiro passo no seu tempo.</h2>
          <p>Quando fizer sentido para você, estou aqui para escutar.</p>
        </div>
        <ContactButton>
          <MessageCircle />
          {clinic.whatsappNumber ? "Conversar pelo WhatsApp" : "Conversar sobre atendimento"}
          <ArrowUpRight />
        </ContactButton>
      </div>
    </section>
  );
}
