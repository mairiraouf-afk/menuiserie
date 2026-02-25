import "./App.css";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui, Arial", padding: 16, maxWidth: 900, margin: "0 auto" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, position: "sticky", top: 0, background: "white", padding: "12px 0" }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 18 }}>TOP MENUISERIE</div>
          <div style={{ fontSize: 13, opacity: 0.7 }}>M. SAKREDIN — Artisan menuisier</div>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <a
            href="tel:+33676952359"
            style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #ddd", textDecoration: "none" }}
          >
            📞 Appeler
          </a>
          <a
            href="https://wa.me/33676952359"
            target="_blank"
            rel="noreferrer"
            style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #ddd", textDecoration: "none" }}
          >
            💬 WhatsApp
          </a>
        </div>
      </header>

      <main style={{ display: "grid", gap: 18 }}>
        <section style={{ padding: 16, borderRadius: 16, border: "1px solid #eee" }}>
          <h1 style={{ margin: 0, fontSize: 24 }}>Menuiserie sur mesure</h1>
          <p style={{ marginTop: 8, opacity: 0.8, lineHeight: 1.5 }}>
            Agencement intérieur / extérieur, installation de cuisine, portes, volets & dressings, pose de terrasse.
            Contactez-nous pour un devis.
          </p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
            <a
              href="tel:+33676952359"
              style={{ padding: "12px 14px", borderRadius: 14, background: "black", color: "white", textDecoration: "none" }}
            >
              📞 Appeler maintenant
            </a>
            <a
              href="mailto:top.menuiserie.artisan@gmail.com"
              style={{ padding: "12px 14px", borderRadius: 14, border: "1px solid #ddd", textDecoration: "none" }}
            >
              ✉️ Envoyer un email
            </a>
          </div>
        </section>

        <section id="services" style={{ padding: 16, borderRadius: 16, border: "1px solid #eee" }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Services</h2>
          <ul style={{ marginTop: 10, paddingLeft: 18, lineHeight: 1.8 }}>
            <li>Menuiserie sur mesure</li>
            <li>Agencement intérieur / extérieur</li>
            <li>Installation de cuisine</li>
            <li>Portes, volets & dressings</li>
            <li>Pose de terrasse</li>
          </ul>
        </section>

        <section id="contact" style={{ padding: 16, borderRadius: 16, border: "1px solid #eee" }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Contact</h2>
          <p style={{ marginTop: 10, opacity: 0.8 }}>
            Téléphone : <a href="tel:+33676952359">06 76 95 23 59</a><br />
            Email : <a href="mailto:top.menuiserie.artisan@gmail.com">top.menuiserie.artisan@gmail.com</a>
          </p>
        </section>

        <footer style={{ padding: 16, borderRadius: 16, border: "1px solid #eee", opacity: 0.8, fontSize: 13 }}>
          © {new Date().getFullYear()} TOP MENUISERIE — Artisan menuisier
        </footer>
      </main>
    </div>
  );
}
