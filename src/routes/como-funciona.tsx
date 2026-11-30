import { createFileRoute } from "@tanstack/react-router";
import { HeartHandshake, Laptop, LockKeyhole, UsersRound } from "lucide-react";
import { FinalCta } from "@/components/site/final-cta";
import { PageHero } from "@/components/site/page-hero";
import { SiteLayout } from "@/components/site/site-layout";
import { steps } from "@/lib/site-content";

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    meta: [
      { title: "Como Funciona o Atendimento — Jarimara Pires" },
      {
        name: "description",
        content:
          "Entenda as etapas do atendimento psicológico online com Jarimara Pires: primeiro contato, primeira sessão, continuidade, sigilo e modalidades de atendimento.",
      },
      { property: "og:title", content: "Como Funciona — o começo pode ser uma conversa" },
      {
        property: "og:description",
        content:
          "Conheça as etapas, os combinados e as modalidades do acompanhamento psicológico online.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowItWorksPage,
});

const modalities = [
  { icon: Laptop, title: "Particular", text: "Atendimento online, com horários e condições combinados individualmente." },
  { icon: HeartHandshake, title: "Convênios de saúde", text: "Possibilidade de atendimento mediante consulta prévia de disponibilidade." },
  { icon: UsersRound, title: "Atendimento social", text: "Vagas e critérios informados de forma transparente no contato inicial." },
  { icon: LockKeyhole, title: "Plataforma AfroPsi", text: "Mais uma possibilidade de acesso ao cuidado psicológico, conforme disponibilidade." },
];

function HowItWorksPage() {
  return (
    <SiteLayout>
      <PageHero
        number="03"
        eyebrow="Como Funciona"
        title={
          <>
            O começo pode ser <em>uma conversa.</em>
          </>
        }
        description="Um processo construído com cuidado, transparência e respeito ao seu tempo, desde o primeiro contato."
      />

      <section className="section how-section" aria-labelledby="steps-page-title">
        <div className="site-container">
          <p className="section-label">Etapas do atendimento</p>
          <h2 id="steps-page-title" className="section-heading">
            Um caminho construído <em>com você.</em>
          </h2>
          <div className="steps-grid detailed-steps">
            {steps.map((step) => (
              <article className="step scroll-reveal" key={step.number}>
                <div className="step-number">{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <aside className="privacy-note scroll-reveal" aria-label="Informações sobre privacidade">
            <span className="icon-frame">
              <LockKeyhole />
            </span>
            <div>
              <h3>Privacidade desde o primeiro contato</h3>
              <p>
                Você não precisa relatar sua história ou compartilhar informações clínicas para pedir
                informações. Os encontros acontecem por videochamada, em ambiente reservado, seguindo
                os deveres éticos de sigilo da Psicologia.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section modalities-section" aria-labelledby="modalities-title">
        <div className="site-container">
          <p className="section-label">Modalidades de atendimento</p>
          <h2 id="modalities-title" className="section-heading">
            Possibilidades para conversarmos <em>no primeiro contato.</em>
          </h2>
          <div className="modality-grid">
            {modalities.map(({ icon: Icon, title, text }) => (
              <article className="modality-card" key={title}>
                <span className="icon-frame">
                  <Icon />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="availability-note">
            Consulte a disponibilidade de modalidades e vagas. O consultório presencial em Salvador
            (BA) está em preparação. Atualmente, os encontros acontecem online.
          </p>
        </div>
      </section>
      <FinalCta />
    </SiteLayout>
  );
}
