export default function DirectorMessage() {
  return (
    <section id="director" className="py-16 lg:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest mb-2">
            Leadership
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy section-heading">
            Director&#39;s Message
          </h2>
        </div>
        <div className="bg-navy rounded-3xl p-8 lg:p-12 reveal">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
            <div className="flex-shrink-0 text-center">
              <img
                src="/assets/generated/director-mukesh-kaushik.dim_400x400.jpg"
                alt="Director Mr. Mukesh Kaushik"
                className="w-36 h-36 lg:w-44 lg:h-44 rounded-full object-cover border-4 border-gold shadow-lg mx-auto"
              />
              <div className="mt-4">
                <div className="text-white font-bold text-lg">
                  MR. MUKESH KAUSHIK
                </div>
                <div className="text-gold text-sm font-medium">Director</div>
                <div className="text-white/50 text-xs mt-1">
                  RES. National Public School
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="text-gold text-6xl leading-none mb-4">
                &ldquo;
              </div>
              <blockquote className="text-white text-base lg:text-lg leading-relaxed font-light italic mb-6">
                At RES. NATIONAL PUBLIC SCHOOL, we are committed to providing
                quality education and shaping the future of our students with
                discipline, knowledge, and values. Our goal is to create a
                strong foundation for every child to succeed in life.
              </blockquote>
              <div className="text-gold text-6xl leading-none text-right mb-4">
                &rdquo;
              </div>
              <div className="flex items-center gap-3">
                <div className="h-0.5 w-12 bg-gold" />
                <span className="text-white/60 text-sm">
                  Director&#39;s Vision for Excellence
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
