import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { formatPrice } from "@/lib/format";
import type { TrainingProgram } from "@/types";

export function ProgramCard({ program }: { program: TrainingProgram }) {
  const intakeDate = new Date(program.nextIntake).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Card className="card-lift group h-full gap-3 overflow-hidden rounded-2xl pt-0 shadow-[var(--shadow-sm)] ring-border hover:ring-brand-primary/40">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={program.image}
          alt={`Training program: ${program.title}`}
          fill
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <Badge className="absolute top-3 left-3 border-0 bg-brand-secondary font-semibold text-white">
          {program.skillArea}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-brand-primary">
          {program.title}
        </h3>
        <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="size-3.5 shrink-0 text-brand-primary" />
            Next intake: {intakeDate}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5 shrink-0 text-brand-accent" />
            {program.location}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="size-3.5 shrink-0 text-brand-accent" />
            {program.seatsLeft} seats left of {program.totalSeats}
          </span>
        </div>
      </CardHeader>
      <CardContent className="pb-2">
        <p className="text-sm text-muted-foreground">
          {program.durationDays}-day hands-on program
        </p>
        <p className="mt-2 font-heading text-xl font-extrabold text-brand-primary">
          {formatPrice(program.price)}
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button
          variant="outline"
          className="flex-1 border-brand-primary/20 hover:border-brand-primary hover:bg-accent"
          render={<Link href={`/training/${program.slug}`} />}
        >
          Program details
        </Button>
        <Button
          className="flex-1 btn-primary font-semibold"
          render={<Link href={`/training/${program.slug}/enroll`} />}
        >
          Reserve a seat
        </Button>
      </CardFooter>
    </Card>
  );
}
