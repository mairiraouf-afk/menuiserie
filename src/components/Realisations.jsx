import { useState } from "react";

export default function Realisations() {
  const [failedImages, setFailedImages] = useState(new Set());

  const handleImageError = (title) => {
    setFailedImages((prev) => new Set(prev).add(title));
    console.warn(`[Realisations] Image non chargée: ${title}`);
  };

  const projects = [
    {
      title: "Cuisine sur-mesure",
      src: "/images/cuisine.jpg",
    },
    {
      title: "Dressing personnalisé",
      src: "/images/dressing.jpg",
    },
    {
      title: "Porte intérieure",
      src: "/images/porte.jpg",
    },
    {
      title: "Terrasse en bois",
      src: "/images/terrasse.jpg",
    },
    {
      title: "Meuble TV sur-mesure",
      src: "/images/meuble-tv.jpg",
    },
    {
      title: "Escalier sur-mesure",
      src: "/images/escalier.jpg",
    },
  ];

  return (
    <section id="realisations" className="py-20 px-4 bg-beige-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-serif text-center mb-12 text-wood-800">
          Nos Réalisations
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-white"
            >
              {failedImages.has(project.title) ? (
                <div className="w-full h-64 bg-wood-200 flex items-center justify-center text-wood-600 text-sm">
                  Image non disponible
                </div>
              ) : (
                <img
                  src={project.src}
                  alt={project.title}
                  className="w-full h-64 object-cover"
                  onError={() => handleImageError(project.title)}
                />
              )}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-anthracite-700">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
