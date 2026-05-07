"use client";
import { useReveal } from "@/hooks/useReveal";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Ce qui m'a convaincu, c'est la transparence totale : on savait à chaque étape ce qui allait se passer, combien ça coûtait et pourquoi. Résultat : 5 heures récupérées chaque semaine pour mes commerciaux.",
    name: "Marc Deschamps",
    role: "Directeur commercial, Lintral SAS",
    initials: "MD",
  },
  {
    quote:
      "J'avais peur que ce soit trop technique pour mon équipe. Axon a tout documenté, formé mes collaborateurs en 2h et le système tourne tout seul depuis 4 mois. Impeccable.",
    name: "Sophie Aubert",
    role: "Fondatrice, Agence Prisme",
    initials: "SA",
  },
  {
    quote:
      "Le diagnostic gratuit m'a suffi à comprendre où était la valeur. Pas de bullshit, pas de sur-vente. Ils ont livré exactement ce qui était prévu, dans les délais.",
    name: "Karim Benali",
    role: "CEO, Flexora Group",
    initials: "KB",
  },
];

export function Testimonials() {
  const ref = useReveal();

  return (
    <section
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
            Témoignages
          </p>
          <h2
            className="font-bold"
            style={{ fontSize: "clamp(36px, 4.5vw, 60px)" }}
          >
            Ce que disent
            <br />
            nos clients.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ quote, name, role, initials }, i) => (
            <div
              key={name}
              className="reveal flex flex-col p-8 rounded-[var(--radius-lg)] border"
              data-delay={String(i * 90)}
              style={{
                borderColor: "var(--color-border)",
                background: "var(--color-bg)",
              }}
            >
              <Quote
                size={24}
                strokeWidth={1.5}
                className="mb-6 flex-shrink-0"
                style={{ color: "var(--color-accent)" }}
              />
              <p
                className="text-base flex-1 mb-8 leading-relaxed"
                style={{ color: "var(--color-ink)" }}
              >
                &ldquo;{quote}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0"
                  style={{ background: "var(--color-accent)", color: "white" }}
                >
                  {initials}
                </div>
                <div>
                  <p className="text-sm font-semibold">{name}</p>
                  <p className="text-xs" style={{ color: "var(--color-muted)" }}>
                    {role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
