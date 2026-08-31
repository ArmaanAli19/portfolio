import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
};

type ProjectData = {
  eyebrow: string;
  description: string;
  stack: string[];
  features: {
    title: string;
    description: string;
  }[];
  liveUrl?: string;
  githubUrl?: string;
};

function getProjectData(title: string): ProjectData {
  if (title === "BiteRush") {
    return {
      eyebrow: "Food Ordering / Food Delivery Web Application",

      description:
        "A modern food ordering platform where users can explore restaurants, browse food categories, add items to their cart, manage orders, and track an active delivery through a live-style order tracking experience.",

      stack: ["React", "JavaScript", "CSS", "LocalStorage"],

      liveUrl: "",
      githubUrl: "",

      features: [
        {
          title: "Restaurant Browsing",
          description:
            "Explore restaurants and discover different food options through a clean, responsive interface.",
        },
        {
          title: "Food Categories",
          description:
            "Browse food quickly through organized categories such as Pizza, Burgers, Asian, Mexican, Desserts and more.",
        },
        {
          title: "Search",
          description:
            "Find restaurants and food items quickly using the built-in search experience.",
        },
        {
          title: "Shopping Cart",
          description:
            "Add food items, adjust quantities and manage the complete cart before placing an order.",
        },
        {
          title: "Wishlist",
          description:
            "Save favorite food and restaurant items for easier access later.",
        },
        {
          title: "Reviews",
          description:
            "View restaurant and food ratings to help users make better ordering decisions.",
        },
        {
          title: "Order Creation",
          description:
            "Create an order and transition directly into an active delivery experience.",
        },
        {
          title: "Live-Style Tracking",
          description:
            "Follow an active order through multiple delivery stages with dynamic progress updates.",
        },
        {
          title: "Delivery Timeline",
          description:
            "Visualize the order journey from confirmation and preparation through pickup and delivery.",
        },
        {
          title: "Driver Information",
          description:
            "Display assigned driver information including driver name, rating and vehicle details.",
        },
        {
          title: "ETA & Distance",
          description:
            "Track changing estimated delivery time and remaining delivery distance.",
        },
        {
          title: "OTP Confirmation",
          description:
            "Use an OTP-based confirmation step as part of the delivery completion experience.",
        },
        {
          title: "Responsive UI",
          description:
            "Designed to provide a smooth experience across desktop, tablet and mobile screen sizes.",
        },
        {
          title: "Persistent State",
          description:
            "Cart and active-order information persists locally using browser LocalStorage.",
        },
      ],
    };
  }

  if (title === "TaskFlow") {
    return {
      eyebrow: "Productivity & Task Management",

      description:
        "TaskFlow is a productivity application designed to help users organize tasks, manage priorities and track their progress through an interactive dashboard.",

      stack: [
        "React",
        "JavaScript",
        "CSS",
        "LocalStorage",
        "Drag & Drop",
      ],

      liveUrl: "https://taskflow-2-delta.vercel.app/",
      githubUrl: "",

      features: [
        {
          title: "Task Management",
          description:
            "Create, edit, complete and organize tasks from a centralized productivity workspace.",
        },
        {
          title: "Progress Tracking",
          description:
            "Track completed and remaining tasks with visual statistics and progress indicators.",
        },
        {
          title: "Drag & Drop",
          description:
            "Reorder tasks naturally with an interactive drag-and-drop workflow.",
        },
      ],
    };
  }

  return {
    eyebrow: "Featured Project",

    description:
      "A modern web application built with a focus on performance, usability, responsiveness and polished interaction.",

    stack: [
      "React",
      "TypeScript",
      "Tailwind",
      "Framer Motion",
    ],

    features: [
      {
        title: "Modern Interface",
        description:
          "A polished interface focused on usability and visual quality.",
      },
      {
        title: "Responsive Design",
        description:
          "Designed to provide a consistent experience across different screen sizes.",
      },
      {
        title: "Interactive Experience",
        description:
          "Smooth interactions and transitions create a dynamic user experience.",
      },
    ],
  };
}

