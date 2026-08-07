import Link from "next/link";
import { BookOpen } from "lucide-react";
import { CourseCard } from "@/components/learn/course-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { courses } from "@/lib/data";

export const metadata = { title: "Learn — Online Courses" };

const categories = ["All", "Automation", "Electrical", "IoT"];
const levels = ["All", "Beginner", "Intermediate", "Advanced"];

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Learn" }]}
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge className="mb-3 bg-brand-cyan/10 text-brand-cyan">
            <BookOpen className="mr-1 size-3" />
            Self-paced online learning
          </Badge>
          <h1 className="text-3xl font-bold">Learn with certificates</h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Self-paced online courses in gate automation, PLC programming,
            electrical safety, and IoT access systems.
          </p>
        </div>
        <Button
          className="bg-brand-amber text-brand-navy hover:bg-brand-amber/90"
          render={<Link href="/learn/register" />}
        >
          Register & Pay
        </Button>
      </div>

      <div className="mt-10 flex flex-col gap-8 lg:flex-row">
        <aside className="w-full shrink-0 lg:w-64">
          <div className="sticky top-24 space-y-6 rounded-lg border bg-card p-5">
            <div>
              <Label htmlFor="search">Search courses</Label>
              <Input id="search" placeholder="Search..." className="mt-1.5" />
            </div>
            <div>
              <Label>Category</Label>
              <Select defaultValue="All">
                <SelectTrigger className="mt-1.5 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Level</Label>
              <Select defaultValue="All">
                <SelectTrigger className="mt-1.5 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {levels.map((level) => (
                    <SelectItem key={level} value={level}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Duration</Label>
              <Select defaultValue="any">
                <SelectTrigger className="mt-1.5 w-full">
                  <SelectValue placeholder="Any duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any duration</SelectItem>
                  <SelectItem value="short">Under 6 weeks</SelectItem>
                  <SelectItem value="long">6+ weeks</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <p className="mb-4 text-sm text-muted-foreground">
            {courses.length} courses available
          </p>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
