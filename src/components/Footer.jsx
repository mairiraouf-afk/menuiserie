export default function Footer() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-anthracite-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">TOP MENUISERIE</h3>
            <p className="text-anthracite-300 mb-4">
              M. SAKREDIN — Artisan menuisier
            </p>
            <p className="text-sm text-anthracite-400">
              Spécialisé dans la menuiserie sur-mesure, la pose de parquets et les aménagements extérieurs.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('accueil')}
                  className="text-anthracite-300 hover:text-white transition-colors text-sm"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('realisations')}
                  className="text-anthracite-300 hover:text-white transition-colors text-sm"
                >
                  Réalisations
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-anthracite-300 hover:text-white transition-colors text-sm"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-anthracite-300 hover:text-white transition-colors text-sm"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-anthracite-300">
              <li>
                <a href="tel:+33676952359" className="hover:text-white transition-colors">
                  📞 06 76 95 23 59
                </a>
              </li>
              <li>
                <a href="mailto:top.menuiserie.artisan@gmail.com" className="hover:text-white transition-colors break-all">
                  ✉️ top.menuiserie.artisan@gmail.com
                </a>
              </li>
              <li className="mt-4">
                <a
                  href="https://wa.me/33676952359"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  💬 WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-anthracite-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-anthracite-400">
            <p>
              © {new Date().getFullYear()} TOP MENUISERIE — Tous droits réservés
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                Mentions légales
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Politique de confidentialité
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
