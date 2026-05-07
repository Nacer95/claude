"use client";
import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Est-ce que mon équipe doit être technique pour utiliser vos solutions ?",
    a: "Non. Nos automatisations sont conçues pour être utilisées par des non-techniciens. On documente tout, on forme votre équipe et on reste disponibles. Si vous savez utiliser un email, vous saurez utiliser ce qu'on livre.",
  },
  {
    q: "Combien de temps avant de voir des résultats ?",
    a: "Pour un projet Starter, les premières automatisations tournent en 2 semaines. Pour un projet Business, vous avez des résultats visibles dès la fin de la semaine 2 du développement — on livre par itérations.",
  },
  {
    q: "Et si ça ne fonctionne pas comme prévu ?",
    a: "On teste tout en conditions réelles avant livraison. Si un bug apparaît après livraison, il est corrigé gratuitement pendant la période de support (14 à 90 jours selon le plan). On ne disparaît pas.",
  },
  {
    q: "Peut-on automatiser nos outils spécifiques (ERP maison, outils métier) ?",
    a: "Oui, dans la plupart des cas. On commence par vérifier les possibilités techniques lors du diagnostic. Si votre outil a une API ou exporte des données, il y a de grandes chances qu'on puisse l'automatiser.",
  },
  {
    q: "Que se passe-t-il à la fin du contrat ?",
    a: "Vous êtes propriétaire à 100% de tout ce qu'on développe. Le code, les workflows, les agents — tout vous appartient. Vous n'êtes pas dépendant de nous pour que ça continue de fonctionner.",
  },
  {
    q: "Pourquoi ne pas passer directement par ChatGPT ou Make en interne ?",
    a: "Ces outils sont excellents — on les utilise. Mais les configurer correctement, les sécuriser, les connecter à vos systèmes et les maintenir demande du temps et une expertise spécifique. On s'occupe de tout ça pour que vous n'ayez pas à le faire.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="reveal border-b"
      data-delay={String(index * 60)}
      style={{ borderColor: "var(--color-border)" }}
    >
      <button
        className="w-full flex items-center justify-between gap-4 py-6 text-left cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <span className="text-base font-semibold pr-4">{q}</span>
        <span
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200"
          style={{
            background: open ? "var(--color-accent)" : "var(--color-surface)",
            color: open ? "white" : "var(--color-ink)",
          }}
        >
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>
      <div
        className="overflow-hidden transition-all duration-400"
        style={{ maxHeight: open ? "400px" : "0" }}
      >
        <p
          className="pb-6 text-base leading-relaxed"
          style={{ color: "var(--color-muted)" }}
        >
          {a}
        </p>
      </div>
    </div>
  );
}

export function FAQ() {
  const ref = useReveal();

  return (
    <section
      id="faq"
      className="py-32 px-6"
      ref={ref}
      style={{ background: "var(--color-surface)" }}
    >
      <div className="max-w-3xl mx-auto">
        <div className="mb-12 reveal">
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-4"
            style={{ color: "var(--color-accent)" }}
          >
            Questions fréquentes
          </p>
          <h2
            className="font-bold"
            style={{ fontSize: "clamp(36px, 4.5vw, 60px)" }}
          >
            On répond
            <br />
            honnêtement.
          </h2>
        </div>

        <div>
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} {...faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
