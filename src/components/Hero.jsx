export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="accueil"
      className="relative min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20"
      style={{
        background: 'linear-gradient(135deg, #8b6b4d 0%, #6d5440 50%, #5a4635 100%)',
        backgroundImage: `
          repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(0,0,0,.05) 35px, rgba(0,0,0,.05) 70px),
          linear-gradient(135deg, #8b6b4d 0%, #6d5440 50%, #5a4635 100%)
        `
      }}
    >
      <div className="max-w-4xl mx-auto text-center text-white">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          L'art du bois sur-mesure
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-10 text-beige-100 max-w-2xl mx-auto">
          Création de meubles, pose de parquets et aménagements extérieurs.
          <br />
          Un savoir-faire artisanal au service de vos projets.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={scrollToContact}
            className="bg-white text-wood-800 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-beige-100 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            aria-label="Demander un devis"
          >
            Demander un devis
          </button>
          
          <div className="flex gap-3">
            <a
              href="tel:+33676952359"
              className="bg-white/10 backdrop-blur-sm text-white px-6 py-4 rounded-lg font-medium hover:bg-white/20 transition-all border border-white/20 flex items-center gap-2"
              aria-label="Appeler au 06 76 95 23 59"
            >
              <span>📞</span>
              <span className="hidden sm:inline">Appeler</span>
            </a>
            <a
              href="https://wa.me/33676952359"
              target="_blank"
              rel="noreferrer"
              className="bg-white/10 backdrop-blur-sm text-white px-6 py-4 rounded-lg font-medium hover:bg-white/20 transition-all border border-white/20 flex items-center gap-2"
              aria-label="Contacter sur WhatsApp"
            >
              <span>💬</span>
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
