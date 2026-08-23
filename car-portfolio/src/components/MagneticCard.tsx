import { useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function MagneticCard({
  children,
}: Props) {
  const cardRef = useRef<HTMLDivElement>(null);

  const [transform, setTransform] = useState({
    rotateX: 0,
    rotateY: 0,
    x: 0,
    y: 0,
  });

  const handleMove = (event: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 10;
    const rotateX = -((y - centerY) / centerY) * 10;

    setTransform({
      rotateX,
      rotateY,
      x: ((x - centerX) / centerX) * 12,
      y: ((y - centerY) / centerY) * 12,
    });
  };

  const reset = () => {
    setTransform({
      rotateX: 0,
      rotateY: 0,
      x: 0,
      y: 0,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        transform: `
          perspective(1200px)
          rotateX(${transform.rotateX}deg)
          rotateY(${transform.rotateY}deg)
          translateX(${transform.x}px)
          translateY(${transform.y}px)
        `,
        transition: "transform 0.15s ease",
      }}
    >
      {children}
    </div>
  );
}