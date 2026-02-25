import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <div className="font-serif text-xl sm:text-2xl font-bold text-wood-800">
              TOP MENUISERIE
            </div>
            <div className="text-xs sm:text-sm text-anthracite-600">
              M. SAKREDIN — Artisan menuisier
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('accueil')}
              className="text-anthracite-700 hover:text-wood-700 transition-colors font-medium"
              aria-label="Aller à la section Accueil"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection('realisations')}
              className="text-anthracite-700 hover:text-wood-700 transition-colors font-medium"
              aria-label="Aller à la section Réalisations"
            >
              Réalisations
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-anthracite-700 hover:text-wood-700 transition-colors font-medium"
              aria-label="Aller à la section Services"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-anthracite-700 hover:text-wood-700 transition-colors font-medium"
              aria-label="Aller à la section Contact"
            >
              Contact
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-wood-700 hover:bg-wood-800 text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-md hover:shadow-lg"
              aria-label="Demander un devis"
            >
              Demander un devis
            </button>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-anthracite-700 hover:bg-beige-100 transition-colors"
            aria-label="Ouvrir le menu"
            aria-expanded={isMenuOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <button
              onClick={() => scrollToSection('accueil')}
              className="block w-full text-left px-4 py-2 text-anthracite-700 hover:bg-beige-100 rounded-lg transition-colors"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection('realisations')}
              className="block w-full text-left px-4 py-2 text-anthracite-700 hover:bg-beige-100 rounded-lg transition-colors"
            >
              Réalisations
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left px-4 py-2 text-anthracite-700 hover:bg-beige-100 rounded-lg transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-4 py-2 text-anthracite-700 hover:bg-beige-100 rounded-lg transition-colors"
            >
              Contact
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-4 py-2 bg-wood-700 hover:bg-wood-800 text-white rounded-lg transition-colors font-medium mt-2"
            >
              Demander un devis
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
