import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Heart,
  Fingerprint,
  Sprout,
  ShieldCheck,
  LockKeyhole,
  MapPin,
  Menu,
  X,
  MessageCircle,
  Mail,
  Instagram,
  Leaf,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import logoAsset from "@/assets/logo.asset.json";
import symbolAsset from "@/assets/symbol.asset.json";
import { clinic, contactMessage, whatsappUrl } from "@/lib/clinic";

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

const navigation = [
  { label: "Sobre", href: "#sobre" },
  { label: "A Escuta", href: "#a-escuta" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Dúvidas", href: "#duvidas" },
];

const demands = [
  {
    icon: Leaf,
    title: "O peso de ser sempre forte",
    text: "Para quem sente que carrega o mundo nos ombros e precisa de um espaço para descansar a armadura.",
  },
  {
    icon: Sprout,
    title: "Racismo e pressões no trabalho",
    text: "Acolhimento para atravessar ambientes desgastantes sem precisar explicar ou justificar suas dores.",
  },
  {
    icon: Fingerprint,
    title: "Identidade e pertencimento",
    text: "Um olhar sensível à autoestima, às suas origens e à construção de suas próprias escolhas.",
  },
  {
    icon: Heart,
    title: "Vínculos, limites e ansiedade",
    text: "Espaço para elaborar emoções, compreender relações e construir caminhos com mais autonomia.",
  },
];

const questions = [
  {
    title: "Como funciona a psicoterapia online? É realmente sigilosa?",
    answer:
      "Os encontros acontecem por videochamada, em um ambiente reservado. O atendimento segue os deveres de sigilo e as orientações éticas da Psicologia, com atenção aos limites previstos na legislação. Recomendo que você também escolha um local privado, com conexão estável e, se possível, fones de ouvido. Os detalhes da plataforma e os combinados são apresentados antes da primeira sessão.",
  },
  {
    title: "Nunca fiz terapia. Preciso saber o que falar na primeira sessão?",
    answer:
      "Não é preciso preparar um discurso nem saber por onde começar. Você pode trazer o que estiver sentindo, uma dúvida, uma situação recente ou até a dificuldade de falar. A primeira sessão é também um momento para conhecer a escuta e os combinados do acompanhamento, respeitando o seu tempo.",
  },
  {
    title: "O atendimento é exclusivo para mulheres negras?",
    answer:
      "Meu foco clínico e de pesquisa é a saúde mental da mulher negra, com atenção às vivências raciais, culturais e de gênero. O consultório também acolhe outras pessoas adultas que se identifiquem com essa abordagem e desejem iniciar um processo de escuta.",
  },
  {
    title: "Como funcionam convênios, atendimento social e AfroPsi?",
    answer:
      "As possibilidades incluem atendimento particular, convênios de saúde mediante consulta de disponibilidade, atendimento social e a plataforma AfroPsi. No primeiro contato, podemos conversar sobre a modalidade adequada à sua situação e verificar vagas, critérios e condições atuais.",
  },
  {
    title: "Qual é a duração das sessões? Como consultar horários e honorários?",
    answer:
      "A duração, a frequência e os demais combinados são esclarecidos no contato inicial e na primeira sessão, considerando a proposta clínica e a sua demanda. Para conhecer a disponibilidade de horários e os honorários, entre em contato diretamente. Essas informações são tratadas de forma individual e reservada.",
  },
];

function ContactButton({
  children,
  variant = "clinic",
  className,
  label,
}: {
  children: ReactNode;
  variant?: "clinic" | "ghost" | "floating";
  className?: string;
  label?: string;
}) {
  const url = whatsappUrl(clinic.whatsappNumber);
  if (url)
    return (
      <Button asChild variant={variant} className={className} aria-label={label}>
        <a href={url} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      </Button>
    );
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={variant} className={className} aria-label={label}>
          {children}
        </Button>
      </DialogTrigger>
      <DialogContent className="contact-content">
        <DialogTitle className="contact-title">Uma conversa, no seu tempo.</DialogTitle>
        <DialogDescription className="contact-description">
          Entre em contato para tirar dúvidas sobre o atendimento e conhecer a disponibilidade de
          horários.
        </DialogDescription>
        <a className="contact-email" href={`mailto:${clinic.email}`}>
          {clinic.email}
        </a>
        <Button asChild variant="clinic">
          <a
            href={`mailto:${clinic.email}?subject=${encodeURIComponent("Informações sobre atendimento psicológico")}&body=${encodeURIComponent(contactMessage)}`}
          >
            <Mail /> Conversar por e-mail <ArrowUpRight />
          </a>
        </Button>
        <p className="contact-note">
          Não é necessário compartilhar informações clínicas neste primeiro contato. Este canal não
          oferece atendimento de urgência.
        </p>
      </DialogContent>
    </Dialog>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <header className="site-header">
        <div className="site-container header-inner">
          <a className="brand-link" href="#conteudo" aria-label="Jarimara Pires — início">
            <img
              className="brand-logo"
              src={logoAsset.url}
              alt="Jarimara Pires"
              width="159"
              height="63"
            />
            <span className="brand-caption">Psicóloga clínica · {clinic.registration}</span>
          </a>
          <nav className="desktop-nav" aria-label="Menu principal">
            {navigation.map((item) => (
              <a className="nav-link" key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <ContactButton className="header-cta">
              Agendar conversa <ArrowUpRight />
            </ContactButton>
          </nav>
          <Button
            variant="ghost"
            size="icon"
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav id="mobile-menu" className="mobile-nav" aria-label="Menu do celular">
            {navigation.map((item) => (
              <a
                className="nav-link"
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <ContactButton>
              Agendar conversa <ArrowUpRight />
            </ContactButton>
          </nav>
        )}
      </header>

      <main id="conteudo">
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
                  <a href="#sobre">
                    Conhecer minha abordagem <ArrowDown />
                  </a>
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
              <p className="section-intro">
                Você não precisa atravessar tudo sozinha. Suas vivências merecem uma escuta atenta e
                sem julgamentos.
              </p>
            </div>
            <div className="demand-grid">
              {demands.map(({ icon: Icon, title, text }) => (
                <article key={title} className="demand-card scroll-reveal">
                  <Icon aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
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
                Antes da Psicologia, construí uma trajetória em{" "}
                <strong>
                  Design de Moda, Produção Cultural, Gestão de Eventos e Empreendedorismo
                </strong>
                . Essas vivências ampliam minha sensibilidade às dimensões culturais, raciais,
                criativas e profissionais de cada pessoa.
              </p>
              <p>
                No consultório, cada história encontra espaço para ser escutada em sua
                singularidade, sem respostas prontas e sem a exigência de dar conta de tudo.
              </p>
              <blockquote>
                “Escutar é acolher. Na análise, suas raízes e sua singularidade têm espaço para
                existir sem julgamentos.”
              </blockquote>
            </div>
          </div>
        </section>

        <section id="como-funciona" className="section how-section" aria-labelledby="how-title">
          <div className="site-container">
            <p className="section-label">Como funciona o atendimento</p>
            <h2 id="how-title" className="section-heading">
              O começo pode ser <em>uma conversa.</em>
            </h2>
            <p className="section-intro">
              Um processo construído com cuidado, transparência e respeito ao seu tempo.
            </p>
            <div className="steps-grid">
              <article className="step scroll-reveal">
                <div className="step-number">01</div>
                <h3>Primeiro contato</h3>
                <p>
                  Você envia uma mensagem pelo WhatsApp para tirar dúvidas e conhecer a
                  disponibilidade de horários. Esse primeiro contato não exige que você conte sua
                  história.
                </p>
              </article>
              <article className="step scroll-reveal">
                <div className="step-number">02</div>
                <h3>Primeira sessão de escuta</h3>
                <p>
                  Um encontro inicial online, em ambiente sigiloso, para compreender sua demanda e
                  apresentar a proposta do processo terapêutico.
                </p>
              </article>
              <article className="step scroll-reveal">
                <div className="step-number">03</div>
                <h3>Continuidade, no seu ritmo</h3>
                <p>
                  Definimos a frequência das sessões e os combinados do acompanhamento, respeitando
                  seu ritmo, suas necessidades e sua rotina.
                </p>
              </article>
            </div>
            <div className="modalities">
              <div>
                <p className="section-label">Modalidades de atendimento</p>
                <div className="modality-list">
                  <span>Particular</span>
                  <span>Convênios de saúde*</span>
                  <span>Atendimento social</span>
                  <span>Plataforma AfroPsi</span>
                </div>
              </div>
              <p className="modalities-note">
                *Consulte a disponibilidade de modalidades e vagas.
                <br />O consultório presencial em Salvador (BA) está em preparação. Atualmente, os
                encontros acontecem online.
              </p>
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
              <ContactButton variant="ghost" className="faq-contact">
                Vamos conversar? <ArrowUpRight />
              </ContactButton>
            </div>
            <Accordion type="single" collapsible>
              {questions.map((question, index) => (
                <AccordionItem key={question.title} value={`question-${index}`}>
                  <AccordionTrigger className="faq-trigger">{question.title}</AccordionTrigger>
                  <AccordionContent className="faq-content">{question.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="final-section" aria-labelledby="final-title">
          <div className="site-container final-inner">
            <div>
              <p className="section-label final-label">Um espaço para você</p>
              <h2 id="final-title">Dê o primeiro passo no seu tempo.</h2>
              <p>Quando fizer sentido para você, estou aqui para escutar.</p>
            </div>
            <ContactButton>
              <MessageCircle />{" "}
              {clinic.whatsappNumber ? "Conversar pelo WhatsApp" : "Agendar uma conversa"}{" "}
              <ArrowUpRight />
            </ContactButton>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container">
          <div className="footer-main">
            <div>
              <img
                className="brand-logo"
                src={logoAsset.url}
                alt="Jarimara Pires"
                width="176"
                height="69"
                loading="lazy"
              />
              <div className="footer-details">
                <p>Jarimara Pires — Psicóloga Clínica</p>
                <p>{clinic.registration}</p>
                <p>Salvador – BA | Atendimento Online</p>
              </div>
            </div>
            <div className="footer-contact">
              <a href={clinic.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram /> @jarimarapires.psi <ArrowUpRight />
              </a>
              <a href={`mailto:${clinic.email}`}>
                <Mail /> {clinic.email} <ArrowUpRight />
              </a>
            </div>
          </div>
          <p className="emergency-note">
            <strong>Atenção:</strong> este site não oferece atendimento de urgência ou emergência.
            Em caso de crise, ligue para o <a href="tel:188">CVV (188)</a> ou procure o serviço de
            saúde mais próximo.
          </p>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Jarimara Pires. Todos os direitos reservados.</span>
            <span>Escuta · Acolhimento · Respeito</span>
          </div>
        </div>
      </footer>
      <ContactButton
        variant="floating"
        label={clinic.whatsappNumber ? "Falar pelo WhatsApp" : "Entrar em contato"}
      >
        <MessageCircle />
      </ContactButton>
    </>
  );
}
