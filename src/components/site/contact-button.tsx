import type { ReactNode } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { clinic, contactMessage, whatsappUrl } from "@/lib/clinic";

export function ContactButton({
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
  if (url) {
    return (
      <Button asChild variant={variant} className={className} aria-label={label}>
        <a href={url} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      </Button>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={variant} className={className} aria-label={label}>
          {children}
        </Button>
      </DialogTrigger>
      <DialogContent className="contact-content">
        <p className="section-label">Contato profissional</p>
        <DialogTitle className="contact-title">Contato com Jarimara Pires</DialogTitle>
        <DialogDescription className="contact-description">
          Podemos conversar por e-mail sobre o atendimento, os horários disponíveis e os honorários,
          no seu tempo.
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
