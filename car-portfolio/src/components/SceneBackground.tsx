import { useEffect, useState } from "react";

export default function SceneBackground() {
  const [section, setSection] = useState("Home");

  useEffect(() => {
    const sections =
      document.querySelectorAll("[data-section]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const name =
              entry.target.getAttribute("data-section");

            if (name) setSection(name);
          }
        });
      },
      {
        threshold: 0.6,
      }
    );

    sections.forEach((sec) =>
      observer.observe(sec)
    );

    return () => observer.disconnect();
  }, []);

  const getBg = () => {
    switch (section) {
      case "Home":
        return "from-black via-black to-black";

      case "Projects":
        return "from-purple-900/40 via-black to-blue-900/40";

      case "About":
        return "from-gray-900 via-black to-gray-800";

      case "Contact":
        return "from-pink-900/30 via-black to-red-900/30";

      default:
        return "from-black via-black to-black";
    }
  };

  return (
    <div
      className={`
        fixed
        inset-0
        -z-10
        transition-all
        duration-700
        bg-gradient-to-b
        ${getBg()}
      `}
    />
  );
}