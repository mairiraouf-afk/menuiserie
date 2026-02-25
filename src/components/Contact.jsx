export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-beige-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-wood-800 mb-4">
            Contactez-nous
          </h2>
          <p className="text-lg text-anthracite-600 max-w-2xl mx-auto">
            Appelez-nous ou envoyez-nous un email pour discuter de votre projet.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            <div className="flex items-start gap-4">
              <div className="text-2xl">📞</div>
              <div>
                <h3 className="font-semibold text-wood-800 mb-1">Téléphone</h3>
                <a
                  href="tel:+33676952359"
                  className="text-anthracite-600 hover:text-wood-700 transition-colors"
                >
                  06 76 95 23 59
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-2xl">✉️</div>
              <div>
                <h3 className="font-semibold text-wood-800 mb-1">Email</h3>
                <a
                  href="mailto:top.menuiserie.artisan@gmail.com"
                  className="text-anthracite-600 hover:text-wood-700 transition-colors break-all"
                >
                  top.menuiserie.artisan@gmail.com
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
