export default function LuxuryPreview() {
  return (
    <div className="h-full overflow-y-auto bg-[#090909] text-white">
      {/* Browser Bar */}
      <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-white/10 bg-black/80 px-4 py-3 backdrop-blur-xl">
        <div className="h-3 w-3 rounded-full bg-red-500" />
        <div className="h-3 w-3 rounded-full bg-yellow-500" />
        <div className="h-3 w-3 rounded-full bg-green-500" />

        <div className="ml-4 flex-1 rounded-full bg-white/5 px-4 py-1 text-xs text-white/50">
          luxuryportfolio.com
        </div>
      </div>

      {/* Hero */}
      <section className="px-6 py-10">
        <p className="mb-2 text-sm uppercase tracking-[0.3em] text-white/50">
          Full Stack Developer
        </p>

        <h1 className="text-4xl font-bold leading-tight">
          Crafting
          <br />
          Luxury Digital
          <br />
          Experiences
        </h1>

        <p className="mt-4 text-sm text-white/60">
          Modern UI, immersive interactions,
          and premium frontend engineering.
        </p>

        <button className="mt-6 rounded-full border border-white/20 px-5 py-3 transition hover:bg-white/10">
          Explore Projects
        </button>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-3 gap-3 px-6">
        <div className="rounded-2xl bg-white/5 p-4">
          <h3 className="text-3xl font-bold">20+</h3>
          <p className="text-xs text-white/50">
            Projects
          </p>
        </div>

        <div className="rounded-2xl bg-white/5 p-4">
          <h3 className="text-3xl font-bold">10+</h3>
          <p className="text-xs text-white/50">
            Technologies
          </p>
        </div>

        <div className="rounded-2xl bg-white/5 p-4">
          <h3 className="text-3xl font-bold">5★</h3>
          <p className="text-xs text-white/50">
            Rating
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-8">
        <h2 className="mb-4 text-lg font-semibold">
          Premium Features
        </h2>

        <div className="space-y-3">
          <div className="rounded-xl bg-white/5 p-4">
            Interactive Experiences
          </div>

          <div className="rounded-xl bg-white/5 p-4">
            Luxury Motion Design
          </div>

          <div className="rounded-xl bg-white/5 p-4">
            Optimized Performance
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="px-6 py-8">
        <h2 className="mb-4 text-lg font-semibold">
          Gallery
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <div className="h-32 rounded-xl bg-gradient-to-br from-purple-500/30 to-pink-500/20" />
          <div className="h-32 rounded-xl bg-gradient-to-br from-blue-500/30 to-cyan-500/20" />
          <div className="h-32 rounded-xl bg-gradient-to-br from-orange-500/30 to-red-500/20" />
          <div className="h-32 rounded-xl bg-gradient-to-br from-green-500/30 to-emerald-500/20" />
        </div>
      </section>

      {/* Testimonial */}
      <section className="px-6 py-8">
        <h2 className="mb-4 text-lg font-semibold">
          Client Feedback
        </h2>

        <div className="rounded-2xl bg-white/5 p-5">
          <p className="text-sm text-white/70">
            "Outstanding attention to detail
            and exceptional frontend work."
          </p>
        </div>
      </section>

      {/* Tech */}
      <section className="px-6 py-8">
        <h2 className="mb-4 text-lg font-semibold">
          Stack
        </h2>

        <div className="flex flex-wrap gap-2">
          {[
            "React",
            "TypeScript",
            "Three.js",
            "GSAP",
            "Tailwind",
          ].map((tech) => (
            <div
              key={tech}
              className="rounded-full bg-white/10 px-3 py-2 text-xs"
            >
              {tech}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <section className="px-6 py-10 text-center text-xs text-white/40">
        © 2026 Armaan Ali
      </section>
    </div>
  );
}