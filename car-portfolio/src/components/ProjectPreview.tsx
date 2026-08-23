import { useState } from "react";

import MagneticCard from "./MagneticCard";
import ProjectModal from "./ProjectModal";

import type { Project } from "../services/api";

type Props = {
  project: Project;
};

function MiniWebsite({ project }: Props) {
  return (
    <div className="h-full w-full overflow-y-auto">
      {/* Navbar */}
      <div className="sticky top-0 flex items-center justify-between border-b border-white/10 bg-black/30 p-4 backdrop-blur-md">
        <h3 className="text-sm font-bold">
          {project.title}
        </h3>

        <div className="flex gap-4 text-xs text-white/60">
          <span>Home</span>
          <span>Projects</span>
          <span>Contact</span>
        </div>
      </div>

      {/* Hero */}
      <div className="p-6">
        <h2 className="text-3xl font-bold">
          {project.title}
        </h2>

        <p className="mt-2 text-sm text-white/60">
          {project.description}
        </p>

        <div className="mt-6 flex h-40 items-center justify-center rounded-2xl bg-gradient-to-br from-white/10 to-white/5">
          <span className="text-white/40">
            {project.category}
          </span>
        </div>
      </div>

      {/* Features */}
      <div className="space-y-4 p-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-16 rounded-xl border border-white/10 bg-white/5"
          />
        ))}
      </div>

      {/* Buttons */}
      <div className="flex gap-4 p-6">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl bg-white/10 px-5 py-3 text-sm transition hover:bg-white/20"
        >
          GitHub
        </a>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl bg-white px-5 py-3 text-sm text-black transition hover:opacity-80"
        >
          Live Demo
        </a>
      </div>

      {/* Footer */}
      <div className="p-6 text-xs text-white/40">
        Powered by Spring Boot + React + MySQL
      </div>
    </div>
  );
}

export default function ProjectPreview({
  project,
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <MagneticCard>
        <div
          onClick={() => setOpen(true)}
          className="
            group
            h-[850px]
            w-[700px]
            shrink-0
            cursor-pointer
            overflow-hidden
            rounded-[40px]
            border
            border-white/10
            bg-white/5
            backdrop-blur-xl
            transition-all
            duration-500
            hover:border-white/20
          "
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 p-5">
            <div>
              <h2 className="text-2xl font-bold">
                {project.title}
              </h2>

              <p className="text-sm text-white/50">
                {project.category}
              </p>
            </div>

            <div className="rounded-full bg-white/10 px-4 py-2 text-xs">
              LIVE
            </div>
          </div>

          {/* Preview */}
          <div className="h-[780px] overflow-y-auto">
            <MiniWebsite project={project} />
          </div>
        </div>
      </MagneticCard>

      <ProjectModal
        open={open}
        onClose={() => setOpen(false)}
        title={project.title}
      />
    </>
  );
}