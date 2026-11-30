import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHero({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
}) {
  return (
    <section className="page-hero">
      <div className="site-container">
        <nav className="breadcrumbs" aria-label="Você está em">
          <Link to="/">Início</Link>
          <ChevronRight aria-hidden="true" />
          <span aria-current="page">{eyebrow}</span>
        </nav>
        <div className="page-hero-grid reveal">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
          </div>
          <div className="page-hero-aside">
            <span className="page-number" aria-hidden="true">
              {number}
            </span>
            <p>{description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
