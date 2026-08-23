import { useRef } from "react";

type Props = {
  children: React.ReactNode;
};

export default function MagneticButton({
  children,
}: Props) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMove = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    const button = buttonRef.current;

    if (!button) return;

    const rect = button.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    button.style.transform = `translate(${x * 0.2}px,${
      y * 0.2
    }px)`;
  };

  const reset = () => {
    if (!buttonRef.current) return;

    buttonRef.current.style.transform =
      "translate(0px,0px)";
  };

  return (
    <button
      ref={buttonRef}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className="
        rounded-full
        border
        border-white/10
        bg-white/10
        px-8
        py-4
        text-white
        backdrop-blur-xl
        transition-all
        duration-300
      "
    >
      {children}
    </button>
  );
}