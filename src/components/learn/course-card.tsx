import Image from "next/image";
import Link from "next/link";
import { BookOpen, Clock, Sparkles, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { formatPrice } from "@/lib/format";
import type { Course } from "@/types";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Card className="card-lift group h-full gap-3 overflow-hidden rounded-2xl pt-0 shadow-sm ring-border hover:ring-brand-primary/40">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={course.image}
          alt={`Course thumbnail: ${course.title}`}
          fill
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <Badge className="absolute top-3 left-3 border-0 bg-brand-primary text-brand-primary-foreground font-semibold">
          {course.level}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <p className="section-label">{course.category}</p>
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-brand-primary">
          {course.title}
        </h3>
        <p className="text-sm text-muted-foreground">{course.instructor}</p>
      </CardHeader>
      <CardContent className="pb-2">
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="size-3.5 text-brand-accent" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="size-3.5 text-brand-accent" />
            {course.modules} modules
          </span>
          {course.reviewCount > 0 ? (
            <span className="flex items-center gap-1">
              <Star className="size-3.5 fill-brand-warm text-brand-warm" />
              {course.rating}
            </span>
          ) : (
            <span className="flex items-center gap-1 font-medium text-brand-primary">
              <Sparkles className="size-3.5 text-brand-warm" />
              New
            </span>
          )}
        </div>
        <p className="mt-3 font-heading text-xl font-extrabold text-brand-primary">
          {formatPrice(course.price)}
        </p>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full btn-primary font-medium"
          render={<Link href={`/learn/${course.slug}`} />}
        >
          View course details
        </Button>
      </CardFooter>
    </Card>
  );
}
