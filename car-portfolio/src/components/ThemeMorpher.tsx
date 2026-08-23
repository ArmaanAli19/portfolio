type Props = {
  currentSection: string;
};

export default function ThemeMorpher({
  currentSection,
}: Props) {
  const getTheme = () => {
    switch (currentSection) {
      case "Projects":
        return {
          background:
            "radial-gradient(circle at center, rgba(59,130,246,0.18), transparent 70%)",
        };

      case "About":
        return {
          background:
            "radial-gradient(circle at center, rgba(16,185,129,0.18), transparent 70%)",
        };

      case "Contact":
        return {
          background:
            "radial-gradient(circle at center, rgba(249,115,22,0.18), transparent 70%)",
        };

      default:
        return {
          background:
            "radial-gradient(circle at center, rgba(139,92,246,0.18), transparent 70%)",
        };
    }
  };

  return (
    <div
      className="
      pointer-events-none
      fixed
      inset-0
      z-0
      transition-all
      duration-1000
      "
      style={getTheme()}
    />
  );
}