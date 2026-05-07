"use client";
import { useReveal } from "@/hooks/useReveal";
import { Bot, Workflow, Plug, GraduationCap } from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "Agents IA sur mesure",
    description:
      "Des agents autonomes qui traitent emails, qualifient des leads, rédigent des rapports ou gèrent le support client — 24h/24, sans erreur.",
    outcomes: ["Qualification leads automatique", "Support client niveau 1", "Rédaction de rapports"],
  },
  {
    icon: Workflow,
    title: "Workflows d'automatisation",
    description:
      "Connectez vos outils entre eux. CRM, comptabilité, communication, facturation — vos données circulent sans intervention manuelle.",
    outcomes: ["Zapier / Make / n8n", "Sync CRM ↔ facturation", "Alertes intelligentes"],
  },
  {
    icon: Plug,
    title: "Intégration & déploiement",
    description:
      "Nous gérons l'intégration technique complète. Vous n'avez pas à comprendre l'API — vous avez juste à utiliser le résultat.",
    outcomes: ["Zéro compétence technique requise", "Documentation fournie", "Tests en conditions réelles"],
  },
  {
    icon: GraduationCap,
    title: "Formation & suivi",
    description:
      "Votre équipe apprend à utiliser et maintenir les outils. Nous restons disponibles 30 jours après la livraison.",
    outcomes: ["30 jours de support inclus", "Sessions de formation", "Documentation interne"],
  },
];

export function Services() {
  const ref = useReveal();

  return (
    <section id="services" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16 reveal">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Ce qu&apos;on fait
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2
              className="font-bold"
              style={{ fontSize: "clamp(36px, 4.5vw, 60px)" }}
            >
              Nos services
            </h2>
            <p
              className="max-w-sm text-base"
              style={{ color: "var(--color-muted)" }}
            >
              Chaque service est calibré pour générer un retour mesurable.
              Pas de promesses floues.
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map(({ icon: Icon, title, description, outcomes }, i) => (
            <div
              key={title}
              className="reveal group p-8 rounded-[var(--radius-lg)] border transition-all duration-300 cursor-default"
              data-delay={String(i * 80)}
              style={{
                borderColor: "var(--color-border)",
                background: "var(--color-surface)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "var(--color-accent)";
                el.style.background = "var(--color-white)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "var(--color-border)";
                el.style.background = "var(--color-surface)";
              }}
            >
              <div
                className="inline-flex items-center justify-center w-12 h-12 rounded-[var(--radius-md)] mb-6"
                style={{ background: "var(--color-accent-light)", color: "var(--color-accent)" }}
              >
                <Icon size={22} strokeWidth={1.8} />
              </div>
              <h3
                className="text-xl font-semibold mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {title}
              </h3>
              <p className="text-base mb-6" style={{ color: "var(--color-muted)" }}>
                {description}
              </p>
              <ul className="flex flex-col gap-2">
                {outcomes.map((o) => (
                  <li key={o} className="flex items-center gap-2 text-sm font-medium">
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "var(--color-accent)" }}
                    />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
