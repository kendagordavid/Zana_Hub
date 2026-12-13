import Link from "next/link";
import { BookOpen } from "lucide-react";
import { CourseCatalog } from "@/components/learn/course-catalog";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { courses } from "@/lib/data";

export const metadata = { title: "Learn — Online Courses" };

type Props = { searchParams: Promise<{ category?: string | string[] }> };

export default async function LearnPage({ searchParams }: Props) {
  // The menu links to a subject with ?category=…, which preselects that filter
  const { category } = await searchParams;
  const requested = Array.isArray(category) ? category[0] : category;
  const initialCategory = courses.some((course) => course.category === requested)
    ? requested
    : undefined;

  return (
    <div className="container-page py-10">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Learn" }]}
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge className="mb-3 bg-brand-primary/10 text-brand-primary">
            <BookOpen className="mr-1 size-3" />
            Self-paced online learning
          </Badge>
          <h1 className="text-3xl font-bold">Learn with certificates</h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Self-paced online courses in smart homes, HVAC and refrigeration,
            CCTV and access control, solar and wind energy, PLC programming,
            and electrical safety.
          </p>
        </div>
        <Button
          className="bg-brand-warm text-brand-navy hover:bg-brand-warm/90"
          render={<Link href="/learn/register" />}
        >
          Register & Pay
        </Button>
      </div>

      <CourseCatalog
        key={initialCategory ?? "All"}
        courses={courses}
        initialCategory={initialCategory}
      />
    </div>
  );
}
