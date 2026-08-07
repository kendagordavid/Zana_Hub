import Image from "next/image";
import Link from "next/link";
import { BookOpen, Clock, Star } from "lucide-react";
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
    <Card className="corner-brackets overflow-hidden transition-shadow hover:shadow-md">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={course.image}
          alt={course.title}
          fill
          className="object-cover transition-transform hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <Badge className="absolute top-3 left-3 bg-brand-navy/90 text-white">
          {course.level}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <p className="text-xs font-medium uppercase tracking-wider text-brand-cyan">
          {course.category}
        </p>
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug">
          {course.title}
        </h3>
        <p className="text-sm text-muted-foreground">{course.instructor}</p>
      </CardHeader>
      <CardContent className="pb-2">
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="size-3.5" />
            {course.modules} modules
          </span>
          <span className="flex items-center gap-1">
            <Star className="size-3.5 fill-brand-amber text-brand-amber" />
            {course.rating}
          </span>
        </div>
        <p className="mt-3 text-lg font-bold text-brand-navy">
          {formatPrice(course.price)}
        </p>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full bg-brand-navy hover:bg-brand-navy/90"
          render={<Link href={`/learn/${course.slug}`} />}
        >
          View course
        </Button>
      </CardFooter>
    </Card>
  );
}
