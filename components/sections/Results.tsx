"use client";
import { useReveal } from "@/hooks/useReveal";

const cases = [
  {
    sector: "Cabinet de conseil",
    challenge: "Les consultants passaient 6h/semaine à compiler des rapports manuellement.",
    solution: "Agent IA connecté à leur CRM : collecte, structure et envoie les rapports automatiquement chaque lundi matin.",
    result: "6h → 0h. Économie de 288h/an par consultant.",
    metric: "−6h/sem.",
  },
  {
    sector: "E-commerce B2B",
    challenge: "Traitement manuel des commandes entre Shopify, leur ERP et leur transporteur.",
    solution: "Workflow automatisé : dès qu'une commande est confirmée, tout se synchronise en temps réel.",
    result: "Délai de traitement réduit de 4h à 12 minutes. Zéro erreur de saisie.",
    metric: "−95% erreurs",
  },
  {
    sector: "Agence immobilière",
    challenge: "Qualification des leads entrants prenant 45 min par contact.",
    solution: "Agent IA qui répond, qualifie, planifie les visites et envoie les documents au bon moment.",
    result: "Temps de réponse < 3 min. Taux de conversion +28%.",
    metric: "+28% conversion",
  },
];

export function Results() {
  const ref = useReveal();

  return (
    <section id="resultats" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 reveal">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Résultats concrets
          </p>
          <h2
            className="font-bold"
            style={{ fontSize: "clamp(36px, 4.5vw, 60px)" }}
          >
            Des chiffres,
            <br />
            pas des promesses.
          </h2>
        </div>

        <div className="flex flex-col gap-6">
          {cases.map(({ sector, challenge, solution, result, metric }, i) => (
            <div
              key={sector}
              className="reveal grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] gap-0 rounded-[var(--radius-lg)] border overflow-hidden"
              data-delay={String(i * 100)}
              style={{ borderColor: "var(--color-border)" }}
            >
              {/* Left: sector + metric */}
              <div
                className="p-8 flex flex-col justify-between"
                style={{ background: "var(--color-accent)", color: "white" }}
              >
                <span className="text-xs font-semibold uppercase tracking-widest opacity-70">
                  {sector}
                </span>
                <p className="text-3xl font-bold mt-4" style={{ fontFamily: "var(--font-display)" }}>
                  {metric}
                </p>
              </div>

              {/* Middle: challenge + solution */}
              <div
                className="p-8 flex flex-col gap-4"
                style={{ background: "var(--color-surface)", borderLeft: "0.5px solid var(--color-border)", borderRight: "0.5px solid var(--color-border)" }}
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--color-muted)" }}>
                    Problème
                  </p>
                  <p className="text-base">{challenge}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--color-accent)" }}>
                    Solution
                  </p>
                  <p className="text-base" style={{ color: "var(--color-muted)" }}>{solution}</p>
                </div>
              </div>

              {/* Right: result */}
              <div className="p-8 flex flex-col justify-center" style={{ background: "var(--color-bg)" }}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--color-muted)" }}>
                  Résultat
                </p>
                <p className="text-base font-medium">{result}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
