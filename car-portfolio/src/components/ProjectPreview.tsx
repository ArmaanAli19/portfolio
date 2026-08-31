import { useState } from "react";

import MagneticCard from "./MagneticCard";
import ProjectModal from "./ProjectModal";

import type { Project } from "../services/api";

type Props = {
  project: Project;
};

function getTheme(title: string) {
  if (title === "BiteRush") {
    return {
      icon: "🍔",
      accent:
        "from-orange-500/20 via-red-500/10 to-transparent",
      glow: "bg-orange-500/10",
      badge: "Food",
    };
  }

  if (title === "TaskFlow") {
    return {
      icon: "✓",
      accent:
        "from-indigo-500/20 via-cyan-500/10 to-transparent",
      glow: "bg-indigo-500/10",
      badge: "Productivity",
    };
  }

  return {
    icon: "</>",
    accent: "from-white/10 to-transparent",
    glow: "bg-white/5",
    badge: "Project",
  };
}

function ProjectVisual({
  project,
}: Props) {
  /* =========================================================
     BITERUSH
  ========================================================= */

  if (project.title === "BiteRush") {
    return (
      <div
        className="
          relative
          h-full
          w-full
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-[#090909]
          p-5
        "
      >
        {/* Header */}

        <div
          className="
            flex
            items-center
            justify-between
            border-b
            border-white/10
            pb-4
          "
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">
              🍔
            </span>

            <span className="text-xs font-semibold">
              BiteRush
            </span>
          </div>

          <span
            className="
              rounded-full
              bg-orange-400/10
              px-2.5
              py-1
              text-[9px]
              text-orange-300
            "
          >
            3 items
          </span>
        </div>

        {/* Hero */}

        <div className="mt-5">
          <p
            className="
              text-[9px]
              uppercase
              tracking-[0.2em]
              text-white/25
            "
          >
            Discover
          </p>

          <p
            className="
              mt-2
              text-xl
              font-bold
            "
          >
            What are you craving?
          </p>
        </div>

        {/* Categories */}

        <div
          className="
            mt-5
            grid
            grid-cols-3
            gap-2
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
                rounded-xl
                border
                border-white/10
                bg-white/[0.035]
                p-3
                transition-all
                duration-300
                hover:bg-white/[0.06]
              "
            >
              <div className="text-xl">
                {icon}
              </div>

              <p
                className="
                  mt-2
                  text-[9px]
                  text-white/45
                "
              >
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* Restaurant */}

        <div
          className="
            mt-4
            rounded-2xl
            border
            border-white/10
            bg-white/[0.025]
            p-4
          "
        >
          <div
            className="
              flex
              items-center
              justify-between
            "
          >
            <div>
              <p
                className="
                  text-[9px]
                  text-white/25
                "
              >
                Featured
              </p>

              <p
                className="
                  mt-1
                  text-xs
                  font-semibold
                "
              >
                Crust & Co.
              </p>
            </div>

            <span
              className="
                text-[9px]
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
            "
          >
            {[
              "Pizza",
              "Burger",
              "Bread",
            ].map((item) => (
              <div key={item}>
                <div
                  className="
                    h-12
                    rounded-lg
                    bg-gradient-to-br
                    from-orange-400/10
                    to-red-500/5
                  "
                />

                <p
                  className="
                    mt-1.5
                    text-[8px]
                    text-white/35
                  "
                >
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================
     TASKFLOW
  ========================================================= */

  if (project.title === "TaskFlow") {
    return (
      <div
        className="
          relative
          h-full
          w-full
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-[#090909]
          p-5
        "
      >
        {/* Header */}

        <div
          className="
            flex
            items-center
            justify-between
            border-b
            border-white/10
            pb-4
          "
        >
          <div>
            <p
              className="
                text-[9px]
                text-white/25
              "
            >
              Good afternoon
            </p>

            <p
              className="
                mt-1
                text-sm
                font-bold
              "
            >
              TaskFlow
            </p>
          </div>

          <div
            className="
              flex
              h-7
              w-7
              items-center
              justify-center
              rounded-lg
              bg-indigo-500/10
              text-xs
              text-indigo-300
            "
          >
            ✓
          </div>
        </div>

        {/* Statistics */}

        <div
          className="
            mt-5
            grid
            grid-cols-3
            gap-2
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
                rounded-xl
                border
                border-white/10
                bg-white/[0.035]
                p-3
              "
            >
              <p
                className="
                  text-[8px]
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
                "
              >
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Task list */}

        <div
          className="
            mt-4
            rounded-2xl
            border
            border-white/10
            bg-white/[0.025]
            p-4
          "
        >
          <div
            className="
              flex
              items-center
              justify-between
            "
          >
            <p
              className="
                text-xs
                font-semibold
              "
            >
              Today's Tasks
            </p>

            <span
              className="
                text-[8px]
                text-white/25
              "
            >
              72%
            </span>
          </div>

          {/* Progress */}

          <div
            className="
              mt-3
              h-1.5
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

          {/* Tasks */}

          <div
            className="
              mt-4
              space-y-2
            "
          >
            {[
              ["Finish portfolio", true],
              ["Review project", true],
              ["Build new feature", false],
            ].map(
              ([task, complete]) => (
                <div
                  key={task as string}
                  className="
                    flex
                    items-center
                    gap-2
                    rounded-lg
                    bg-white/[0.025]
                    p-2
                  "
                >
                  <div
                    className={`
                      flex
                      h-5
                      w-5
                      items-center
                      justify-center
                      rounded-md
                      text-[8px]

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
                      text-[9px]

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
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================
     FALLBACK
  ========================================================= */

  return (
    <div
      className="
        flex
        h-full
        items-center
        justify-center
        rounded-2xl
        border
        border-white/10
        bg-white/[0.03]
      "
    >
      <span
        className="
          text-3xl
          text-white/20
        "
      >
        &lt;/&gt;
      </span>
    </div>
  );
}

/* =========================================================
   PROJECT PREVIEW
========================================================= */

export default function ProjectPreview({
  project,
}: Props) {
  const [open, setOpen] =
    useState(false);

  const theme =
    getTheme(project.title);

  return (
    <>
      <MagneticCard>
        <article
          onClick={() => setOpen(true)}
          className="
            group
            w-full
            cursor-pointer
            overflow-hidden
            rounded-[30px]
            border
            border-white/10
            bg-white/[0.035]
            shadow-[0_20px_80px_rgba(0,0,0,0.35)]
            backdrop-blur-xl
            transition-all
            duration-500

            hover:border-white/20
            hover:bg-white/[0.05]
          "
        >
          {/* =================================================
              HEADER
          ================================================== */}

          <div
            className={`
              relative
              overflow-hidden
              bg-gradient-to-br
              ${theme.accent}
              p-6

              sm:p-7
            `}
          >
            {/* Glow */}

            <div
              className={`
                pointer-events-none
                absolute
                right-[-70px]
                top-[-70px]
                h-48
                w-48
                rounded-full
                ${theme.glow}
                blur-[90px]
                transition-transform
                duration-700
                group-hover:scale-125
              `}
            />

            {/* Project heading */}

            <div
              className="
                relative
                flex
                items-start
                justify-between
                gap-4
              "
            >
              <div>
                <div
                  className="
                    flex
                    items-center
                    gap-3
                  "
                >
                  <div
                    className="
                      flex
                      h-10
                      w-10
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-white/10
                      bg-black/20
                      text-sm
                    "
                  >
                    {theme.icon}
                  </div>

                  <div>
                    <h2
                      className="
                        text-xl
                        font-bold

                        sm:text-2xl
                      "
                    >
                      {project.title}
                    </h2>

                    <p
                      className="
                        mt-0.5
                        text-[11px]
                        text-white/35
                      "
                    >
                      {project.category}
                    </p>
                  </div>
                </div>
              </div>

              <span
                className="
                  shrink-0

                  rounded-full

                  border
                  border-white/10

                  bg-black/20

                  px-3
                  py-1.5

                  text-[9px]

                  uppercase

                  tracking-widest

                  text-white/40
                "
              >
                {theme.badge}
              </span>
            </div>

            {/* Description */}

            <p
              className="
                relative

                mt-5

                max-w-md

                text-sm

                leading-6

                text-white/45
              "
            >
              {project.description}
            </p>
          </div>

          {/* =================================================
              MINI PREVIEW
          ================================================== */}

          <div
            className="
              px-5
              pb-5

              sm:px-6
              sm:pb-6
            "
          >
            <div
              className="
                mt-1

                h-[270px]

                overflow-hidden

                rounded-2xl

                transition-transform

                duration-700

                group-hover:scale-[1.015]

                sm:h-[300px]
              "
            >
              <ProjectVisual
                project={project}
              />
            </div>

            {/* =================================================
                CTA
            ================================================== */}

            <div
              className="
                mt-5

                flex

                items-center

                justify-between

                gap-4
              "
            >
              <div>
                <p
                  className="
                    text-[10px]

                    uppercase

                    tracking-[0.25em]

                    text-white/20
                  "
                >
                  Interactive Preview
                </p>

                <p
                  className="
                    mt-1

                    text-xs

                    text-white/35
                  "
                >
                  Click to explore project
                </p>
              </div>

              <div
                className="
                  flex

                  h-10
                  w-10

                  shrink-0

                  items-center

                  justify-center

                  rounded-full

                  border
                  border-white/10

                  bg-white/[0.03]

                  text-white/40

                  transition-all

                  duration-300

                  group-hover:translate-x-1

                  group-hover:border-white/20

                  group-hover:bg-white/10

                  group-hover:text-white
                "
              >
                →
              </div>
            </div>
          </div>
        </article>
      </MagneticCard>

      {/* =====================================================
          PROJECT MODAL
      ====================================================== */}

      <ProjectModal
        open={open}
        onClose={() => setOpen(false)}
        title={project.title}
      />
    </>
  );
}

