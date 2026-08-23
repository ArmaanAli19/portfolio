type Props = {
  currentSection: string;
};

export default function FloatingStatus({
  currentSection,
}: Props) {
  return (
    <div
      className="
      fixed
      top-8
      left-8
      z-50
      pointer-events-none
      "
    >
      <div
        className="
        rounded-2xl

        bg-black/30

        px-5
        py-3

        backdrop-blur-2xl

        shadow-[0_8px_40px_rgba(0,0,0,0.35)]
        "
      >
        <p
          className="
          text-[10px]
          uppercase
          tracking-[0.35em]
          text-white/40
          "
        >
          Section
        </p>

        <p
          className="
          mt-1
          text-sm
          font-semibold
          tracking-wide
          text-white
          "
        >
          {currentSection}
        </p>
      </div>
    </div>
  );
}