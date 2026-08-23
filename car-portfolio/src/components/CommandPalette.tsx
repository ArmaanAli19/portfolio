import { useEffect, useState } from "react";

type Props = {
  currentSection: string;
};

export default function CommandPalette({
  currentSection,
}: Props) {
  const [open, setOpen] =
    useState(false);

  useEffect(() => {
    const handleKeyDown = (
      e: KeyboardEvent
    ) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k"
      ) {
        e.preventDefault();

        setOpen((prev) => !prev);
      }

      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
  }, []);

  const navigate = (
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

    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      className="
      fixed
      inset-0
      z-[9999]

      flex
      items-start
      justify-center

      bg-black/60

      pt-32

      backdrop-blur-xl
      "
    >
      <div
        className="
        w-full
        max-w-2xl

        overflow-hidden

        rounded-3xl

        border
        border-white/10

        bg-black/80

        shadow-2xl
        "
      >
        <div
          className="
          border-b
          border-white/10

          p-5
          "
        >
          <input
            autoFocus
            placeholder="Search commands..."
            className="
            w-full

            bg-transparent

            text-lg

            outline-none
            "
          />
        </div>

        <div className="p-3">
          {[
            "Home",
  "Projects",
  "Skills",
  "Experience",
  "About",
  "Contact",
          ].map((item) => (
            <button
              key={item}
              onClick={() =>
                navigate(item)
              }
              className={`
                flex
                w-full
                items-center
                justify-between

                rounded-2xl

                px-4
                py-4

                transition-all

                hover:bg-white/10
              `}
            >
              <span>{item}</span>

              {currentSection ===
                item && (
                <span
                  className="
                  text-xs
                  text-white/40
                  "
                >
                  CURRENT
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}