const galleryItems = [
  { position: "0% 0%", label: "Classroom Activities" },
  { position: "50% 0%", label: "Sports Events" },
  { position: "100% 0%", label: "Cultural Programs" },
  { position: "0% 100%", label: "Science Lab" },
  { position: "50% 100%", label: "School Library" },
  { position: "100% 100%", label: "School Garden" },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-16 lg:py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
            Visual Tour
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy section-heading">
            Our School Gallery
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <div
              key={item.label}
              className="gallery-item relative aspect-video group cursor-pointer reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
              data-ocid={`gallery.item.${i + 1}`}
            >
              <img
                src="/assets/generated/gallery-collage.dim_1200x800.jpg"
                alt={item.label}
                className="w-full h-full object-cover"
                style={{ objectPosition: item.position }}
              />
              <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-semibold text-sm bg-navy/60 px-3 py-1.5 rounded-full backdrop-blur-sm">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
