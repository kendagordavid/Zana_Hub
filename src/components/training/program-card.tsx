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
    <Card className="corner-brackets overflow-hidden transition-shadow hover:shadow-md">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={program.image}
          alt={program.title}
          fill
          className="object-cover transition-transform hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <Badge className="absolute top-3 left-3 bg-brand-amber text-brand-navy">
          {program.skillArea}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug">
          {program.title}
        </h3>
        <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="size-3.5 shrink-0" />
            Next intake: {intakeDate}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5 shrink-0" />
            {program.location}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="size-3.5 shrink-0" />
            {program.seatsLeft} seats left of {program.totalSeats}
          </span>
        </div>
      </CardHeader>
      <CardContent className="pb-2">
        <p className="text-sm text-muted-foreground">
          {program.durationDays}-day hands-on program
        </p>
        <p className="mt-2 text-lg font-bold text-brand-navy">
          {formatPrice(program.price)}
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button
          variant="outline"
          className="flex-1"
          render={<Link href={`/training/${program.slug}`} />}
        >
          Details
        </Button>
        <Button
          className="flex-1 bg-brand-amber text-brand-navy hover:bg-brand-amber/90"
          render={<Link href={`/training/${program.slug}/enroll`} />}
        >
          Enroll
        </Button>
      </CardFooter>
    </Card>
  );
}
