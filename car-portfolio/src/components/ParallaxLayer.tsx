import {type ReactNode } from "react";
import useParallax from "./hooks/useParallax";

type Props = {
  children: ReactNode;
  speed?: number;
  className?: string;
};

export default function ParallaxLayer({
  children,
  speed = 0.3,
  className = "",
}: Props) {
  const scrollY = useParallax();

  return (
    <div
      className={className}
      style={{
        transform: `translateY(${scrollY * speed}px)`,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}