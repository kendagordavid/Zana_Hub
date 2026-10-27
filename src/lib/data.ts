import coursesData from "@/data/courses.json";
import trainingProgramsData from "@/data/training-programs.json";
import productsData from "@/data/products.json";
import projectsData from "@/data/projects.json";
import {
  courseImages,
  productImages,
  projectImages,
  trainingImages,
} from "@/lib/media-paths";
import type { Course, Product, Project, TrainingProgram } from "@/types";

export const courses = (coursesData as Course[]).map((course) => ({
  ...course,
  image: courseImages[course.slug] ?? course.image,
}));

export const trainingPrograms = (trainingProgramsData as TrainingProgram[]).map(
  (program) => ({
    ...program,
    image: trainingImages[program.slug] ?? program.image,
  }),
);

export const products = (productsData as unknown as Product[]).map(
  (product) => {
    const media = productImages[product.slug];
    if (!media) return product;
    return {
      ...product,
      image: media.image,
      images: media.images,
    };
  },
);

export const projects = (projectsData as Project[]).map((project) => ({
  ...project,
  image: projectImages[project.slug] ?? project.image,
}));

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
