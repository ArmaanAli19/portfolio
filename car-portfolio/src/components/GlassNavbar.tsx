import { useState } from "react";

type Props = {
  currentSection: string;
};

export default function GlassNavbar({
  currentSection,
}: Props) {
  const [loggingOut, setLoggingOut] =
    useState(false);

  const links = [
    "Home",
    "Projects",
    "About",
    "Experience",
    "Skills",
    "Contact",
    "Testimonials",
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
    <>
      <div
        className="
          fixed
          top-4
          left-1/2
          z-50
          -translate-x-1/2
          rounded-full
          bg-black/30
          px-10
          py-3
          backdrop-blur-3xl
        "
      >
        <div
          className="
            flex
            items-center
            gap-10
          "
        >
          {links.map((link) => {
            const active =
              currentSection === link;

            return (
              <button
                key={link}
                onClick={() =>
                  scrollToSection(link)
                }
                className={`
                  relative
                  flex
                  h-8
                  items-center
                  justify-center
                  text-sm
                  font-medium
                  ${
                    active
                      ? "text-white"
                      : "text-white/50 hover:text-white"
                  }
                `}
              >
                {link}

                {active && (
                  <div
                    className="
                      absolute
                      left-1/2
                      -bottom-1
                      h-[3px]
                      w-7
                      -translate-x-1/2
                      rounded-full
                      bg-white
                      transition-all
                      duration-300
                    "
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}