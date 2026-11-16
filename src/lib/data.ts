import coursesData from "@/data/courses.json";
import { GATE_COURSE_SLUG } from "@/data/gate-automation";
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

/** Every course, including the Gate Automation course. */
export const allCourses = (coursesData as Course[]).map((course) => ({
  ...course,
  image: courseImages[course.slug] ?? course.image,
}));

/** The flagship gate course lives in its own section, /gate-automation. */
export const gateCourse = allCourses.find((course) => course.slug === GATE_COURSE_SLUG)!;

/** Courses listed in the general catalog (everything except the gate course). */
export const courses = allCourses.filter((course) => course.slug !== GATE_COURSE_SLUG);

export const trainingPrograms = (trainingProgramsData as TrainingProgram[]).map(
  (program) => ({
    ...program,
    image: trainingImages[program.slug] ?? program.image,
  }),
);

export const allProducts = (productsData as unknown as Product[]).map(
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

/** Products sold in the shop. Gate equipment is shown in the gate section instead. */
export const products = allProducts.filter((product) => !product.collection);

/** Equipment trainees work with in the Gate Automation course. */
export const gateKitProducts = allProducts.filter(
  (product) => product.collection === GATE_COURSE_SLUG,
);

export const projects = (projectsData as Project[]).map((project) => ({
  ...project,
  image: projectImages[project.slug] ?? project.image,
}));

export function getCourse(slug: string) {
  return allCourses.find((course) => course.slug === slug);
}

export function getTrainingProgram(slug: string) {
  return trainingPrograms.find((program) => program.slug === slug);
}

export function getProduct(slug: string) {
  return allProducts.find((product) => product.slug === slug);
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
