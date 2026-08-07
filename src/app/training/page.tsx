import { GraduationCap } from "lucide-react";
import { ProgramCard } from "@/components/training/program-card";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { trainingPrograms } from "@/lib/data";

export const metadata = { title: "Training — Hands-on Programs" };

const locations = ["All", "Nairobi Training Centre", "Mombasa Workshop"];
const skillTypes = ["All", "Gate Automation", "Door Automation", "Access Control"];

export default function TrainingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Training" }]}
      />

      <Badge className="mb-3 bg-brand-amber/10 text-brand-amber">
        <GraduationCap className="mr-1 size-3" />
        Instructor-led hands-on training
      </Badge>
      <h1 className="text-3xl font-bold">Training programs</h1>
      <p className="mt-2 max-w-xl text-muted-foreground">
        Field certification and workshop programs with real equipment, expert
        instructors, and industry-recognized credentials.
      </p>

      <div className="mt-10 flex flex-col gap-8 lg:flex-row">
        <aside className="w-full shrink-0 lg:w-64">
          <div className="sticky top-24 space-y-6 rounded-lg border bg-card p-5">
            <div>
              <Label htmlFor="search">Search programs</Label>
              <Input id="search" placeholder="Search..." className="mt-1.5" />
            </div>
            <div>
              <Label>Location</Label>
              <Select defaultValue="All">
                <SelectTrigger className="mt-1.5 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Skill type</Label>
              <Select defaultValue="All">
                <SelectTrigger className="mt-1.5 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {skillTypes.map((skill) => (
                    <SelectItem key={skill} value={skill}>
                      {skill}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Status</Label>
              <Select defaultValue="upcoming">
                <SelectTrigger className="mt-1.5 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="upcoming">Upcoming</SelectItem>
                  <SelectItem value="ongoing">Ongoing</SelectItem>
                  <SelectItem value="all">All programs</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <p className="mb-4 text-sm text-muted-foreground">
            {trainingPrograms.length} programs available
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            {trainingPrograms.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
