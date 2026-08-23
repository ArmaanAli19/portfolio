import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
};

const screenshots = [
  "Dashboard View",
  "Analytics View",
  "Settings View",
  "Mobile View",
];

export default function ProjectModal({
  open,
  onClose,
  title,
}: Props) {
  const [activeImage, setActiveImage] =
    useState(0);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          className="
          fixed
          inset-0
          z-[9999]

          flex
          items-center
          justify-center

          bg-black/80

          backdrop-blur-xl
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.92,
              y: 40,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
            }}
            transition={{
              duration: 0.4,
            }}
            className="
            relative

            h-[90vh]
            w-[92vw]
            max-w-7xl

            overflow-y-auto

            rounded-[40px]

            border
            border-white/10

            bg-[#080808]

            p-10
            "
          >
            <button
              onClick={onClose}
              className="
              absolute
              right-8
              top-8

              rounded-full

              border
              border-white/10

              px-4
              py-2

              transition
              hover:bg-white/10
              "
            >
              ✕
            </button>

            <p
              className="
              text-sm
              uppercase
              tracking-[0.3em]
              text-white/40
              "
            >
              Project Showcase
            </p>

            <h2
              className="
              mt-4
              text-6xl
              font-bold
              "
            >
              {title}
            </h2>

            <p
              className="
              mt-6
              max-w-4xl
              text-lg
              text-white/60
              "
            >
              Modern premium application
              featuring advanced UI,
              animations, responsiveness,
              scalability and elegant
              user experience.
            </p>

            {/* Main Screenshot */}

            <div
              className="
              mt-12

              h-[450px]

              rounded-[32px]

              border
              border-white/10

              bg-gradient-to-br
              from-white/15
              to-white/5

              p-10
              "
            >
              <div
                className="
                flex
                h-full
                items-center
                justify-center
                "
              >
                <h3
                  className="
                  text-4xl
                  font-bold
                  text-white/60
                  "
                >
                  {
                    screenshots[
                      activeImage
                    ]
                  }
                </h3>
              </div>
            </div>

            {/* Gallery */}

            <div
              className="
              mt-6

              flex
              gap-4
              "
            >
              {screenshots.map(
                (image, index) => (
                  <button
                    key={image}
                    onClick={() =>
                      setActiveImage(
                        index
                      )
                    }
                    className={`
                    h-24
                    w-40

                    rounded-2xl

                    transition-all

                    ${
                      activeImage ===
                      index
                        ? "bg-white/20 border border-white/30"
                        : "bg-white/5"
                    }
                  `}
                  >
                    {image}
                  </button>
                )
              )}
            </div>

            {/* Tech Stack */}

            <div
              className="
              mt-12

              flex
              flex-wrap
              gap-3
              "
            >
              {[
                "React",
                "TypeScript",
                "Tailwind",
                "Framer Motion",
                "Spring Boot",
              ].map((tech) => (
                <div
                  key={tech}
                  className="
                  rounded-full

                  border
                  border-white/10

                  px-4
                  py-2

                  text-sm
                  "
                >
                  {tech}
                </div>
              ))}
            </div>

            {/* Actions */}

            <div
              className="
              mt-12

              flex
              flex-wrap
              gap-4
              "
            >
              <button
                className="
                rounded-full

                bg-white
                px-8
                py-4

                text-black
                font-semibold
                "
              >
                Live Demo
              </button>

              <button
                className="
                rounded-full

                border
                border-white/10

                px-8
                py-4
                "
              >
                GitHub
              </button>
            </div>

            {/* Features */}

            <div
              className="
              mt-16

              grid
              gap-6

              md:grid-cols-3
              "
            >
              {[
                "Performance",
                "Animations",
                "Responsive Design",
              ].map((feature) => (
                <div
                  key={feature}
                  className="
                  rounded-[28px]

                  border
                  border-white/10

                  bg-white/5

                  p-8
                  "
                >
                  <h3
                    className="
                    text-xl
                    font-bold
                    "
                  >
                    {feature}
                  </h3>

                  <p
                    className="
                    mt-4
                    text-white/60
                    "
                  >
                    Built with a strong
                    focus on quality and
                    user experience.
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}