type Project = {
  title: string;
  tech: string;
};

type Props = {
  project: Project;
  index: number;
  total: number;
  active: boolean;
};

export default function ProjectCard({
  project,
  index,
  total,
  active,
}: Props) {
  return (
    <div
      className={`
        group
        relative
        flex
        h-[70vh]
        w-[80vw]
        flex-col
        justify-end
        overflow-hidden
        rounded-[40px]
        border
        p-12
        backdrop-blur-xl
        transition-all
        duration-700

        ${
          active
            ? "scale-100 opacity-100 border-white/30 bg-white/10"
            : "scale-75 opacity-20 border-white/10 bg-white/5"
        }
      `}
    >
      <div
        className="
          pointer-events-none
          absolute
          left-8
          top-4
          text-[12rem]
          font-black
          uppercase
          tracking-tight
          text-white/[0.05]
        "
      >
        {project.title}
      </div>

      <div className="mb-4 text-lg text-white/30">
        {(index + 1)
          .toString()
          .padStart(2, "0")}
        {" / "}
        {total
          .toString()
          .padStart(2, "0")}
      </div>

      <div
        className="
          mb-10
          h-[60%]
          overflow-hidden
          rounded-3xl
          transition-all
          duration-700
          group-hover:-translate-y-3
        "
      >
        <div
          className="
            h-full
            w-full
            rounded-3xl
            bg-gradient-to-br
            from-white/20
            to-white/5
            transition-all
            duration-700
            group-hover:scale-105
          "
        />
      </div>

      <h2
        className="
          text-6xl
          font-bold
          tracking-tight
        "
      >
        {project.title}
      </h2>

      <p className="mt-4 text-xl text-white/60">
        {project.tech}
      </p>

      <p className="mt-6 max-w-xl text-white/40">
        A premium experience built
        with modern technologies,
        immersive interactions,
        and luxury UI design.
      </p>

      <button
        className="
          mt-8
          w-fit
          rounded-full
          border
          border-white/10
          px-6
          py-3
          transition-all
          duration-300
          hover:border-white/30
          hover:bg-white/10
          hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]
        "
      >
        View Project →
      </button>
    </div>
  );
}