export default function ProjectModal({
  open,
  onClose,
  title,
}: Props) {
  const data = getProjectData(title);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="
            fixed
            inset-0
            z-[9999]

            flex
            items-center
            justify-center

            bg-black/85
            p-3

            backdrop-blur-2xl

            sm:p-5
            md:p-6
            lg:p-8
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
              y: 24,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.98,
              y: 16,
            }}
            transition={{
              duration: 0.35,
              ease: "easeOut",
            }}
            onClick={(event) =>
              event.stopPropagation()
            }
            className="
              relative

              flex
              h-auto
              max-h-[92vh]
              w-[94vw]
              max-w-[1500px]

              min-h-0
              flex-col

              overflow-hidden

              rounded-[28px]
              border
              border-white/10

              bg-[#080808]

              shadow-[0_30px_120px_rgba(0,0,0,0.85)]

              sm:w-[92vw]
              sm:rounded-[32px]

              lg:w-[88vw]
              lg:rounded-[36px]
            "
          >
            {/* =====================================================
                AMBIENT LIGHT
            ====================================================== */}

            <div
              className="
                pointer-events-none
                absolute
                left-1/2
                top-[-180px]
                z-0

                h-[500px]
                w-[900px]

                -translate-x-1/2

                rounded-full

                bg-indigo-500/[0.045]

                blur-[140px]
              "
            />

            {/* =====================================================
                TOP FADE
            ====================================================== */}

            <div
              className="
                pointer-events-none
                absolute
                inset-x-0
                top-0
                z-40

                h-24

                bg-gradient-to-b
                from-[#080808]
                to-transparent
              "
            />

            {/* =====================================================
                CLOSE BUTTON
            ====================================================== */}

            <button
              onClick={onClose}
              aria-label="Close project"
              className="
                absolute
                right-5
                top-5
                z-50

                flex
                h-11
                w-11
                shrink-0

                items-center
                justify-center

                rounded-full

                border
                border-white/10

                bg-black/70

                text-sm
                text-white/50

                backdrop-blur-xl

                transition-all
                duration-300

                hover:border-white/20
                hover:bg-white/10
                hover:text-white

                sm:right-6
                sm:top-6

                lg:right-7
                lg:top-7
              "
            >
              ✕
            </button>

            {/* =====================================================
                SCROLLABLE CONTENT
            ====================================================== */}

            <div
              className="
                relative
                z-10

                min-h-0
                flex-1

                overflow-y-auto
                overflow-x-hidden

                overscroll-contain

                [scrollbar-width:thin]
                [scrollbar-color:rgba(255,255,255,0.12)_transparent]

                [&::-webkit-scrollbar]:w-1.5
                [&::-webkit-scrollbar-track]:bg-transparent
                [&::-webkit-scrollbar-thumb]:rounded-full
                [&::-webkit-scrollbar-thumb]:bg-white/10

                hover:[&::-webkit-scrollbar-thumb]:bg-white/20
              "
            >
              <div
                className="
                  w-full
                  min-w-0

                  px-5
                  py-7

                  sm:px-8
                  sm:py-9

                  md:px-10
                  md:py-10

                  lg:px-12
                  lg:py-11

                  xl:px-14
                  xl:py-12
                "
              >
                {/* =================================================
                    PROJECT HEADER
                ================================================== */}

                <div
                  className="
                    w-full
                    min-w-0

                    pr-12
                    sm:pr-16
                  "
                >
                  <p
                    className="
                      text-[10px]
                      uppercase
                      tracking-[0.3em]

                      text-indigo-300/60

                      sm:text-xs
                      sm:tracking-[0.35em]
                    "
                  >
                    {data.eyebrow}
                  </p>

                  <h2
                    className="
                      mt-3

                      text-4xl
                      font-bold
                      leading-[1.05]
                      tracking-tight

                      sm:mt-4
                      sm:text-5xl

                      md:text-6xl

                      lg:text-7xl
                    "
                  >
                    {title}
                  </h2>

                  <p
                    className="
                      mt-5

                      max-w-5xl

                      text-sm
                      leading-7

                      text-white/45

                      sm:mt-6
                      sm:text-base
                      sm:leading-8

                      lg:text-lg
                      lg:leading-8
                    "
                  >
                    {data.description}
                  </p>
                </div>

                {/* =================================================
                    WEBSITE PREVIEW
                ================================================== */}

                <div
                  className="
                    mt-8

                    w-full
                    min-w-0

                    overflow-hidden

                    rounded-[22px]

                    border
                    border-white/10

                    bg-white/[0.025]

                    sm:mt-9
                    sm:rounded-[26px]

                    lg:mt-10
                    lg:rounded-[30px]
                  "
                >
                  {/* Browser header */}

                  <div
                    className="
                      flex
                      items-center
                      justify-between

                      border-b
                      border-white/10

                      px-4
                      py-3

                      sm:px-5
                      sm:py-4
                    "
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="
                          h-2
                          w-2
                          rounded-full
                          bg-red-400/60

                          sm:h-2.5
                          sm:w-2.5
                        "
                      />

                      <span
                        className="
                          h-2
                          w-2
                          rounded-full
                          bg-yellow-400/60

                          sm:h-2.5
                          sm:w-2.5
                        "
                      />

                      <span
                        className="
                          h-2
                          w-2
                          rounded-full
                          bg-green-400/60

                          sm:h-2.5
                          sm:w-2.5
                        "
                      />
                    </div>

                    <span
                      className="
                        hidden

                        text-[10px]
                        uppercase
                        tracking-[0.25em]

                        text-white/20

                        sm:block
                      "
                    >
                      {title} · Preview
                    </span>

                    <span
                      className="
                        text-[9px]
                        uppercase
                        tracking-[0.2em]

                        text-white/20

                        sm:text-[10px]
                        sm:tracking-widest
                      "
                    >
                      WEB APP
                    </span>
                  </div>

                  {/* Preview */}

                  <div
                    className="
                      w-full
                      min-w-0

                      p-3

                      sm:p-5

                      lg:p-6
                    "
                  >
                    {title === "BiteRush" && (
                      <BiteRushPreview />
                    )}

                    {title === "TaskFlow" && (
                      <TaskFlowPreview />
                    )}

                    {title !== "BiteRush" &&
                      title !== "TaskFlow" && (
                        <div
                          className="
                            flex
                            h-[260px]
                            items-center
                            justify-center

                            sm:h-[320px]
                          "
                        >
                          <span
                            className="
                              text-5xl
                              text-white/10
                            "
                          >
                            &lt;/&gt;
                          </span>
                        </div>
                      )}
                  </div>
                </div>

                {/* =================================================
                    LOWER INFORMATION
                ================================================== */}

                <div
                  className="
                    mt-8

                    border-t
                    border-white/[0.06]

                    pt-7

                    sm:mt-9
                    sm:pt-8

                    lg:mt-10
                    lg:pt-9
                  "
                >
                  {/* =================================================
                      TECHNOLOGY
                  ================================================== */}

                  <section>
                    <p
                      className="
                        text-[10px]
                        font-medium
                        uppercase
                        tracking-[0.28em]

                        text-white/25

                        sm:text-xs
                        sm:tracking-[0.3em]
                      "
                    >
                      Built With
                    </p>

                    <div
                      className="
                        mt-3

                        flex
                        flex-wrap
                        gap-2

                        sm:mt-4
                      "
                    >
                      {data.stack.map((tech) => (
                        <span
                          key={tech}
                          className="
                            rounded-full

                            border
                            border-white/10

                            bg-white/[0.03]

                            px-3.5
                            py-1.5

                            text-[11px]
                            text-white/50

                            transition-all
                            duration-300

                            hover:border-white/20
                            hover:bg-white/[0.06]
                            hover:text-white/80

                            sm:px-4
                            sm:py-2
                            sm:text-xs
                          "
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </section>

                  {/* =================================================
                      FEATURES
                  ================================================== */}

                  <section className="mt-8 sm:mt-9">
                    <div
                      className="
                        flex
                        items-end
                        justify-between
                        gap-4
                      "
                    >
                      <div>
                        <p
                          className="
                            text-[10px]
                            font-medium
                            uppercase
                            tracking-[0.28em]

                            text-white/25

                            sm:text-xs
                            sm:tracking-[0.3em]
                          "
                        >
                          Key Features
                        </p>

                        <p
                          className="
                            mt-2

                            text-xs
                            text-white/25
                          "
                        >
                          What makes this project work
                        </p>
                      </div>

                      <span
                        className="
                          hidden

                          text-[10px]
                          uppercase
                          tracking-widest

                          text-white/15

                          sm:block
                        "
                      >
                        {data.features.length} Features
                      </span>
                    </div>

                    {/* IMPORTANT:
                        1 column mobile
                        2 columns tablet/desktop
                        Each card gets much more width
                    */}

                    <div
                      className="
                        mt-4

                        grid
                        grid-cols-1
                        gap-3

                        sm:mt-5

                        md:grid-cols-2
                        md:gap-4

                        xl:gap-5
                      "
                    >
                      {data.features.map(
                        (feature, index) => (
                          <div
                            key={feature.title}
                            className="
                              group

                              min-w-0
                              w-full

                              rounded-[18px]

                              border
                              border-white/10

                              bg-white/[0.025]

                              p-4

                              transition-all
                              duration-300

                              hover:-translate-y-0.5
                              hover:border-white/15
                              hover:bg-white/[0.045]

                              sm:rounded-[20px]
                              sm:p-5

                              lg:p-6
                            "
                          >
                            <div
                              className="
                                flex
                                items-start
                                justify-between
                                gap-4
                              "
                            >
                              <span
                                className="
                                  shrink-0

                                  text-[10px]
                                  font-medium

                                  text-white/20
                                "
                              >
                                {String(index + 1).padStart(
                                  2,
                                  "0"
                                )}
                              </span>

                              <span
                                className="
                                  mt-0.5

                                  h-1.5
                                  w-1.5
                                  shrink-0

                                  rounded-full

                                  bg-white/10

                                  transition-all
                                  duration-300

                                  group-hover:bg-indigo-300/50
                                "
                              />
                            </div>

                            <h3
                              className="
                                mt-3

                                text-sm
                                font-semibold
                                leading-5

                                text-white/85

                                sm:text-base
                                sm:leading-6
                              "
                            >
                              {feature.title}
                            </h3>

                            <p
                              className="
                                mt-2

                                max-w-full

                                text-xs
                                leading-5

                                text-white/35

                                sm:text-sm
                                sm:leading-6
                              "
                            >
                              {feature.description}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </section>

                  {/* =================================================
                      ACTIONS
                  ================================================== */}

                  {(data.liveUrl ||
                    data.githubUrl) && (
                    <section
                      className="
                        mt-8

                        flex
                        flex-col
                        gap-3

                        border-t
                        border-white/[0.06]

                        pt-7

                        sm:mt-9
                        sm:flex-row
                        sm:items-center
                        sm:pt-8
                      "
                    >
                      {data.liveUrl && (
                        <a
                          href={data.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="
                            inline-flex
                            items-center
                            justify-center

                            rounded-full

                            bg-white

                            px-6
                            py-3

                            text-sm
                            font-semibold

                            text-black

                            transition-all
                            duration-300

                            hover:scale-[1.015]
                            hover:opacity-90

                            sm:px-7
                            sm:py-3.5
                          "
                        >
                          Preview This Website →
                        </a>
                      )}

                      {data.githubUrl && (
                        <a
                          href={data.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="
                            inline-flex
                            items-center
                            justify-center

                            rounded-full

                            border
                            border-white/10

                            bg-white/[0.03]

                            px-6
                            py-3

                            text-sm
                            text-white/60

                            transition-all
                            duration-300

                            hover:border-white/20
                            hover:bg-white/[0.07]
                            hover:text-white

                            sm:px-7
                            sm:py-3.5
                          "
                        >
                          GitHub →
                        </a>
                      )}
                    </section>
                  )}

                  <div className="h-2 sm:h-4" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* =========================================================
   BITERUSH PREVIEW
========================================================= */

function BiteRushPreview() {
  return (
    <div
      className="
        w-full
        min-w-0

        rounded-[20px]

        border
        border-white/10

        bg-[#0b0b0b]

        p-4

        sm:rounded-[22px]
        sm:p-6

        lg:p-7
      "
    >
      <div
        className="
          flex
          items-center
          justify-between
          gap-4
        "
      >
        <div className="min-w-0">
          <p className="text-xs text-white/25">
            BiteRush
          </p>

          <h3
            className="
              mt-1

              text-xl
              font-bold
              leading-tight

              sm:text-2xl

              lg:text-3xl
            "
          >
            What are you craving?
          </h3>
        </div>

        <div
          className="
            shrink-0

            rounded-full

            bg-orange-400/10

            px-3
            py-1.5

            text-[10px]
            text-orange-300
          "
        >
          🛒 3
        </div>
      </div>

      <div
        className="
          mt-5

          grid
          grid-cols-3

          gap-2

          sm:mt-6
          sm:gap-3
        "
      >
        {[
          ["🍕", "Pizza"],
          ["🍔", "Burgers"],
          ["🍜", "Asian"],
        ].map(([icon, label]) => (
          <div
            key={label}
            className="
              min-w-0

              rounded-xl

              border
              border-white/10

              bg-white/[0.03]

              p-3

              transition-all
              duration-300

              hover:bg-white/[0.055]

              sm:rounded-2xl
              sm:p-4
            "
          >
            <span className="text-xl sm:text-2xl">
              {icon}
            </span>

            <p
              className="
                mt-2

                text-[10px]
                text-white/45

                sm:mt-3
                sm:text-xs
              "
            >
              {label}
            </p>
          </div>
        ))}
      </div>

      <div
        className="
          mt-3

          rounded-xl

          border
          border-white/10

          bg-white/[0.025]

          p-4

          sm:mt-4
          sm:rounded-2xl
          sm:p-5
        "
      >
        <div
          className="
            flex
            items-center
            justify-between
            gap-4
          "
        >
          <div className="min-w-0">
            <p className="text-[10px] text-white/25">
              Featured restaurant
            </p>

            <p
              className="
                mt-1

                truncate

                text-sm
                font-semibold
              "
            >
              Crust & Co.
            </p>
          </div>

          <span
            className="
              shrink-0

              text-xs
              text-orange-300
            "
          >
            ★ 4.8
          </span>
        </div>

        <div
          className="
            mt-3

            grid
            grid-cols-3

            gap-2

            sm:mt-4
            sm:gap-3
          "
        >
          {[
            ["Pizza", "₹249"],
            ["Burger", "₹299"],
            ["Bread", "₹149"],
          ].map(([name, price]) => (
            <div
              key={name}
              className="
                min-w-0

                rounded-lg

                bg-white/[0.035]

                p-2.5

                sm:rounded-xl
                sm:p-3
              "
            >
              <div
                className="
                  h-12

                  rounded-md

                  bg-gradient-to-br
                  from-orange-400/10
                  to-red-500/5

                  sm:h-16
                  sm:rounded-lg
                "
              />

              <p
                className="
                  mt-2

                  truncate

                  text-[9px]
                  text-white/35

                  sm:text-[10px]
                "
              >
                {name}
              </p>

              <p
                className="
                  mt-1

                  text-[9px]
                  font-semibold

                  sm:text-[10px]
                "
              >
                {price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   TASKFLOW PREVIEW
========================================================= */

function TaskFlowPreview() {
  return (
    <div
      className="
        w-full
        min-w-0

        rounded-[20px]

        border
        border-white/10

        bg-[#0b0b0b]

        p-4

        sm:rounded-[22px]
        sm:p-6

        lg:p-7
      "
    >
      <div
        className="
          flex
          items-center
          justify-between
          gap-4
        "
      >
        <div className="min-w-0">
          <p className="text-xs text-white/25">
            Productivity Dashboard
          </p>

          <h3
            className="
              mt-1

              text-xl
              font-bold
              leading-tight

              sm:text-2xl

              lg:text-3xl
            "
          >
            Let's get things done.
          </h3>
        </div>

        <div
          className="
            flex
            h-9
            w-9
            shrink-0

            items-center
            justify-center

            rounded-xl

            bg-indigo-500/10

            text-indigo-300

            sm:h-10
            sm:w-10
          "
        >
          ✓
        </div>
      </div>

      <div
        className="
          mt-5

          grid
          grid-cols-3

          gap-2

          sm:mt-6
          sm:gap-3
        "
      >
        {[
          ["Completed", "18"],
          ["Remaining", "7"],
          ["Overdue", "2"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="
              min-w-0

              rounded-xl

              border
              border-white/10

              bg-white/[0.03]

              p-3

              sm:rounded-2xl
              sm:p-4
            "
          >
            <p
              className="
                truncate

                text-[9px]
                text-white/25
              "
            >
              {label}
            </p>

            <p
              className="
                mt-1

                text-lg
                font-bold

                sm:text-xl
              "
            >
              {value}
            </p>
          </div>
        ))}
      </div>

      <div
        className="
          mt-3

          rounded-xl

          border
          border-white/10

          bg-white/[0.025]

          p-4

          sm:mt-4
          sm:rounded-2xl
          sm:p-5
        "
      >
        <div
          className="
            flex
            items-center
            justify-between
            gap-4
          "
        >
          <p className="text-xs font-semibold">
            Today's Tasks
          </p>

          <span
            className="
              text-[9px]
              text-white/25

              sm:text-[10px]
            "
          >
            72% complete
          </span>
        </div>

        <div
          className="
            mt-3

            h-1.5

            overflow-hidden

            rounded-full

            bg-white/5
          "
        >
          <div
            className="
              h-full
              w-[72%]

              rounded-full

              bg-gradient-to-r
              from-indigo-400
              to-cyan-300
            "
          />
        </div>

        <div
          className="
            mt-3

            space-y-2
          "
        >
          {[
            ["Finish portfolio", true],
            ["Review project", true],
            ["Build new feature", false],
          ].map(([task, complete]) => (
            <div
              key={task as string}
              className="
                flex
                items-center
                gap-3

                rounded-xl

                bg-white/[0.025]

                p-2.5

                sm:p-3
              "
            >
              <div
                className={`
                  flex
                  h-6
                  w-6

                  shrink-0

                  items-center
                  justify-center

                  rounded-lg

                  text-[9px]

                  ${
                    complete
                      ? "bg-indigo-400/10 text-indigo-300"
                      : "border border-white/10 text-transparent"
                  }
                `}
              >
                ✓
              </div>

              <span
                className={`
                  min-w-0

                  truncate

                  text-xs

                  ${
                    complete
                      ? "text-white/30 line-through"
                      : "text-white/55"
                  }
                `}
              >
                {task as string}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}