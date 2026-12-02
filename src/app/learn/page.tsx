import Link from "next/link";
import { BookOpen } from "lucide-react";
import { CourseCatalog } from "@/components/learn/course-catalog";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { courses } from "@/lib/data";

export const metadata = { title: "Learn — Online Courses" };

export default function LearnPage() {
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
            Self-paced online courses in PLC programming, electrical safety,
            and IoT access systems.
          </p>
        </div>
        <Button
          className="bg-brand-warm text-brand-navy hover:bg-brand-warm/90"
          render={<Link href="/learn/register" />}
        >
          Register & Pay
        </Button>
      </div>

      <CourseCatalog courses={courses} />
    </div>
  );
}
