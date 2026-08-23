import { useEffect, useState } from "react";

export default function useParallax() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.pageYOffset || window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll(); // initialize once

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return scrollY;
}