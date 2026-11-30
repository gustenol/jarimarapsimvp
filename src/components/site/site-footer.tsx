import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Mail } from "lucide-react";
import logoAsset from "@/assets/logo.asset.json";
import { clinic } from "@/lib/clinic";
import { navigation } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" aria-label="Voltar ao início">
              <img
                className="brand-logo"
                src={logoAsset.url}
                alt="Jarimara Pires"
                width="176"
                height="69"
                loading="lazy"
              />
            </Link>
            <div className="footer-details">
              <p>Jarimara Pires — Psicóloga Clínica e Psicanalista</p>
              <p>{clinic.registration}</p>
              <p>Salvador – BA | Atendimento online para todo o Brasil</p>
            </div>
          </div>
          <nav className="footer-nav" aria-label="Navegação do rodapé">
            <p className="section-label">Navegação</p>
            {navigation.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="footer-contact">
            <p className="section-label">Contato</p>
            <a href={clinic.instagram} target="_blank" rel="noopener noreferrer">
              <Instagram /> @jarimarapires.psi <ArrowUpRight />
            </a>
            <a href={`mailto:${clinic.email}`}>
              <Mail /> {clinic.email} <ArrowUpRight />
            </a>
          </div>
        </div>
        <p className="emergency-note">
          <strong>Atenção:</strong> este site não oferece atendimento de urgência ou emergência. Em
          caso de crise, ligue para o <a href="tel:188">CVV (188)</a> ou procure o serviço de saúde
          mais próximo.
        </p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Jarimara Pires. Todos os direitos reservados.</span>
          <span>Escuta · Acolhimento · Respeito</span>
        </div>
      </div>
    </footer>
  );
}
