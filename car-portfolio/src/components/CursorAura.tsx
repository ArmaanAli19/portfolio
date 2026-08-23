import { useEffect, useRef } from "react";

export default function CursorAura() {
  const dotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let glowX = mouseX;
    let glowY = mouseY;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener(
      "mousemove",
      handleMove
    );

    let frameId: number;

    const animate = () => {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;

      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate(${mouseX}px, ${mouseY}px)`;
      }

      if (glowRef.current) {
        glowRef.current.style.transform =
          `translate(${glowX}px, ${glowY}px)`;
      }

      frameId =
        requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMove
      );

      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        className="
        pointer-events-none
        fixed
        left-0
        top-0
        z-40

        h-64
        w-64

        -translate-x-1/2
        -translate-y-1/2

        rounded-full

        bg-white/10

        blur-3xl
        "
      />

      <div
        ref={dotRef}
        className="
        pointer-events-none
        fixed
        left-0
        top-0
        z-50

        h-4
        w-4

        -translate-x-1/2
        -translate-y-1/2

        rounded-full

        bg-white
        shadow-[0_0_20px_rgba(255,255,255,0.8)]
        "
      />
    </>
  );
}