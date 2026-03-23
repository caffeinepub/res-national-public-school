export default function PrincipalMessage() {
  return (
    <section id="principal" className="py-16 lg:py-24 bg-navy">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 reveal">
          <p className="text-gold font-semibold text-sm uppercase tracking-widest">
            Leadership
          </p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-12 text-center reveal">
          <img
            src="/assets/generated/principal.dim_400x400.jpg"
            alt="School Principal"
            className="w-28 h-28 rounded-full object-cover border-4 border-gold shadow-gold mx-auto mb-6"
          />
          <div className="text-gold text-4xl mb-4">&ldquo;</div>
          <blockquote className="text-white text-lg lg:text-xl leading-relaxed font-light max-w-2xl mx-auto mb-6 italic">
            Our mission is to nurture every student&apos;s unique potential and
            build character alongside academic excellence. We believe in
            creating leaders of tomorrow who are not just academically strong,
            but compassionate, responsible, and ready to face the world.
          </blockquote>
          <div className="h-px w-16 bg-gold mx-auto mb-5" />
          <div className="text-white font-bold text-lg">
            Mr. Rajesh Kumar Singh
          </div>
          <div className="text-gold text-sm">
            Principal, RES. National Public School
          </div>
          <div className="text-white/40 text-xs mt-1">
            M.A., B.Ed. | 15+ Years in Education
          </div>
        </div>
      </div>
    </section>
  );
}
