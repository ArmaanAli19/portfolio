import MagneticButton from "./MagneticButton";
import Reveal from "./Reveal";
import ParallaxLayer from "./ParallaxLayer";

export default function Hero() {
  return (
    <section
      data-section="Home"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      {/* BACKGROUND LAYER */}
      <ParallaxLayer speed={0.2}>
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent" />
      </ParallaxLayer>

      {/* CONTENT */}
      <ParallaxLayer speed={0.5}>
        <Reveal>
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-white/50">
            Full Stack Developer
          </p>
        </Reveal>
      </ParallaxLayer>

      <ParallaxLayer speed={0.7}>
        <Reveal>
          <h1 className="max-w-5xl text-6xl font-bold leading-tight md:text-8xl">
            Building Modern
            <span className="block bg-gradient-to-r from-white to-white/50 bg-clip-text text-transparent">
              Digital Experiences
            </span>
          </h1>
        </Reveal>
      </ParallaxLayer>

      <ParallaxLayer speed={0.9}>
        <Reveal>
          <p className="mt-8 max-w-2xl text-lg text-white/60">
            Luxury UI, immersive interactions, and modern web applications designed to stand out.
          </p>
        </Reveal>
      </ParallaxLayer>

      <ParallaxLayer speed={1.1}>
        <div className="mt-10">
          <MagneticButton>
            Explore Projects
          </MagneticButton>
        </div>
      </ParallaxLayer>
    </section>
  );
}