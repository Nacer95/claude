"use client";
import { useReveal } from "@/hooks/useReveal";
import { Button } from "../ui/Button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  const ref = useReveal();

  return (
    <section
      className="py-32 px-6"
      ref={ref}
      style={{ background: "var(--color-accent)" }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <p
          className="reveal text-sm font-semibold uppercase tracking-widest mb-6 opacity-70"
          style={{ color: "white" }}
        >
          Prêt à passer à l&apos;action ?
        </p>
        <h2
          className="reveal font-bold mb-6"
          data-delay="80"
          style={{
            fontSize: "clamp(40px, 5.5vw, 72px)",
            color: "white",
          }}
        >
          Une heure investie maintenant
          <br />
          peut vous en faire gagner des milliers.
        </h2>
        <p
          className="reveal text-lg mb-10 max-w-xl mx-auto"
          data-delay="160"
          style={{ color: "rgba(255,255,255,0.75)", lineHeight: "1.8" }}
        >
          Réservez un appel de diagnostic gratuit. Si on ne peut pas vous aider,
          on vous le dira franchement — et on vous orientera vers la bonne solution.
        </p>
        <div
          className="reveal flex flex-wrap items-center justify-center gap-4"
          data-delay="240"
        >
          <Button
            as="a"
            href="#contact"
            size="lg"
            className="bg-white text-[var(--color-accent)] hover:bg-[#F0F0FF]"
          >
            Réserver mon appel gratuit
            <ArrowRight size={18} />
          </Button>
          <Button
            as="a"
            href="#services"
            size="lg"
            className="border-white text-white hover:bg-white/10"
            variant="ghost"
          >
            Voir nos services
          </Button>
        </div>
      </div>
    </section>
  );
}
