import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { ContactButton } from "@/components/site/contact-button";
import { FinalCta } from "@/components/site/final-cta";
import { PageHero } from "@/components/site/page-hero";
import { SiteLayout } from "@/components/site/site-layout";
import { demands } from "@/lib/site-content";

export const Route = createFileRoute("/a-escuta")({
  head: () => ({
    meta: [
      { title: "A Escuta — Psicoterapia com Jarimara Pires" },
      {
        name: "description",
        content:
          "Um espaço de escuta para autocobrança, vivências de racismo, identidade, pertencimento, vínculos, limites e ansiedade. Atendimento psicológico online.",
      },
      { property: "og:title", content: "A Escuta — um espaço para o que você sente" },
      {
        property: "og:description",
        content:
          "Psicoterapia com escuta atenta à saúde mental, à identidade e às vivências de mulheres negras.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ListeningPage,
});

function ListeningPage() {
  const hash = useRouterState({ select: (state) => state.location.hash });

  return (
    <SiteLayout>
      <PageHero
        number="02"
        eyebrow="A Escuta"
        title={
          <>
            Existe espaço para <em>o que você sente.</em>
          </>
        }
        description="Você não precisa organizar tudo antes de começar. A escuta também pode começar por aquilo que ainda parece difícil de nomear."
      />

      <section className="section listening-page-section" aria-labelledby="themes-title">
        <div className="site-container">
          <div className="listening-intro">
            <p className="section-label">Demandas que podem ser acolhidas</p>
            <h2 id="themes-title" className="section-heading">
              Sua história não precisa caber em <em>uma única explicação.</em>
            </h2>
            <p className="section-intro">
              Estes são alguns temas que podem encontrar lugar no processo terapêutico. Eles não
              definem ou limitam a sua experiência.
            </p>
          </div>
          <div className="theme-list">
            {demands.map(({ icon: Icon, title, detail, topics, slug }, index) => (
              <article
                id={slug}
                className={`theme-card${hash === slug ? " is-selected" : ""}`}
                key={slug}
              >
                <div className="theme-marker">
                  <span className="icon-frame">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="card-index">0{index + 1}</span>
                </div>
                <div className="theme-copy">
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  <ul aria-label={`Temas relacionados a ${title}`}>
                    {topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>
                <ContactButton variant="ghost" className="theme-contact">
                  Conversar sobre atendimento <ArrowUpRight />
                </ContactButton>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </SiteLayout>
  );
}
