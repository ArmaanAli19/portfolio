type Props = {
  activeProject: number;
  totalProjects: number;
};

export default function ProjectProgress({
  activeProject,
  totalProjects,
}: Props) {
  return (
    <div
      className="
        absolute
        bottom-10
        left-1/2
        z-50
        flex
        -translate-x-1/2
        gap-3
      "
    >
      {Array.from({
        length: totalProjects,
      }).map((_, index) => (
        <div
          key={index}
          className={`
            h-2
            rounded-full
            transition-all
            duration-500

            ${
              activeProject === index
                ? "w-16 bg-white"
                : "w-4 bg-white/30"
            }
          `}
        />
      ))}
    </div>
  );
}