import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoAsset from "@/assets/logo.asset.json";
import { clinic } from "@/lib/clinic";
import { navigation } from "@/lib/site-content";
import { ContactButton } from "./contact-button";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link
          className="brand-link"
          to="/"
          aria-label="Jarimara Pires — início"
          onClick={() => setMenuOpen(false)}
        >
          <img
            className="brand-logo"
            src={logoAsset.url}
            alt="Jarimara Pires"
            width="159"
            height="63"
          />
          <span className="brand-caption">Psicóloga clínica · {clinic.registration}</span>
        </Link>
        <nav className="desktop-nav" aria-label="Menu principal">
          {navigation.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                className={`nav-link${active ? " is-active" : ""}`}
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <ContactButton className="header-cta">
            Entrar em contato <ArrowUpRight />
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
          {navigation.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                className={`nav-link${active ? " is-active" : ""}`}
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowUpRight />
              </Link>
            );
          })}
          <ContactButton>
            Entrar em contato <ArrowUpRight />
          </ContactButton>
        </nav>
      )}
    </header>
  );
}
