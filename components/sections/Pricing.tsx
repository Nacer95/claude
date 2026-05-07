"use client";
import { useReveal } from "@/hooks/useReveal";
import { Button } from "../ui/Button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "1 500€",
    sub: "paiement unique",
    description: "Pour tester l'automatisation sur un cas d'usage précis.",
    features: [
      "1 workflow ou agent IA",
      "Diagnostic inclus",
      "Livraison en 2 semaines",
      "14 jours de support post-livraison",
      "Documentation complète",
    ],
    cta: "Commencer",
    featured: false,
  },
  {
    name: "Business",
    price: "4 500€",
    sub: "paiement unique",
    description: "Pour automatiser un process complet et transformer votre opérationnel.",
    features: [
      "Jusqu'à 5 workflows / agents",
      "Intégration multi-outils",
      "Livraison en 4 semaines",
      "30 jours de support inclus",
      "Formation équipe (2h)",
      "Tableau de bord de suivi",
    ],
    cta: "Choisir Business",
    featured: true,
  },
  {
    name: "Sur mesure",
    price: "Sur devis",
    sub: "projets complexes",
    description: "Pour les projets ambitieux qui nécessitent une architecture personnalisée.",
    features: [
      "Automatisations illimitées",
      "Accompagnement dédié",
      "Délais adaptés au projet",
      "3 mois de suivi inclus",
      "SLA disponible",
      "Intégration systèmes legacy",
    ],
    cta: "Nous contacter",
    featured: false,
  },
];

export function Pricing() {
  const ref = useReveal();

  return (
    <section className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Tarifs
          </p>
          <h2
            className="font-bold mb-4"
            style={{ fontSize: "clamp(36px, 4.5vw, 60px)" }}
          >
            Transparent,
            <br />
            sans mauvaise surprise.
          </h2>
          <p className="text-base" style={{ color: "var(--color-muted)" }}>
            Prix fixe. Périmètre défini avant de commencer. Pas de régie.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map(({ name, price, sub, description, features, cta, featured }, i) => (
            <div
              key={name}
              className="reveal rounded-[var(--radius-lg)] border p-8 flex flex-col transition-all duration-300"
              data-delay={String(i * 80)}
              style={{
                borderColor: featured ? "var(--color-accent)" : "var(--color-border)",
                background: featured ? "var(--color-accent)" : "var(--color-bg)",
                color: featured ? "white" : "inherit",
              }}
            >
              {featured && (
                <span
                  className="self-start text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6"
                  style={{ background: "rgba(255,255,255,0.2)", color: "white" }}
                >
                  Le plus populaire
                </span>
              )}
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-2"
                style={{ color: featured ? "rgba(255,255,255,0.6)" : "var(--color-muted)" }}
              >
                {name}
              </p>
              <p
                className="text-4xl font-bold mb-1"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {price}
              </p>
              <p
                className="text-sm mb-6"
                style={{ color: featured ? "rgba(255,255,255,0.65)" : "var(--color-muted)" }}
              >
                {sub}
              </p>
              <p
                className="text-sm mb-8 pb-8"
                style={{
                  color: featured ? "rgba(255,255,255,0.8)" : "var(--color-muted)",
                  borderBottom: `0.5px solid ${featured ? "rgba(255,255,255,0.2)" : "var(--color-border)"}`,
                }}
              >
                {description}
              </p>
              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check
                      size={16}
                      className="flex-shrink-0 mt-0.5"
                      style={{ color: featured ? "rgba(255,255,255,0.8)" : "var(--color-accent)" }}
                    />
                    <span style={{ color: featured ? "rgba(255,255,255,0.9)" : "inherit" }}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <Button
                as="a"
                href="#contact"
                variant={featured ? "ghost" : "primary"}
                className={
                  featured
                    ? "border-white text-white hover:bg-white hover:text-[var(--color-accent)]"
                    : ""
                }
              >
                {cta}
              </Button>
            </div>
          ))}
        </div>

        <p
          className="text-center text-sm mt-8 reveal"
          style={{ color: "var(--color-muted)" }}
        >
          Tous les prix sont HT. Un acompte de 50% est demandé au démarrage, solde à la livraison.
        </p>
      </div>
    </section>
  );
}
