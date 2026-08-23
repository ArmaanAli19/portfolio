const skills = [
  {
    name: "React",
    level: 95,
    description:
      "Modern frontend architecture and UI systems.",
  },
  {
    name: "TypeScript",
    level: 92,
    description:
      "Type-safe scalable applications.",
  },
  {
    name: "Java",
    level: 90,
    description:
      "Backend development and enterprise systems.",
  },
  {
    name: "Spring Boot",
    level: 88,
    description:
      "REST APIs and microservices.",
  },
  {
    name: "Three.js",
    level: 82,
    description:
      "Interactive 3D web experiences.",
  },
  {
    name: "UI / UX",
    level: 90,
    description:
      "Designing engaging user experiences.",
  },
];

export default function SkillsSection() {
  return (
    <section
      data-section="Skills"
      className="
      relative
      min-h-screen
      px-10
      py-32
      "
    >
      <div className="mx-auto max-w-7xl">
        <p
          className="
          mb-4
          text-sm
          uppercase
          tracking-[0.4em]
          text-white/40
          "
        >
          Expertise
        </p>

        <h2
          className="
          text-6xl
          font-bold
          md:text-8xl
          "
        >
          Skills &
          Technologies
        </h2>

        <p
          className="
          mt-8
          max-w-3xl
          text-xl
          text-white/60
          "
        >
          A blend of frontend,
          backend, design and
          interactive web technologies.
        </p>

        <div
          className="
          mt-20
          grid
          gap-8
          md:grid-cols-2
          lg:grid-cols-3
          "
        >
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="
              rounded-[32px]
              border
              border-white/10
              bg-white/5
              p-8
              backdrop-blur-xl

              transition-all
              duration-300

              hover:-translate-y-2
              hover:bg-white/10
              "
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold">
                  {skill.name}
                </h3>

                <span className="text-white/50">
                  {skill.level}%
                </span>
              </div>

              <p
                className="
                mt-4
                text-white/60
                "
              >
                {skill.description}
              </p>

              <div
                className="
                mt-8
                h-2
                rounded-full
                bg-white/10
                "
              >
                <div
                  className="
                  h-full
                  rounded-full
                  bg-white
                  "
                  style={{
                    width: `${skill.level}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}