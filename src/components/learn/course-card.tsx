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
    <Card className="card-glow corner-brackets group overflow-hidden border-brand-cyan/10 transition-all duration-300 hover:-translate-y-1 hover:border-brand-cyan/30">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={course.image}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-brand-indigo/80 via-transparent to-transparent opacity-60" />
        <Badge className="absolute top-3 left-3 border-0 bg-brand-cyan/90 text-brand-navy font-semibold shadow-lg">
          {course.level}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-cyan">
          {course.category}
        </p>
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-brand-indigo group-hover:text-brand-cyan">
          {course.title}
        </h3>
        <p className="text-sm text-muted-foreground">{course.instructor}</p>
      </CardHeader>
      <CardContent className="pb-2">
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="size-3.5 text-brand-teal" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="size-3.5 text-brand-teal" />
            {course.modules} modules
          </span>
          <span className="flex items-center gap-1">
            <Star className="size-3.5 fill-brand-gold text-brand-gold" />
            {course.rating}
          </span>
        </div>
        <p className="mt-3 text-xl font-bold gradient-text-cyan">
          {formatPrice(course.price)}
        </p>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full border-0 bg-linear-to-r from-brand-indigo to-brand-navy font-medium hover:from-brand-navy hover:to-brand-indigo"
          render={<Link href={`/learn/${course.slug}`} />}
        >
          View course
        </Button>
      </CardFooter>
    </Card>
  );
}
