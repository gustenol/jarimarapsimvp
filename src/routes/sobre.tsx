import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Compass, ShieldCheck } from "lucide-react";
import { FinalCta } from "@/components/site/final-cta";
import { PageHero } from "@/components/site/page-hero";
import { SiteLayout } from "@/components/site/site-layout";
import symbolAsset from "@/assets/symbol.asset.json";
import { clinic } from "@/lib/clinic";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre Jarimara Pires — Psicóloga clínica e psicanalista" },
      {
        name: "description",
        content:
          "Conheça a trajetória e a abordagem de Jarimara Pires, psicóloga clínica e psicanalista, CRP 03/32071, com escuta atenta à identidade e às vivências de mulheres negras.",
      },
      { property: "og:title", content: "Sobre Jarimara Pires — trajetória e abordagem clínica" },
      {
        property: "og:description",
        content:
          "Uma prática clínica orientada pela psicanálise, pela ética e pelo respeito à singularidade de cada história.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const principles = [
  {
    icon: BookOpen,
    title: "Escuta singular",
    text: "Cada processo é construído a partir da história, do momento e das necessidades de cada pessoa, sem fórmulas prontas.",
  },
  {
    icon: Compass,
    title: "Olhar contextual",
    text: "As dimensões culturais, raciais, sociais e afetivas são consideradas na compreensão de cada experiência.",
  },
  {
    icon: ShieldCheck,
    title: "Responsabilidade ética",
    text: "Sigilo, transparência nos combinados e rigor profissional orientam todas as etapas do atendimento.",
  },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        number="01"
        eyebrow="Sobre"
        title={
          <>
            Uma escuta que reconhece <em>todas as suas camadas.</em>
          </>
        }
        description="Uma trajetória dedicada a acolher histórias com sensibilidade, responsabilidade e respeito à singularidade."
      />

      <section className="section about-section" aria-labelledby="about-page-title">
        <div className="site-container about-grid">
          <div className="about-identity scroll-reveal">
            <img
              className="about-symbol"
              src={symbolAsset.url}
              alt="Símbolo oficial de Jarimara Pires"
              width="190"
              height="185"
            />
            <p className="about-name">Jarimara Pires</p>
            <p className="about-title">
              Psicóloga clínica e psicanalista
              <br />
              {clinic.registration}
            </p>
            <span className="section-label">Raízes que acolhem. Escuta que respeita.</span>
          </div>
          <div className="about-copy scroll-reveal">
            <p className="section-label">Trajetória e prática clínica</p>
            <h2 id="about-page-title" className="section-heading">
              Entre raízes e <em>identidade.</em>
            </h2>
            <p>
              Sou Jarimara Pires, psicóloga clínica orientada pela psicanálise. Minha prática é
              atravessada por um olhar atento à saúde mental da mulher negra, à identidade e às
              histórias que nos constituem.
            </p>
            <p>
              Antes da Psicologia, construí uma trajetória em{" "}
              <strong>
                Design de Moda, Produção Cultural, Gestão de Eventos e Empreendedorismo
              </strong>
              . Essas vivências ampliam minha sensibilidade às dimensões culturais, raciais, criativas
              e profissionais de cada pessoa.
            </p>
            <p>
              No consultório, cada história encontra espaço para ser escutada em sua singularidade,
              sem respostas prontas e sem a exigência de dar conta de tudo.
            </p>
            <blockquote>
              “Escutar é acolher. Na análise, suas raízes e sua singularidade têm espaço para existir
              sem julgamentos.”
            </blockquote>
          </div>
        </div>
      </section>

      <section className="section principles-section" aria-labelledby="principles-title">
        <div className="site-container">
          <p className="section-label">O que orienta este espaço</p>
          <h2 id="principles-title" className="section-heading">
            Cuidado construído com <em>presença e responsabilidade.</em>
          </h2>
          <div className="principles-grid">
            {principles.map(({ icon: Icon, title, text }, index) => (
              <article className="principle-card" key={title}>
                <div className="card-top">
                  <span className="icon-frame">
                    <Icon />
                  </span>
                  <span className="card-index">0{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </SiteLayout>
  );
}
