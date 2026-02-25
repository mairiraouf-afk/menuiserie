import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-wood-800 mb-4">
            Témoignages Clients
          </h2>
          <p className="text-lg text-anthracite-600 max-w-2xl mx-auto">
            La satisfaction de nos clients est notre priorité
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-beige-50 rounded-2xl p-8 border border-beige-200 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-500 text-xl">⭐</span>
                ))}
              </div>
              <p className="text-anthracite-700 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              <div className="border-t border-beige-200 pt-4">
                <p className="font-semibold text-wood-800">{testimonial.name}</p>
                <p className="text-sm text-anthracite-600">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
