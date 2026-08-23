import { useEffect, useState } from "react";

const experiences = [
  {
    year: "2023",
    title: "Started Web Development",
    description:
      "Learned HTML, CSS and JavaScript fundamentals while building personal projects.",
    color: "#8b5cf6",
  },
  {
    year: "2024",
    title: "Frontend Development",
    description:
      "Built React applications, explored TypeScript and modern UI design.",
    color: "#3b82f6",
  },
  {
    year: "2025",
    title: "Full Stack Development",
    description:
      "Learned Java and Solved 500+ coding problems across multiple competitive programming and interview preparation platforms. Strengthened expertise in Data Structures & Algorithms, problem solving, optimization techniques, and advanced programming concepts while consistently practicing daily.",
    color: "#10b981",
  },
  {
    year: "2026",
    title: "Interactive Experiences",
    description:
      "Focused on immersive portfolios, animations and premium user experiences.And Also learned backend development with Node.js, Express, and MongoDB, building full-stack applications and RESTful APIs.And continuing to learn DSA and problem solving.",
    color: "#f97316",
  },
];

export default function ExperienceTimeline() {
  const [activeIndex, setActiveIndex] =
    useState(-1);

  useEffect(() => {
    const handleScroll = () => {
      const items =
        document.querySelectorAll(
          ".timeline-item"
        );

      let current = -1;

      items.forEach((item, index) => {
        const rect =
          item.getBoundingClientRect();

        if (
          rect.top <
          window.innerHeight * 0.65
        ) {
          current = index;
        }
      });

      setActiveIndex(current);
    };

    const scrollContainer =
      document.querySelector(
        ".overflow-y-auto"
      );

    scrollContainer?.addEventListener(
      "scroll",
      handleScroll
    );

    handleScroll();

    return () => {
      scrollContainer?.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  return (
    <section
      data-section="Experience"
      className="
      relative
      min-h-screen
      px-10
      py-32
      "
    >
      <div className="mx-auto max-w-6xl">
        <p
          className="
          mb-4
          text-sm
          uppercase
          tracking-[0.4em]
          text-white/40
          "
        >
          Journey
        </p>

        <h2
          className="
          text-6xl
          font-bold
          md:text-8xl
          "
        >
          Experience
        </h2>

        <div className="relative mt-24">
          {/* Base line */}

          <div
            className="
            absolute
            left-[28px]
            top-0
            h-full
            w-[4px]
            rounded-full
            bg-white/10
            "
          />

          {experiences.map(
            (item, index) => {
              const active =
                index <= activeIndex;

              return (
                <div
                  key={item.year}
                  className="
                  timeline-item

                  relative
                  mb-20

                  flex
                  gap-10
                  "
                >
                  {/* Dot */}

                  <div
                    className="
                    relative
                    z-20

                    h-14
                    w-14

                    shrink-0

                    rounded-full

                    transition-all
                    duration-700
                    "
                    style={{
                      background: active
                        ? item.color
                        : "rgba(255,255,255,0.15)",

                      boxShadow: active
                        ? `
                        0 0 20px ${item.color},
                        0 0 40px ${item.color},
                        0 0 80px ${item.color}
                      `
                        : "none",

                      transform: active
                        ? "scale(1.15)"
                        : "scale(1)",
                    }}
                  />

                  {/* Card */}

                  <div
                    className="
                    flex-1

                    rounded-[40px]

                    border
                    border-white/10

                    bg-white/5

                    p-10

                    backdrop-blur-xl

                    transition-all
                    duration-500

                    hover:-translate-y-2
                    hover:bg-white/10
                    "
                    style={{
                      borderColor: active
                        ? `${item.color}55`
                        : undefined,
                    }}
                  >
                    <p
                      style={{
                        color: item.color,
                      }}
                      className="
                      text-sm
                      font-semibold
                      uppercase
                      tracking-[0.3em]
                      "
                    >
                      {item.year}
                    </p>

                    <h3
                      className="
                      mt-4
                      text-4xl
                      font-bold
                      "
                    >
                      {item.title}
                    </h3>

                    <p
                      className="
                      mt-4
                      text-lg
                      text-white/60
                      "
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}