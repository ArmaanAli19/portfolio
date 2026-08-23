import axios from "axios";

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  githubUrl: string;
  liveUrl: string;
  category: string;
}

export interface User {
  id?: number;
  name: string;
  email: string;
  password: string;
}

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

/* ----------------------------- PROJECT API ----------------------------- */

export async function getProjects(): Promise<Project[]> {
  const response = await api.get<Project[]>("/projects");
  return response.data;
}

export async function createProject(
  project: Project
): Promise<Project> {
  const response = await api.post<Project>(
    "/projects",
    project
  );

  return response.data;
}

export async function deleteProject(
  id: number
): Promise<void> {
  await api.delete(`/projects/${id}`);
}

/* ------------------------------ USER API ------------------------------ */

export async function registerUser(
  user: User
): Promise<User> {
  const response = await api.post<User>(
    "/users/register",
    user
  );

  return response.data;
}

export async function loginUser(
  email: string,
  password: string
): Promise<User> {
  const response = await api.post<User>(
    "/users/login",
    {
      email,
      password,
    }
  );

  return response.data;
}

export default api;