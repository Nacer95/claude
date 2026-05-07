"use client";
import { useReveal } from "@/hooks/useReveal";

const steps = [
  {
    num: "01",
    title: "Diagnostic offert",
    duration: "30 min — gratuit",
    description:
      "On cartographie ensemble vos tâches répétitives, vos outils actuels et vos objectifs. On vous dit honnêtement si l'automatisation a du sens pour votre cas.",
    detail: "Pas de jargon technique. Pas de vente forcée.",
  },
  {
    num: "02",
    title: "Proposition sur mesure",
    duration: "3 à 5 jours ouvrés",
    description:
      "Vous recevez une roadmap claire : ce qu'on va automatiser, comment, dans quel ordre, et combien de temps ça prend. Le devis est fixe — pas de mauvaise surprise.",
    detail: "Prix fixe. Périmètre fixé par écrit.",
  },
  {
    num: "03",
    title: "Développement itératif",
    duration: "2 à 5 semaines",
    description:
      "On travaille par sprints d'une semaine. Chaque semaine, vous voyez l'avancement. Vous pouvez tester en conditions réelles avant la livraison finale.",
    detail: "Accès à un espace de suivi en temps réel.",
  },
  {
    num: "04",
    title: "Livraison + 30 jours de suivi",
    duration: "J+0 à J+30",
    description:
      "La solution est livrée, documentée, et votre équipe est formée. On reste disponibles pendant 30 jours pour répondre aux questions et ajuster si besoin.",
    detail: "Support email & visio inclus. Zéro abandon.",
  },
];

export function Process() {
  const ref = useReveal();

  return (
    <section
      id="methode"
      className="py-32 px-6"
      ref={ref}
      style={{ background: "var(--color-surface)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 reveal">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Notre méthode
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2
              className="font-bold"
              style={{ fontSize: "clamp(36px, 4.5vw, 60px)" }}
            >
              Vous savez exactement
              <br />
              dans quoi vous entrez.
            </h2>
            <p
              className="max-w-sm text-base"
              style={{ color: "var(--color-muted)" }}
            >
              Pas de surprise, pas de dérive. Un process rodé, une communication
              transparente du premier au dernier jour.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: "var(--color-border)" }}>
          {steps.map(({ num, title, duration, description, detail }, i) => (
            <div
              key={num}
              className="reveal p-10"
              data-delay={String(i * 80)}
              style={{ background: "var(--color-bg)" }}
            >
              <div className="flex items-start justify-between mb-6">
                <span
                  className="text-5xl font-bold leading-none"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-accent-light)",
                  }}
                >
                  {num}
                </span>
                <span
                  className="text-xs font-semibold px-3 py-1.5 rounded-full border"
                  style={{
                    color: "var(--color-accent)",
                    borderColor: "var(--color-accent-light)",
                    background: "var(--color-accent-light)",
                  }}
                >
                  {duration}
                </span>
              </div>
              <h3
                className="text-xl font-semibold mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {title}
              </h3>
              <p className="text-base mb-4" style={{ color: "var(--color-muted)" }}>
                {description}
              </p>
              <p
                className="text-sm font-medium italic"
                style={{ color: "var(--color-accent)" }}
              >
                {detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
