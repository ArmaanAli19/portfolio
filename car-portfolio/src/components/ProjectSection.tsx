type ProjectSectionProps = {
  title: string;
  tech: string;
  description: string;
};

export default function ProjectSection({
  title,
  tech,
  description,
}: ProjectSectionProps) {
  return (
    <section
      className="
      relative
      min-h-screen
      px-10
      py-24
      "
    >
      {/* Background Title */}
      <div
        className="
        pointer-events-none
        absolute
        left-6
        top-0
        text-[10rem]
        font-black
        uppercase
        text-white/[0.03]
        "
      >
        {title}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-20">
          <p className="mb-3 text-white/40">
            Featured Project
          </p>

          <h2 className="text-7xl font-bold">
            {title}
          </h2>

          <p className="mt-4 text-xl text-white/50">
            {tech}
          </p>
        </div>

        {/* Hero Screenshot */}
        <div
          className="
          mb-20
          h-[70vh]
          rounded-[40px]
          border
          border-white/10
          bg-white/5
          backdrop-blur-xl
          "
        />

        {/* Description */}
        <div className="mb-24 max-w-4xl">
          <h3 className="mb-6 text-3xl font-bold">
            Overview
          </h3>

          <p className="text-xl leading-relaxed text-white/60">
            {description}
          </p>
        </div>

        {/* Features */}
        <div className="mb-24 grid gap-8 md:grid-cols-3">
          {[
            "Premium UI",
            "Responsive Design",
            "Modern Architecture",
          ].map((item) => (
            <div
              key={item}
              className="
              rounded-3xl
              border
              border-white/10
              bg-white/5
              p-8
              "
            >
              <h4 className="text-xl font-semibold">
                {item}
              </h4>
            </div>
          ))}
        </div>

        {/* Gallery */}
        <div className="mb-24">
          <h3 className="mb-8 text-3xl font-bold">
            Gallery
          </h3>

          <div className="grid gap-8 md:grid-cols-2">
            {[1, 2, 3, 4].map((image) => (
              <div
                key={image}
                className="
                h-[350px]
                rounded-3xl
                border
                border-white/10
                bg-white/5
                "
              />
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div>
          <h3 className="mb-8 text-3xl font-bold">
            Tech Stack
          </h3>

          <div className="flex flex-wrap gap-4">
            {tech.split("•").map((item) => (
              <div
                key={item}
                className="
                rounded-full
                border
                border-white/10
                px-6
                py-3
                "
              >
                {item.trim()}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}