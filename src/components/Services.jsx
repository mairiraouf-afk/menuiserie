import { services } from '../data/services';

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-wood-800 mb-4">
            Nos Services
          </h2>
          <p className="text-lg text-anthracite-600 max-w-2xl mx-auto">
            Des solutions sur-mesure pour tous vos projets en menuiserie
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
             className="bg-beige-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-beige-200 hover:border-wood-300 text-center"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300 flex justify-center">
                {service.icon}
              </div>
              <h3 className="font-serif text-2xl font-semibold text-wood-800 mb-3">
                {service.title}
              </h3>
              <p className="text-anthracite-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
