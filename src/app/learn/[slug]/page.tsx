import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  BookOpen,
  Clock,
  Play,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { CourseCard } from "@/components/learn/course-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { courses, getCourse } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { GATE_COURSE_SLUG } from "@/data/gate-automation";
import { getPublishedLmsLessonsForCourse } from "@/lib/tutor-content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  return { title: course?.title ?? "Course" };
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  // The gate course has its own section with videos and pricing
  if (slug === GATE_COURSE_SLUG) redirect("/gate-automation");
  const course = getCourse(slug);
  if (!course) notFound();

  // Courses in the same subject first, then the rest of the catalog
  const others = courses.filter((c) => c.slug !== slug);
  const related = [
    ...others.filter((c) => c.category === course.category),
    ...others.filter((c) => c.category !== course.category),
  ].slice(0, 3);
  const hasReviews = course.reviewCount > 0;
  const publishedLessons = getPublishedLmsLessonsForCourse(slug);
  const previewLesson = publishedLessons[0];

  return (
    <div>
      <div className="bg-brand-navy text-white">
        <div className="container-page py-10">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Learn", href: "/learn" },
              { label: course.title },
            ]}
            className="text-white/60 [&_a:hover]:text-white [&_span]:text-white"
          />
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-brand-primary/20 text-brand-primary">
                  {course.category}
                </Badge>
                <Badge className="bg-brand-warm/20 text-brand-warm">
                  {course.level}
                </Badge>
              </div>
              <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
                {course.title}
              </h1>
              <p className="mt-2 text-white/60">By {course.instructor}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-white/75">
                {hasReviews ? (
                  <span className="flex items-center gap-1.5">
                    <Star className="size-4 fill-brand-warm text-brand-warm" />
                    {course.rating} ({course.reviewCount} reviews)
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="size-4 text-brand-warm" />
                    New course
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Clock className="size-4" />
                  {course.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <BookOpen className="size-4" />
                  {course.modules} modules · {course.lessons} lessons
                </span>
                {hasReviews && (
                  <span className="flex items-center gap-1.5">
                    <Users className="size-4" />
                    500+ enrolled
                  </span>
                )}
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-lg lg:aspect-auto lg:h-48">
              <Image
                src={course.image}
                alt={course.title}
                fill
                className="object-cover"
                loading="eager"
                fetchPriority="high"
                sizes="400px"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container-page py-10">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                <TabsTrigger value="requirements">Requirements</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="mt-6">
                <p className="leading-relaxed text-muted-foreground">
                  {course.description}
                </p>
              </TabsContent>
              <TabsContent value="curriculum" className="mt-6 space-y-8">
                {publishedLessons.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-primary">
                      Video lessons
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {publishedLessons.map((lesson) => (
                        <li key={lesson.id}>
                          <Link
                            href={`/learn/${course.slug}/lesson/${lesson.id}`}
                            className="flex items-center justify-between gap-3 rounded-sm border border-border px-4 py-3 transition-colors hover:bg-accent"
                          >
                            <span className="text-sm">
                              <span className="font-medium text-brand-primary">
                                {lesson.title}
                              </span>
                              {lesson.moduleTitle && (
                                <span className="mt-0.5 block text-muted-foreground">
                                  {lesson.moduleTitle}
                                  {lesson.duration
                                    ? ` · ${lesson.duration}`
                                    : ""}
                                </span>
                              )}
                            </span>
                            <Play className="size-4 shrink-0 text-brand-primary" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Module outline
                  </h3>
                  <Accordion className="mt-3">
                    {course.curriculum.map((module, index) => (
                      <AccordionItem
                        key={module.title}
                        value={`module-${index}`}
                      >
                        <AccordionTrigger>{module.title}</AccordionTrigger>
                        <AccordionContent>
                          <ul className="space-y-2">
                            {module.lessons.map((lesson) => (
                              <li
                                key={lesson}
                                className="flex items-center gap-2 text-sm text-muted-foreground"
                              >
                                <BookOpen className="size-3.5 shrink-0" />
                                {lesson}
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </TabsContent>
              <TabsContent value="requirements" className="mt-6">
                <ul className="space-y-2">
                  {course.requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2 text-muted-foreground"
                    >
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-warm" />
                      {req}
                    </li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="reviews" className="mt-6">
                {hasReviews ? (
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <p className="text-4xl font-bold">{course.rating}</p>
                        <div>
                          <div className="flex gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`size-4 ${i < Math.floor(course.rating) ? "fill-brand-warm text-brand-warm" : "text-muted"}`}
                              />
                            ))}
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">
                            Based on {course.reviewCount} reviews
                          </p>
                        </div>
                      </div>
                      <Separator className="my-4" />
                      <p className="text-sm text-muted-foreground">
                        &ldquo;Excellent course with practical examples. Highly
                        recommended for anyone starting out as an installer.&rdquo;
                      </p>
                      <p className="mt-2 text-sm font-medium">— Verified student</p>
                    </CardContent>
                  </Card>
                ) : (
                  <p className="text-muted-foreground">
                    This is a new course, so there are no reviews yet.
                    Reviews from learners will appear here.
                  </p>
                )}
              </TabsContent>
            </Tabs>
          </div>

          <div>
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <p className="text-3xl font-bold text-brand-navy">
                  {formatPrice(course.price)}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  One-time payment · Lifetime access
                </p>
                <Button
                  className="mt-4 w-full bg-brand-warm text-brand-navy hover:bg-brand-warm/90"
                  size="lg"
                  render={
                    <Link
                      href={`/learn/register?course=${course.slug}`}
                    />
                  }
                >
                  Register & Pay
                </Button>
                <Button
                  variant="outline"
                  className="mt-2 w-full"
                  render={<Link href="/learn/dashboard" />}
                >
                  Go to dashboard
                </Button>
                {previewLesson && (
                  <Button
                    variant="outline"
                    className="mt-2 w-full"
                    render={
                      <Link
                        href={`/learn/${course.slug}/lesson/${previewLesson.id}`}
                      />
                    }
                  >
                    Start preview lesson
                  </Button>
                )}
                <Separator className="my-4" />
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ Certificate on completion</li>
                  <li>✓ {course.lessons} video lessons</li>
                  <li>✓ Downloadable resources</li>
                  <li>✓ Instructor support</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-bold">Related courses</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => (
                <CourseCard key={c.slug} course={c} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
