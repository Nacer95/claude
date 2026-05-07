export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-12 px-6"
      style={{
        background: "var(--color-ink)",
        color: "rgba(255,255,255,0.5)",
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p
            className="text-lg font-bold mb-1"
            style={{
              fontFamily: "var(--font-display)",
              color: "white",
              letterSpacing: "-0.03em",
            }}
          >
            Axon<span style={{ color: "var(--color-accent)" }}>.</span>
          </p>
          <p className="text-sm">Agence IA & Automatisation</p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6">
          {[
            ["Services", "#services"],
            ["Notre méthode", "#methode"],
            ["Résultats", "#resultats"],
            ["FAQ", "#faq"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm transition-colors duration-200 hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-center md:text-right">
          © {year} Axon. Tous droits réservés.
          <br />
          <a href="#" className="hover:text-white transition-colors duration-200">
            Mentions légales
          </a>
          {" · "}
          <a href="#" className="hover:text-white transition-colors duration-200">
            Confidentialité
          </a>
        </p>
      </div>
    </footer>
  );
}
