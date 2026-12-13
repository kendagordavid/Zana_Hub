"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SearchX } from "lucide-react";
import { CourseCard } from "@/components/learn/course-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Course } from "@/types";
import { cn } from "@/lib/utils";

const durations = [
  { value: "any", label: "Any" },
  { value: "short", label: "Under 6 weeks" },
  { value: "long", label: "6+ weeks" },
] as const;

type Duration = (typeof durations)[number]["value"];

function weeks(course: Course) {
  return Number.parseInt(course.duration, 10) || 0;
}

export function CourseCatalog({
  courses,
  initialCategory = "All",
}: {
  courses: Course[];
  initialCategory?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [level, setLevel] = useState("All");
  const [duration, setDuration] = useState<Duration>("any");

  const categories = useMemo(
    () => ["All", ...new Set(courses.map((course) => course.category))],
    [courses],
  );
  const levels = useMemo(
    () => ["All", ...new Set(courses.map((course) => course.level))],
    [courses],
  );

  const results = courses.filter((course) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      [course.title, course.description, course.instructor, course.category]
        .join(" ")
        .toLowerCase()
        .includes(q);
    const matchesDuration =
      duration === "any" ||
      (duration === "short" ? weeks(course) < 6 : weeks(course) >= 6);
    return (
      matchesQuery &&
      matchesDuration &&
      (category === "All" || course.category === category) &&
      (level === "All" || course.level === level)
    );
  });

  const isFiltered =
    query !== "" || category !== "All" || level !== "All" || duration !== "any";

  function reset() {
    setQuery("");
    setCategory("All");
    setLevel("All");
    setDuration("any");
  }

  return (
    <div className="mt-10 flex flex-col gap-8 lg:flex-row">
      <aside className="w-full shrink-0 lg:w-64">
        <div className="sticky top-24 space-y-6 rounded-lg border bg-card p-5">
          <div>
            <Label htmlFor="search">Search courses</Label>
            <div className="relative mt-1.5">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="PLC, wiring, safety…"
                className="pl-8"
              />
            </div>
          </div>
          <ChipGroup label="Category" options={categories} value={category} onChange={setCategory} />
          <ChipGroup label="Level" options={levels} value={level} onChange={setLevel} />
          <ChipGroup
            label="Duration"
            options={durations.map((d) => d.value)}
            labels={Object.fromEntries(durations.map((d) => [d.value, d.label]))}
            value={duration}
            onChange={(value) => setDuration(value as Duration)}
          />
          {isFiltered && (
            <Button variant="ghost" size="sm" className="w-full" onClick={reset}>
              Clear filters
            </Button>
          )}
        </div>
      </aside>

      <div className="flex-1">
        <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">
          {results.length} {results.length === 1 ? "course" : "courses"}{" "}
          {isFiltered ? "match your filters" : "available"}
        </p>
        {results.length === 0 ? (
          <div className="flex flex-col items-center rounded-lg border border-dashed py-16 text-center">
            <SearchX className="size-8 text-muted-foreground" />
            <p className="mt-3 font-medium">No courses match those filters</p>
            <Button variant="outline" size="sm" className="mt-4" onClick={reset}>
              Clear filters
            </Button>
          </div>
        ) : (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {results.map((course) => (
                <motion.div
                  key={course.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                >
                  <CourseCard course={course} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function ChipGroup({
  label,
  options,
  labels,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  labels?: Record<string, string>;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onChange(option)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              value === option
                ? "border-brand-primary bg-brand-primary text-brand-primary-foreground"
                : "hover:border-brand-primary/40 hover:bg-accent",
            )}
          >
            {labels?.[option] ?? option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
