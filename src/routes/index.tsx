import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Fingerprint,
  LockKeyhole,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ContactButton } from "@/components/site/contact-button";
import { FinalCta } from "@/components/site/final-cta";
import { SiteLayout } from "@/components/site/site-layout";
import logoAsset from "@/assets/logo.asset.json";
import symbolAsset from "@/assets/symbol.asset.json";
import { clinic } from "@/lib/clinic";
import { demands, questions, steps } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jarimara Pires — Psicóloga clínica e psicanalista | CRP 03/32071" },
      {
        name: "description",
        content:
          "Atendimento psicológico online para todo o Brasil, com base em Salvador. Escuta psicanalítica atenta à saúde mental, identidade e vivências de mulheres negras. CRP 03/32071.",
      },
      { property: "og:title", content: "Jarimara Pires — Um espaço seguro de escuta" },
      {
        property: "og:description",
        content:
          "Psicologia clínica e psicanálise, com olhar atento à saúde mental da mulher negra. Salvador – BA e atendimento online para todo o Brasil. CRP 03/32071.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <section className="hero" aria-labelledby="hero-title">
        <div className="site-container hero-grid">
          <div className="hero-copy reveal">
            <p className="eyebrow">Psicóloga clínica · Psicanálise · {clinic.registration}</p>
            <h1 id="hero-title">
              Um espaço seguro de escuta onde você <em>não precisa ser forte</em> o tempo inteiro.
            </h1>
            <p className="hero-description">
              Atendimento psicológico online para todo o Brasil e base em Salvador (BA), com olhar
              atento à saúde mental, à identidade e às vivências de mulheres negras.
            </p>
            <div className="hero-actions">
              <ContactButton>
                Agendar primeira conversa <ArrowUpRight />
              </ContactButton>
              <Button asChild variant="editorial">
                <Link to="/sobre">
                  Conhecer minha abordagem <ArrowRight />
                </Link>
              </Button>
            </div>
            <p className="hero-location">
              <MapPin /> Salvador, Bahia · Online para todo o Brasil
            </p>
          </div>
          <div
            className="brand-art reveal"
            aria-label="Entre raízes e identidade — símbolo oficial de Jarimara Pires"
          >
            <p className="art-eyebrow">Entre raízes e identidade</p>
            <img
              className="hero-symbol"
              src={symbolAsset.url}
              alt="Símbolo que une raízes de árvore e linhas de impressão digital"
              width="222"
              height="216"
            />
            <span className="art-rule" />
            <p className="art-caption">
              Cada história é única.
              <br /> Sua escuta também.
            </p>
            <span className="art-footer">ORIGEM · SINGULARIDADE · ACOLHIMENTO</span>
          </div>
        </div>
      </section>

      <div className="trust-band">
        <div className="site-container trust-inner">
          <div className="trust-item">
            <Fingerprint />
            <span>Escuta Psicanalítica</span>
          </div>
          <div className="trust-item">
            <ShieldCheck />
            <span>Atendimento Online e Ético</span>
          </div>
          <div className="trust-item">
            <LockKeyhole />
            <span>Sigilo e Rigor Profissional (CFP)</span>
          </div>
        </div>
      </div>

      <section id="a-escuta" className="section" aria-labelledby="listening-title">
        <div className="site-container">
          <div className="identification-head scroll-reveal">
            <div>
              <p className="section-label">Para quem é este espaço</p>
              <h2 id="listening-title" className="section-heading">
                Cuidar da mente é plantar raízes para uma vida <em>mais leve e significativa.</em>
              </h2>
            </div>
            <div className="section-side">
              <p className="section-intro">
                Você não precisa atravessar tudo sozinha. Suas vivências merecem uma escuta atenta e
                sem julgamentos.
              </p>
              <Link className="text-link" to="/a-escuta">
                Explorar a escuta <ArrowUpRight />
              </Link>
            </div>
          </div>
          <div className="demand-grid">
            {demands.map(({ icon: Icon, title, text, slug }, index) => (
              <Link
                key={title}
                to="/a-escuta"
                hash={slug}
                className="demand-card"
                aria-label={`Conhecer a escuta sobre ${title}`}
              >
                <div className="card-top">
                  <span className="icon-frame">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="card-index">0{index + 1}</span>
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <span className="card-link">
                  Conhecer este espaço <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="section about-section" aria-labelledby="about-title">
        <div className="site-container about-grid">
          <div className="about-identity scroll-reveal">
            <img
              className="about-symbol"
              src={symbolAsset.url}
              alt=""
              width="190"
              height="185"
              loading="lazy"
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
            <p className="section-label">Sobre Jarimara Pires</p>
            <h2 id="about-title" className="section-heading">
              Uma escuta que reconhece <em>todas as suas camadas.</em>
            </h2>
            <p>
              Sou Jarimara Pires, psicóloga clínica orientada pela psicanálise. Minha prática é
              atravessada por um olhar atento à saúde mental da mulher negra, à identidade e às
              histórias que nos constituem.
            </p>
            <p>
              No consultório, cada história encontra espaço para ser escutada em sua singularidade,
              sem respostas prontas e sem a exigência de dar conta de tudo.
            </p>
            <blockquote>
              “Escutar é acolher. Na análise, suas raízes e sua singularidade têm espaço para existir
              sem julgamentos.”
            </blockquote>
            <Button asChild variant="editorial" className="section-button">
              <Link to="/sobre">
                Conhecer minha trajetória <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="como-funciona" className="section how-section" aria-labelledby="how-title">
        <div className="site-container">
          <div className="section-topline">
            <div>
              <p className="section-label">Como funciona o atendimento</p>
              <h2 id="how-title" className="section-heading">
                O começo pode ser <em>uma conversa.</em>
              </h2>
            </div>
            <Link className="text-link" to="/como-funciona">
              Ver todos os detalhes <ArrowUpRight />
            </Link>
          </div>
          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step scroll-reveal" key={step.number}>
                <div className="step-number">{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="duvidas" className="section" aria-labelledby="faq-title">
        <div className="site-container faq-grid">
          <div className="faq-heading">
            <p className="section-label">Perguntas frequentes</p>
            <h2 id="faq-title" className="section-heading">
              Há espaço para <em>suas dúvidas.</em>
            </h2>
            <p className="section-intro">
              Algumas respostas para você conhecer o atendimento com mais tranquilidade.
            </p>
            <Button asChild variant="editorial" className="section-button">
              <Link to="/duvidas">
                Ver todas as dúvidas <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <Accordion type="single" collapsible>
            {questions.slice(0, 3).map((question, index) => (
              <AccordionItem key={question.title} value={`question-${index}`}>
                <AccordionTrigger className="faq-trigger">{question.title}</AccordionTrigger>
                <AccordionContent className="faq-content">{question.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <FinalCta />
    </SiteLayout>
  );
}
