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

export interface Review {
  id?: number;
  name: string;
  role: string;
  review: string;
  rating: number;
}

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

/* ---------------- PROJECTS ---------------- */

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

/* ---------------- USERS ---------------- */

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

/* ---------------- REVIEWS ---------------- */

export async function getReviews(): Promise<Review[]> {
  const response = await api.get<Review[]>("/reviews");
  return response.data;
}

export async function createReview(
  review: Review
): Promise<Review> {
  const response = await api.post<Review>(
    "/reviews",
    review
  );

  return response.data;
}

export async function deleteReview(
  id: number
): Promise<void> {
  await api.delete(`/reviews/${id}`);
}

export default api;