export type Course = {
  slug: string;
  title: string;
  instructor: string;
  category: string;
  level: string;
  duration: string;
  price: number;
  rating: number;
  reviewCount: number;
  modules: number;
  lessons: number;
  image: string;
  description: string;
  requirements: string[];
  curriculum: { title: string; lessons: string[] }[];
};

export type TrainingProgram = {
  slug: string;
  title: string;
  skillArea: string;
  location: string;
  nextIntake: string;
  durationDays: number;
  seatsLeft: number;
  totalSeats: number;
  price: number;
  image: string;
  description: string;
  outcomes: string[];
  schedule: { day: string; topics: string[] }[];
  prerequisites: string[];
  toolsProvided: string[];
  certification: string;
  instructor: {
    name: string;
    title: string;
    bio: string;
  };
};

export type Product = {
  slug: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  inStock: boolean;
  image: string;
  images: string[];
  description: string;
  specs: Record<string, string>;
  /** Set for equipment that belongs to a course section, e.g. "gate-automation" */
  collection?: string;
};

export type Project = {
  slug: string;
  title: string;
  tag: string;
  location: string;
  image: string;
  description: string;
};
