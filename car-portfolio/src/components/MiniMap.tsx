type Props = {
  currentSection: string;
};

export default function MiniMap({
  currentSection,
}: Props) {
  const sections = [
  "Home",
  "Projects",
  "Skills",
  "Experience",
  "About",
  "Contact",
];

  const scrollToSection = (
    sectionName: string
  ) => {
    const section =
      document.querySelector(
        `[data-section="${sectionName}"]`
      );

    if (!section) return;

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div
      className="
      fixed
      right-8
      top-1/2
      z-50

      -translate-y-1/2

      flex
      flex-col
      gap-5
      "
    >
      {sections.map((section) => {
        const active =
          currentSection === section;

        return (
          <button
            key={section}
            onClick={() =>
              scrollToSection(section)
            }
            className="
            group
            flex
            items-center
            justify-end
            "
          >
            <span
              className={`
                mr-4

                text-xs
                uppercase

                tracking-[0.25em]

                transition-all
                duration-300

                ${
                  active
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100"
                }
              `}
            >
              {section}
            </span>

            <div
              className={`
                rounded-full
                transition-all
                duration-300

                ${
                  active
                    ? "h-4 w-4 bg-white"
                    : "h-3 w-3 bg-white/30"
                }
              `}
            />
          </button>
        );
      })}
    </div>
  );
}