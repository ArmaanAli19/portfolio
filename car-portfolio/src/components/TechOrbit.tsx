import { useEffect, useState } from "react";

const techs = [
  "React",
  "TypeScript",
  "Three.js",
  "Java",
  "Spring Boot",
  "UI/UX",
];

export default function TechOrbit() {
  const [rotation, setRotation] =
    useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev + 0.3);
    }, 16);

    return () =>
      clearInterval(interval);
  }, []);

  return (
    <section
      className="
      relative

      flex
      min-h-screen

      items-center
      justify-center

      overflow-hidden
      "
    >
      {/* Center Core */}

      <div
        className="
        absolute

        h-44
        w-44

        rounded-full

        bg-white/10

        backdrop-blur-xl
        "
        style={{
          boxShadow:
            "0 0 80px rgba(255,255,255,0.25)",
        }}
      />

      <div
        className="
        absolute

        h-24
        w-24

        rounded-full

        bg-white
        "
        style={{
          boxShadow:
            "0 0 60px rgba(255,255,255,0.8)",
        }}
      />

      <h2
        className="
        absolute

        text-center
        text-2xl
        font-bold
        "
      >
        Tech Stack
      </h2>

      {/* Orbit Ring */}

      <div
        className="
        relative

        h-[700px]
        w-[700px]
        "
        style={{
          transform: `rotate(${rotation}deg)`,
        }}
      >
        {techs.map((tech, index) => {
          const angle =
            (360 / techs.length) * index;

          const radius = 280;

          const x =
            Math.cos(
              (angle * Math.PI) / 180
            ) * radius;

          const y =
            Math.sin(
              (angle * Math.PI) / 180
            ) * radius;

          return (
            <div
              key={tech}
              className="
              absolute

              flex
              h-28
              w-28

              items-center
              justify-center

              rounded-full

              border
              border-white/10

              bg-white/5

              backdrop-blur-xl

              transition-all
              duration-500

              hover:scale-125
              hover:bg-white/20
              "
              style={{
                left: `calc(50% + ${x}px - 56px)`,
                top: `calc(50% + ${y}px - 56px)`,
              }}
            >
              <span
                className="
                text-sm
                font-semibold
                "
              >
                {tech}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}