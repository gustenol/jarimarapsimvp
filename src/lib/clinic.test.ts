import { describe, expect, it } from "vitest";
import { clinic, contactMessage, whatsappUrl } from "./clinic";

describe("Professional contact", () => {
  it("uses the professional registration supplied in the brief", () => {
    expect(clinic.registration).toBe("CRP 03/32071");
  });
  it("does not create a WhatsApp destination without a valid number", () => {
    expect(whatsappUrl("")).toBeNull();
    expect(whatsappUrl("(71) 99999-9999")).toBeNull();
  });
  it("includes only the discreet introductory message in WhatsApp", () => {
    const url = whatsappUrl("55 71 98888-7777");
    expect(url?.split("?")[0]).toBe("https://wa.me/5571988887777");
    expect(new URL(url ?? "https://example.com").searchParams.get("text")).toBe(contactMessage);
    expect(contactMessage).toBe(
      "Olá, Jarimara! Vim pelo seu site e gostaria de saber mais informações sobre o atendimento psicológico.",
    );
  });
});
