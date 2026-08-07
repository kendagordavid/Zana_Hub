import coursesData from "@/data/courses.json";
import trainingProgramsData from "@/data/training-programs.json";
import productsData from "@/data/products.json";
import projectsData from "@/data/projects.json";
import type { Course, Product, Project, TrainingProgram } from "@/types";

export const courses = coursesData as Course[];
export const trainingPrograms = trainingProgramsData as TrainingProgram[];
export const products = productsData as unknown as Product[];
export const projects = projectsData as Project[];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}

export function getTrainingProgram(slug: string) {
  return trainingPrograms.find((program) => program.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
