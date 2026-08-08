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
    <Card className="card-glow corner-brackets group overflow-hidden border-brand-gold/10 transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/30">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={program.image}
          alt={program.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-brand-indigo/70 via-transparent to-transparent opacity-60" />
        <Badge className="absolute top-3 left-3 border-0 bg-linear-to-r from-brand-gold to-brand-amber font-semibold text-brand-navy shadow-lg">
          {program.skillArea}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-brand-indigo group-hover:text-brand-gold">
          {program.title}
        </h3>
        <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Calendar className="size-3.5 shrink-0 text-brand-gold" />
            Next intake: {intakeDate}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5 shrink-0 text-brand-violet" />
            {program.location}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="size-3.5 shrink-0 text-brand-teal" />
            {program.seatsLeft} seats left of {program.totalSeats}
          </span>
        </div>
      </CardHeader>
      <CardContent className="pb-2">
        <p className="text-sm text-muted-foreground">
          {program.durationDays}-day hands-on program
        </p>
        <p className="mt-2 text-xl font-bold gradient-text">
          {formatPrice(program.price)}
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button
          variant="outline"
          className="flex-1 border-brand-indigo/20 hover:border-brand-indigo hover:bg-brand-indigo/5"
          render={<Link href={`/training/${program.slug}`} />}
        >
          Details
        </Button>
        <Button
          className="btn-glow flex-1 border-0 bg-linear-to-r from-brand-gold to-brand-amber font-semibold text-brand-navy"
          render={<Link href={`/training/${program.slug}/enroll`} />}
        >
          Enroll
        </Button>
      </CardFooter>
    </Card>
  );
}
