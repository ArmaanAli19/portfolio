import { useEffect, useState } from "react";
import { getProjects } from "../services/api";

type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  githubUrl: string;
  liveUrl: string;
  category: string;
};

export default function ProjectList() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const data = await getProjects();
    setProjects(data);
    setLoading(false);
  };

  if (loading) return <p>Loading projects...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Projects</h2>

      {projects.length === 0 ? (
        <p>No projects found</p>
      ) : (
        <div style={{ display: "grid", gap: "15px" }}>
          {projects.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                borderRadius: "10px",
              }}
            >
              <h3>{p.title}</h3>
              <p>{p.description}</p>

              <p><b>Category:</b> {p.category}</p>

              <div style={{ display: "flex", gap: "10px" }}>
                {p.githubUrl && (
                  <a href={p.githubUrl} target="_blank">
                    GitHub
                  </a>
                )}
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank">
                    Live
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}