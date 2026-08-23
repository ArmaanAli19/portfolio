import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import ProjectCard from "./ProjectCard";
import ProjectProgress from "./ProjectProgress";

export default function HorizontalProjects() {
  const targetRef =
    useRef<HTMLDivElement>(null);

  const projects = [
    {
      title: "Luxury Portfolio",
      tech:
        "React • TypeScript • Three.js",
    },
    {
      title: "Job Portal",
      tech: "Spring Boot • React",
    },
    {
      title: "E-Commerce",
      tech: "React • Stripe",
    },
    {
      title: "Analytics Dashboard",
      tech: "React • Charts",
    },
  ];

  const [activeProject, setActiveProject] =
    useState(0);

  const { scrollYProgress } =
    useScroll({
      target: targetRef,
    });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "-75%"]
  );

  useEffect(() => {
    const unsubscribe =
      scrollYProgress.on(
        "change",
        (value) => {
          const index = Math.min(
            projects.length - 1,
            Math.floor(
              value * projects.length
            )
          );

          setActiveProject(index);
        }
      );

    return () => unsubscribe();
  }, [scrollYProgress, projects.length]);

  return (
    <section
      ref={targetRef}
      data-section="Projects"
      className="relative h-[400vh]"
    >
      <div
        className="
          sticky
          top-0
          flex
          h-screen
          items-center
          overflow-hidden
        "
      >
        <ProjectProgress
          activeProject={activeProject}
          totalProjects={projects.length}
        />

        <motion.div
          style={{ x }}
          className="
            flex
            gap-12
            px-20
          "
        >
          {projects.map(
            (project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                total={
                  projects.length
                }
                active={
                  activeProject ===
                  index
                }
              />
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}