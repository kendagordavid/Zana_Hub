import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Award,
  Calendar,
  MapPin,
  Users,
  Wrench,
} from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { TrainingResources } from "@/components/tutor/training-resources";
import { getTrainingProgram, trainingPrograms } from "@/lib/data";
import { formatPrice } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return trainingPrograms.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const program = getTrainingProgram(slug);
  return { title: program?.title ?? "Training Program" };
}

export default async function TrainingDetailPage({ params }: Props) {
  const { slug } = await params;
  const program = getTrainingProgram(slug);
  if (!program) notFound();

  const intakeDate = new Date(program.nextIntake).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div>
      <div className="bg-brand-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Training", href: "/training" },
              { label: program.title },
            ]}
            className="text-slate-400 [&_a:hover]:text-white [&_span]:text-white"
          />
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Badge className="bg-brand-amber/20 text-brand-amber">
                {program.skillArea}
              </Badge>
              <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
                {program.title}
              </h1>
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Calendar className="size-4" />
                  Next intake: {intakeDate}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-4" />
                  {program.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="size-4" />
                  {program.seatsLeft} seats remaining
                </span>
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-lg lg:aspect-auto lg:h-48">
              <Image
                src={program.image}
                alt={program.title}
                fill
                className="object-cover"
                sizes="400px"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <section>
              <h2 className="text-xl font-bold">About this program</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {program.description}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold">What you will learn</h2>
              <ul className="mt-3 space-y-2">
                {program.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2 text-muted-foreground"
                  >
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-amber" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold">Schedule</h2>
              <div className="mt-4 overflow-hidden rounded-lg border">
                <table className="w-full text-sm">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-4 py-3 text-left font-medium">Day</th>
                      <th className="px-4 py-3 text-left font-medium">Topics</th>
                    </tr>
                  </thead>
                  <tbody>
                    {program.schedule.map((day) => (
                      <tr key={day.day} className="border-t">
                        <td className="px-4 py-3 font-medium align-top">
                          {day.day}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {day.topics.join(" · ")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="grid gap-6 sm:grid-cols-2">
              <Card>
                <CardContent className="p-5">
                  <h3 className="flex items-center gap-2 font-semibold">
                    <Wrench className="size-4 text-brand-cyan" />
                    Tools provided
                  </h3>
                  <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                    {program.toolsProvided.map((tool) => (
                      <li key={tool}>• {tool}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold">Prerequisites</h3>
                  <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                    {program.prerequisites.map((req) => (
                      <li key={req}>• {req}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </section>

            <TrainingResources programSlug={program.slug} />

            <section>
              <h2 className="text-xl font-bold">Instructor</h2>
              <Card className="mt-4">
                <CardContent className="flex gap-4 p-5">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-brand-navy text-lg font-bold text-brand-amber">
                    {program.instructor.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-semibold">{program.instructor.name}</p>
                    <p className="text-sm text-brand-cyan">
                      {program.instructor.title}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {program.instructor.bio}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>

          <div>
            <Card className="sticky top-24 corner-brackets">
              <CardContent className="p-6">
                <p className="text-3xl font-bold text-brand-navy">
                  {formatPrice(program.price)}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {program.durationDays}-day program · All materials included
                </p>
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-brand-amber/10 p-3 text-sm">
                  <Award className="size-4 shrink-0 text-brand-amber" />
                  <span>{program.certification}</span>
                </div>
                <Button
                  className="mt-4 w-full bg-brand-amber text-brand-navy hover:bg-brand-amber/90"
                  size="lg"
                  render={
                    <Link href={`/training/${program.slug}/enroll`} />
                  }
                >
                  Enroll in this cohort
                </Button>
                <Separator className="my-4" />
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ {program.durationDays} days hands-on training</li>
                  <li>✓ Tools and PPE provided</li>
                  <li>✓ Industry certification</li>
                  <li>✓ {program.seatsLeft} seats left</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
