export default function AboutSection() {
  return (
    <section
      data-section="About"
      className="
      relative
      flex
      min-h-screen
      items-center
      justify-center
      px-10
      py-32
      "
    >
      <div className="mx-auto max-w-7xl">
        <p
          className="
          mb-6
          text-center
          text-sm
          uppercase
          tracking-[0.4em]
          text-white/40
          "
        >
          About Me
        </p>

        <h2
          className="
          mx-auto
          max-w-5xl
          text-center
          text-6xl
          font-bold
          leading-tight
          md:text-8xl
          "
        >
          Creating immersive
          digital experiences
          through code,
          design and
          interaction.
        </h2>

        <p
          className="
          mx-auto
          mt-10
          max-w-3xl
          text-center
          text-xl
          text-white/60
          "
        >
          I enjoy building modern web
          applications, luxury user
          interfaces and interactive
          experiences that blend
          creativity with performance.
        </p>

        <div
          className="
          mt-24
          grid
          gap-8
          md:grid-cols-3
          "
        >
          <div
            className="
            rounded-3xl
            bg-white/5
            p-10
            backdrop-blur-xl
            "
          >
            <h3 className="mb-4 text-3xl font-bold">
              Frontend
            </h3>

            <p className="text-white/60">
              React, TypeScript,
              Three.js, Framer Motion,
              TailwindCSS and modern UI
              architecture.
            </p>
          </div>

          <div
            className="
            rounded-3xl
            bg-white/5
            p-10
            backdrop-blur-xl
            "
          >
            <h3 className="mb-4 text-3xl font-bold">
              Backend
            </h3>

            <p className="text-white/60">
              Java, Spring Boot,
              REST APIs,
              Authentication,
              Databases and
              scalable systems.
            </p>
          </div>

          <div
            className="
            rounded-3xl
            bg-white/5
            p-10
            backdrop-blur-xl
            "
          >
            <h3 className="mb-4 text-3xl font-bold">
              Vision
            </h3>

            <p className="text-white/60">
              Building websites that
              don't just function,
              but create memorable
              experiences.
            </p>
          </div>
        </div>

        <div
          className="
          mt-20
          grid
          gap-6
          md:grid-cols-4
          "
        >
          <div className="rounded-3xl bg-white/5 p-8 text-center">
            <h3 className="text-5xl font-bold">
              20+
            </h3>

            <p className="mt-2 text-white/50">
              Projects
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 p-8 text-center">
            <h3 className="text-5xl font-bold">
              10+
            </h3>

            <p className="mt-2 text-white/50">
              Technologies
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 p-8 text-center">
            <h3 className="text-5xl font-bold">
              3+
            </h3>

            <p className="mt-2 text-white/50">
              Years Learning
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 p-8 text-center">
            <h3 className="text-5xl font-bold">
              ∞
            </h3>

            <p className="mt-2 text-white/50">
              Curiosity
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}