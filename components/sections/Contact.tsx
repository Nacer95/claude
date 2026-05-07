"use client";
import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { Button } from "../ui/Button";
import { ArrowRight, Mail, Clock, Shield } from "lucide-react";

export function Contact() {
  const ref = useReveal();
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputClass =
    "w-full px-4 py-3 text-base border rounded-[var(--radius-md)] outline-none transition-all duration-200";

  const inputStyle = {
    background: "var(--color-bg)",
    borderColor: "var(--color-border)",
    color: "var(--color-ink)",
    fontFamily: "var(--font-sans)",
  };

  return (
    <section id="contact" className="py-32 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          {/* Left */}
          <div className="reveal">
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: "var(--color-accent)" }}
            >
              Contact
            </p>
            <h2
              className="font-bold mb-6"
              style={{ fontSize: "clamp(36px, 4.5vw, 60px)" }}
            >
              Parlons de
              <br />
              votre projet.
            </h2>
            <p
              className="text-base mb-10"
              style={{ color: "var(--color-muted)", lineHeight: "1.8" }}
            >
              Un appel de 30 minutes suffit à comprendre si on peut vous aider,
              et comment. Gratuit, sans engagement, sans relance commerciale
              agressive.
            </p>

            <div className="flex flex-col gap-6">
              {[
                {
                  icon: Clock,
                  title: "Réponse sous 24h",
                  desc: "On vous recontacte le jour ouvré suivant.",
                },
                {
                  icon: Mail,
                  title: "contact@axon.ai",
                  desc: "Pour toute question avant même de remplir le formulaire.",
                },
                {
                  icon: Shield,
                  title: "Données sécurisées",
                  desc: "Vos informations restent confidentielles et ne sont jamais partagées.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-[var(--radius-md)] flex items-center justify-center flex-shrink-0"
                    style={{ background: "var(--color-accent-light)", color: "var(--color-accent)" }}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="text-sm" style={{ color: "var(--color-muted)" }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div
            className="reveal p-8 md:p-10 rounded-[var(--radius-lg)] border"
            data-delay="100"
            style={{
              borderColor: "var(--color-border)",
              background: "var(--color-surface)",
            }}
          >
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ background: "var(--color-accent-light)", color: "var(--color-accent)" }}
                >
                  <ArrowRight size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-3">Message envoyé !</h3>
                <p className="text-base" style={{ color: "var(--color-muted)" }}>
                  On vous recontacte sous 24h pour planifier un appel.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-widest" style={{ color: "var(--color-muted)" }}>
                      Prénom & Nom
                    </label>
                    <input
                      type="text"
                      className={inputClass}
                      style={inputStyle}
                      placeholder="Marie Dupont"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                      onFocus={(e) => (e.target.style.borderColor = "var(--color-accent)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--color-border)")}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-2 uppercase tracking-widest" style={{ color: "var(--color-muted)" }}>
                      Entreprise
                    </label>
                    <input
                      type="text"
                      className={inputClass}
                      style={inputStyle}
                      placeholder="Acme SAS"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      onFocus={(e) => (e.target.style.borderColor = "var(--color-accent)")}
                      onBlur={(e) => (e.target.style.borderColor = "var(--color-border)")}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-widest" style={{ color: "var(--color-muted)" }}>
                    Email professionnel
                  </label>
                  <input
                    type="email"
                    className={inputClass}
                    style={inputStyle}
                    placeholder="marie@acme.fr"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    onFocus={(e) => (e.target.style.borderColor = "var(--color-accent)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--color-border)")}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-2 uppercase tracking-widest" style={{ color: "var(--color-muted)" }}>
                    Décrivez votre besoin
                  </label>
                  <textarea
                    className={inputClass}
                    style={{ ...inputStyle, resize: "vertical" }}
                    rows={4}
                    placeholder="Quelle tâche répétitive vous coûte le plus de temps ? Quels outils utilisez-vous ?"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    onFocus={(e) => (e.target.style.borderColor = "var(--color-accent)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--color-border)")}
                  />
                </div>
                <Button type="submit" size="lg" className="w-full mt-2">
                  Envoyer & réserver un appel
                  <ArrowRight size={18} />
                </Button>
                <p className="text-xs text-center" style={{ color: "var(--color-muted)" }}>
                  En soumettant ce formulaire, vous acceptez notre politique de confidentialité.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
