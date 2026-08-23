import { useEffect, useState } from "react";

const stats = [
  {
    value: 25,
    suffix: "+",
    label: "Projects Built",
  },
  {
    value: 12,
    suffix: "+",
    label: "Technologies",
  },
  {
    value: 150,
    suffix: "K+",
    label: "Lines of Code",
  },
  {
    value: 1000,
    suffix: "+",
    label: "Hours Learning",
  },
];

type CounterProps = {
  end: number;
  suffix: string;
};

function Counter({
  end,
  suffix,
}: CounterProps) {
  const [count, setCount] =
    useState(0);

  useEffect(() => {
    let current = 0;

    const increment =
      end / 60;

    const timer = setInterval(() => {
      current += increment;

      if (current >= end) {
        current = end;

        clearInterval(timer);
      }

      setCount(
        Math.floor(current)
      );
    }, 20);

    return () =>
      clearInterval(timer);
  }, [end]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export default function StatsDashboard() {
  return (
    <section
      data-section="Stats"
      className="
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
          Metrics
        </p>

        <h2
          className="
          text-6xl
          font-bold
          md:text-8xl
          "
        >
          By The Numbers
        </h2>

        <p
          className="
          mt-6
          max-w-3xl
          text-xl
          text-white/60
          "
        >
          A quick overview of
          projects, learning,
          technologies and growth.
        </p>

        <div
          className="
          mt-20

          grid
          gap-8

          md:grid-cols-2
          "
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="
              rounded-[40px]

              border
              border-white/10

              bg-white/5

              p-10

              backdrop-blur-xl

              transition-all
              duration-300

              hover:-translate-y-2
              hover:bg-white/10
              "
            >
              <h3
                className="
                text-7xl
                font-bold
                "
              >
                <Counter
                  end={stat.value}
                  suffix={stat.suffix}
                />
              </h3>

              <p
                className="
                mt-4

                text-lg
                text-white/60
                "
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div
          className="
          mt-12

          rounded-[40px]

          border
          border-white/10

          bg-white/5

          p-12

          backdrop-blur-xl
          "
        >
          <h3
            className="
            text-3xl
            font-bold
            "
          >
            Current Focus
          </h3>

          <p
            className="
            mt-6
            text-white/60
            "
          >
            Building modern React,
            TypeScript and Spring Boot
            applications with premium
            UI/UX and immersive user
            experiences.
          </p>
        </div>
      </div>
    </section>
  );
}