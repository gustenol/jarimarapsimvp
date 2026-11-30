import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ContactButton } from "@/components/site/contact-button";
import { FinalCta } from "@/components/site/final-cta";
import { PageHero } from "@/components/site/page-hero";
import { SiteLayout } from "@/components/site/site-layout";
import { clinic } from "@/lib/clinic";
import { questions } from "@/lib/site-content";

export const Route = createFileRoute("/duvidas")({
  head: () => ({
    meta: [
      { title: "Dúvidas sobre Psicoterapia — Jarimara Pires" },
      {
        name: "description",
        content:
          "Respostas sobre psicoterapia online, primeira sessão, sigilo, atendimento social, convênios, horários e honorários com Jarimara Pires.",
      },
      { property: "og:title", content: "Dúvidas — informações para começar com tranquilidade" },
      {
        property: "og:description",
        content:
          "Conheça o atendimento psicológico online, seus combinados e possibilidades antes da primeira conversa.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuestionsPage,
});

function QuestionsPage() {
  return (
    <SiteLayout>
      <PageHero
        number="04"
        eyebrow="Dúvidas"
        title={
          <>
            Informação também é uma forma de <em>cuidado.</em>
          </>
        }
        description="Respostas claras para você conhecer o atendimento e decidir sobre o primeiro passo com mais tranquilidade."
      />

      <section className="section faq-page-section" aria-labelledby="faq-page-title">
        <div className="site-container faq-grid">
          <aside className="faq-aside">
            <p className="section-label">Perguntas frequentes</p>
            <h2 id="faq-page-title" className="section-heading">
              Há espaço para <em>suas dúvidas.</em>
            </h2>
            <p className="section-intro">
              Se a sua pergunta não estiver aqui, você pode entrar em contato sem precisar contar sua
              história ou compartilhar informações clínicas.
            </p>
            <div className="faq-contact-card">
              <Mail />
              <h3>Prefere perguntar diretamente?</h3>
              <p>O primeiro contato é reservado e sem compromisso.</p>
              <ContactButton variant="ghost" className="faq-contact">
                Vamos conversar? <ArrowUpRight />
              </ContactButton>
            </div>
          </aside>
          <Accordion type="single" collapsible className="faq-accordion">
            {questions.map((question, index) => (
              <AccordionItem key={question.title} value={`question-${index}`}>
                <span className="faq-number" aria-hidden="true">
                  0{index + 1}
                </span>
                <AccordionTrigger className="faq-trigger">{question.title}</AccordionTrigger>
                <AccordionContent className="faq-content">{question.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <section className="contact-strip">
        <div className="site-container contact-strip-inner">
          <p>Atendimento online para todo o Brasil · Base em Salvador (BA)</p>
          <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
        </div>
      </section>
      <FinalCta />
    </SiteLayout>
  );
}
