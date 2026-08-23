export default function ContactSection() {
  return (
    <section
      data-section="Contact"
      className="
      flex
      min-h-screen
      items-center
      justify-center
      px-10
      py-32
      "
    >
      <div className="mx-auto max-w-5xl text-center">
        <p
          className="
          mb-6
          text-sm
          uppercase
          tracking-[0.4em]
          text-white/40
          "
        >
          Contact
        </p>

        <h2
          className="
          text-6xl
          font-bold
          md:text-8xl
          "
        >
          Let's Build
          Something Amazing
        </h2>

        <p
          className="
          mx-auto
          mt-8
          max-w-3xl
          text-xl
          text-white/60
          "
        >
          Available for freelance,
          collaborations and exciting
          projects that push design
          and technology forward.
        </p>

        <div
          className="
          mt-20
          grid
          gap-6
          md:grid-cols-3
          "
        >
          <div className="rounded-3xl bg-white/5 p-8">
            <h3 className="mb-3 text-2xl font-bold">
              Email
            </h3>

            <p className="text-white/60">
              your@email.com
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 p-8">
            <h3 className="mb-3 text-2xl font-bold">
              GitHub
            </h3>

            <p className="text-white/60">
              github.com/yourprofile
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 p-8">
            <h3 className="mb-3 text-2xl font-bold">
              LinkedIn
            </h3>

            <p className="text-white/60">
              linkedin.com/in/yourprofile
            </p>
          </div>
        </div>

        <button
          className="
          mt-16
          rounded-full
          bg-white
          px-10
          py-5
          text-black
          font-semibold
          transition-all
          duration-300
          hover:scale-105
          "
        >
          Start A Conversation
        </button>
      </div>
    </section>
  );
}