import Link from "next/link";
import {
  Award,
  BookOpen,
  LayoutDashboard,
  Play,
  Settings,
  TrendingUp,
} from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { courses } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata = { title: "Student Dashboard" };

const sidebarLinks = [
  { href: "/learn/dashboard", label: "My Courses", icon: BookOpen, active: true },
  { href: "/learn/dashboard", label: "Progress", icon: TrendingUp, active: false },
  { href: "/learn/dashboard", label: "Certificates", icon: Award, active: false },
  { href: "/learn/dashboard", label: "Account", icon: Settings, active: false },
];

const enrolledCourse = courses[0];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Learn", href: "/learn" },
          { label: "Dashboard" },
        ]}
      />

      <div className="flex items-center gap-2">
        <LayoutDashboard className="size-6 text-brand-cyan" />
        <h1 className="text-3xl font-bold">Student dashboard</h1>
        <Badge variant="outline" className="ml-2">
          Mock preview
        </Badge>
      </div>
      <p className="mt-2 text-muted-foreground">
        Track your enrolled courses, progress, and certificates.
      </p>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <aside className="w-full shrink-0 lg:w-56">
          <nav className="space-y-1 rounded-lg border bg-card p-2">
            {sidebarLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  link.active
                    ? "bg-brand-navy text-white"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <link.icon className="size-4" />
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>

        <div className="flex-1 space-y-6">
          {enrolledCourse && (
            <Card className="corner-brackets overflow-hidden">
              <div className="grid lg:grid-cols-3">
                <CardHeader className="lg:col-span-2">
                  <Badge className="mb-2 w-fit bg-brand-cyan/10 text-brand-cyan">
                    In progress
                  </Badge>
                  <CardTitle>{enrolledCourse.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {enrolledCourse.instructor} · {enrolledCourse.duration}
                  </p>
                  <div className="mt-4">
                    <div className="flex justify-between text-sm">
                      <span>Overall progress</span>
                      <span className="font-semibold">62%</span>
                    </div>
                    <Progress value={62} className="mt-2 h-2" />
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col justify-center border-t lg:border-t-0 lg:border-l">
                  <p className="text-sm font-medium">Next lesson</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Module 3: Control board wiring basics
                  </p>
                  <Button
                    className="mt-4 bg-brand-amber text-brand-navy hover:bg-brand-amber/90"
                  >
                    <Play className="size-4" />
                    Continue learning
                  </Button>
                </CardContent>
              </div>
            </Card>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Modules completed</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">
                  4 <span className="text-lg font-normal text-muted-foreground">/ 6</span>
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Lessons watched</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">
                  15 <span className="text-lg font-normal text-muted-foreground">/ 24</span>
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="corner-brackets">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Award className="size-5 text-brand-amber" />
                <CardTitle className="text-base">Certificate</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium">
                    Introduction to Gate Automation
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Complete all modules to unlock your certificate
                  </p>
                </div>
                <Button variant="outline" disabled>
                  Download certificate
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
