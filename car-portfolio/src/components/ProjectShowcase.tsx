import { useEffect, useState } from "react";

import ProjectPreview from "./ProjectPreview";

import {
  getProjects,
  type Project,
} from "../services/api";

export default function ProjectShowcase() {
  const [activeProject, setActiveProject] =
    useState<string | null>(null);

  const [projects, setProjects] =
    useState<Project[]>([]);

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (error) {
        console.error(error);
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
      py-32
      overflow-hidden
      "
    >
      {/* Background glow */}
      <div
        className="
        absolute
        inset-0
        pointer-events-none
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
        <div className="mb-20 text-center">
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
            text-6xl
            font-bold
            md:text-8xl
            "
          >
            Selected Projects
          </h2>

          <p
            className="
            mx-auto
            mt-8
            max-w-3xl
            text-xl
            text-white/60
            "
          >
            Interactive products,
            immersive experiences,
            premium interfaces and
            modern web systems.
          </p>
        </div>

        <div
          className="
          flex
          gap-12
          overflow-x-auto
          px-12
          pb-12
          snap-x
          snap-mandatory
          "
        >
          {projects.map((project) => {
            const faded =
              activeProject &&
              activeProject !== project.title;

            return (
              <div
                key={project.id}
                className="
                snap-center
                transition-all
                duration-500
                "
                style={{
                  opacity: faded ? 0.35 : 1,
                  transform: faded
                    ? "scale(0.95)"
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
                <ProjectPreview
                  project={project}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}