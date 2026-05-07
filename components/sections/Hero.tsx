"use client";
import { useEffect, useRef } from "react";
import { Button } from "../ui/Button";
import { ArrowRight, ChevronDown } from "lucide-react";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>("[data-enter]");
    items.forEach((item, i) => {
      item.style.opacity = "0";
      item.style.transform = "translateY(24px)";
      setTimeout(() => {
        item.style.transition = "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)";
        item.style.opacity = "1";
        item.style.transform = "translateY(0)";
      }, 120 + i * 110);
    });
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-20 px-6"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          opacity: 0.4,
        }}
      />

      <div className="relative max-w-6xl mx-auto w-full">
        {/* Eyebrow */}
        <div data-enter className="flex items-center gap-3 mb-8">
          <span
            className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full border"
            style={{
              color: "var(--color-accent)",
              borderColor: "var(--color-accent-light)",
              background: "var(--color-accent-light)",
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: "var(--color-accent)" }}
            />
            Agence IA & Automatisation
          </span>
        </div>

        {/* Main headline */}
        <h1
          data-enter
          className="font-bold mb-8"
          style={{ fontSize: "clamp(48px, 7vw, 96px)" }}
        >
          Automatisez
          <br />
          <span style={{ color: "var(--color-accent)" }}>l&apos;opérationnel.</span>
          <br />
          <span style={{ color: "var(--color-muted)" }}>Concentrez-vous</span>
          <br />
          sur l&apos;essentiel.
        </h1>

        {/* Sub */}
        <p
          data-enter
          className="max-w-xl text-lg mb-10"
          style={{ color: "var(--color-muted)", lineHeight: "1.8" }}
        >
          Nous concevons des agents IA et des workflows d&apos;automatisation sur
          mesure pour les PME qui veulent reprendre le contrôle de leur temps et
          scaler sans recruter.
        </p>

        {/* CTAs */}
        <div data-enter className="flex flex-wrap items-center gap-4">
          <Button as="a" href="#contact" size="lg">
            Réserver un appel gratuit
            <ArrowRight size={18} />
          </Button>
          <Button as="a" href="#resultats" size="lg" variant="ghost">
            Voir nos résultats
          </Button>
        </div>

        {/* Trust line */}
        <p
          data-enter
          className="mt-6 text-sm"
          style={{ color: "var(--color-muted)" }}
        >
          Appel de 30 min sans engagement — réponse sous 24h
        </p>

        {/* Metrics strip */}
        <div
          data-enter
          className="mt-20 pt-8 grid grid-cols-2 md:grid-cols-4 gap-8"
          style={{ borderTop: "0.5px solid var(--color-border)" }}
        >
          {[
            { n: "50+", label: "automatisations livrées" },
            { n: "40h", label: "économisées / semaine en moyenne" },
            { n: "3 sem.", label: "délai moyen de livraison" },
            { n: "100%", label: "des projets livrés dans les délais" },
          ].map(({ n, label }) => (
            <div key={n}>
              <p
                className="text-4xl font-bold mb-1"
                style={{ fontFamily: "var(--font-display)", color: "var(--color-accent)" }}
              >
                {n}
              </p>
              <p className="text-sm" style={{ color: "var(--color-muted)" }}>
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#services"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 hover:opacity-70 transition-opacity"
      >
        <ChevronDown size={20} style={{ color: "var(--color-ink)" }} />
      </a>
    </section>
  );
}
