"use client";

import Image from "next/image";
import { useState } from "react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

const tags = ["All", "Residential", "Commercial", "Industrial"];

export default function ProjectsPage() {
  const [activeTag, setActiveTag] = useState("All");

  const filtered =
    activeTag === "All"
      ? projects
      : projects.filter((p) => p.tag === activeTag);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Consultancy", href: "/consultancy" },
          { label: "Projects" },
        ]}
      />

      <h1 className="text-3xl font-bold">Project gallery</h1>
      <p className="mt-2 max-w-xl text-muted-foreground">
        A selection of gate, door, and access control installations completed by
        our engineering team.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActiveTag(tag)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
              activeTag === tag
                ? "border-brand-navy bg-brand-navy text-white"
                : "border-border text-muted-foreground hover:border-brand-navy/50",
            )}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <Card
            key={project.slug}
            className="corner-brackets overflow-hidden transition-shadow hover:shadow-md"
          >
            <div className="relative aspect-video">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                sizes="400px"
              />
            </div>
            <CardContent className="p-5">
              <Badge variant="outline">{project.tag}</Badge>
              <h3 className="mt-2 font-semibold">{project.title}</h3>
              <p className="text-sm text-muted-foreground">
                {project.location}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
