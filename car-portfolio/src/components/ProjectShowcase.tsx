import { useEffect, useState } from "react";

import ProjectPreview from "./ProjectPreview";

import {
  getProjects,
  type Project,
} from "../services/api";

const portfolioProjects: Project[] = [
  {
    id: 1,
    title: "BiteRush",
    description:
      "A modern food ordering application with restaurant discovery, category browsing, cart management, checkout flow and live-style order tracking.",
    image: "",
    githubUrl: "",
    liveUrl: "",
    category: "Food Ordering / Food Delivery",
  },
  {
    id: 2,
    title: "TaskFlow",
    description:
      "A modern productivity and task management application with task organization, progress tracking, drag-and-drop reordering and persistent local storage.",
    image: "",
    githubUrl: "",
    liveUrl:
      "https://taskflow-2-delta.vercel.app/",
    category: "Productivity & Task Management",
  },
];

export default function ProjectShowcase() {
  const [activeProject, setActiveProject] =
    useState<string | null>(null);

  const [projects, setProjects] =
    useState<Project[]>(portfolioProjects);

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await getProjects();

        if (data && data.length > 0) {
          setProjects(data);
        } else {
          setProjects(portfolioProjects);
        }
      } catch (error) {
        console.warn(
          "Could not load projects from API. Using portfolio projects instead.",
          error
        );

        setProjects(portfolioProjects);
      }
    }

    loadProjects();
  }, []);

  return (
    <section
      data-section="Projects"
      className="
        relative
        min-h-screen
        overflow-hidden
        py-32
      "
    >
      {/* Background glow */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
        "
      >
        <div
          className="
            absolute
            left-1/2
            top-1/2

            h-[600px]
            w-[600px]

            -translate-x-1/2
            -translate-y-1/2

            rounded-full

            bg-white/[0.03]

            blur-3xl
          "
        />
      </div>

      <div className="relative z-10">
        {/* Header */}

        <div className="mb-20 px-6 text-center">
          <p
            className="
              mb-4
              text-sm
              uppercase
              tracking-[0.4em]
              text-white/40
            "
          >
            Featured Work
          </p>

          <h2
            className="
              text-5xl
              font-bold
              tracking-tight

              sm:text-6xl
              md:text-7xl
              lg:text-8xl
            "
          >
            Selected Projects
          </h2>

          <p
            className="
              mx-auto
              mt-8
              max-w-3xl
              text-base
              leading-7
              text-white/60

              sm:text-lg
              sm:leading-8
            "
          >
            Interactive products,
            immersive experiences,
            premium interfaces and
            modern web systems.
          </p>
        </div>

        {/* Project Cards */}

        <div
          className="
            flex
            w-full
            items-stretch
            gap-8
            overflow-x-auto
            overflow-y-visible

            px-6
            pb-16

            snap-x
            snap-mandatory

            sm:gap-10
            sm:px-10

            lg:gap-12
            lg:px-16

            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          {projects.map((project) => {
            const faded =
              activeProject !== null &&
              activeProject !== project.title;

            return (
              <div
                key={project.id}
                className="
                  flex
                  h-[620px]
                  w-[340px]
                  min-w-[340px]
                  shrink-0

                  snap-center

                  sm:h-[660px]
                  sm:w-[440px]
                  sm:min-w-[440px]

                  lg:h-[700px]
                  lg:w-[500px]
                  lg:min-w-[500px]

                  xl:h-[720px]
                  xl:w-[540px]
                  xl:min-w-[540px]

                  transition-all
                  duration-500
                "
                style={{
                  opacity: faded ? 0.35 : 1,
                  transform: faded
                    ? "scale(0.96)"
                    : "scale(1)",
                }}
                onMouseEnter={() =>
                  setActiveProject(
                    project.title
                  )
                }
                onMouseLeave={() =>
                  setActiveProject(null)
                }
              >
                <div className="h-full w-full">
                  <ProjectPreview
                    project={project}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}