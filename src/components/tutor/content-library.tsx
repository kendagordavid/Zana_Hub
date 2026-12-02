"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, Video } from "lucide-react";
import {
  ContentStatusBadge,
  ContentTypeBadge,
} from "@/components/tutor/content-badges";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { filterTutorContent } from "@/lib/tutor-content";
import type { ContentFilters, TutorContent } from "@/types/tutor-content";

type ContentLibraryProps = {
  items: TutorContent[];
};

export function ContentLibrary({ items }: ContentLibraryProps) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<ContentFilters["type"]>("all");
  const [status, setStatus] = useState<ContentFilters["status"]>("all");

  const filtered = useMemo(
    () => filterTutorContent(items, { query, type, status }),
    [items, query, type, status],
  );

  const clearFilters = () => {
    setQuery("");
    setType("all");
    setStatus("all");
  };

  if (filtered.length === 0) {
    return (
      <div className="space-y-4">
        <Filters
          query={query}
          type={type}
          status={status}
          onQueryChange={setQuery}
          onTypeChange={setType}
          onStatusChange={setStatus}
        />
        <div className="rounded-lg border bg-card p-12 text-center">
          <Search className="mx-auto size-10 text-muted-foreground/50" />
          <p className="mt-4 font-medium">No content found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try adjusting your search or filters.
          </p>
          <Button variant="outline" className="mt-4" onClick={clearFilters}>
            Clear filters
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Filters
        query={query}
        type={type}
        status={status}
        onQueryChange={setQuery}
        onTypeChange={setType}
        onStatusChange={setStatus}
      />

      <div className="hidden overflow-hidden rounded-lg border md:block">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Title</th>
              <th className="px-4 py-3 text-left font-medium">Destination</th>
              <th className="px-4 py-3 text-left font-medium">Type</th>
              <th className="px-4 py-3 text-left font-medium">Status</th>
              <th className="px-4 py-3 text-left font-medium">Updated</th>
              <th className="px-4 py-3 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="px-4 py-3 font-medium">{item.title}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {item.destinationTitle}
                </td>
                <td className="px-4 py-3">
                  <ContentTypeBadge type={item.type} />
                </td>
                <td className="px-4 py-3">
                  <ContentStatusBadge status={item.status} />
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {item.updatedAt}
                </td>
                <td className="px-4 py-3 text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    render={<Link href={`/tutor/content/${item.id}`} />}
                  >
                    Manage
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {filtered.map((item) => (
          <div key={item.id} className="rounded-lg border bg-card p-4">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                <Video className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">
                  {item.destinationTitle}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <ContentTypeBadge type={item.type} />
                  <ContentStatusBadge status={item.status} />
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="mt-3 w-full"
              render={<Link href={`/tutor/content/${item.id}`} />}
            >
              Manage
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Filters({
  query,
  type,
  status,
  onQueryChange,
  onTypeChange,
  onStatusChange,
}: {
  query: string;
  type: ContentFilters["type"];
  status: ContentFilters["status"];
  onQueryChange: (value: string) => void;
  onTypeChange: (value: ContentFilters["type"]) => void;
  onStatusChange: (value: ContentFilters["status"]) => void;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Input
        placeholder="Search title or destination..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        className="sm:max-w-xs"
      />
      <Select value={type} onValueChange={(v) => onTypeChange(v as ContentFilters["type"])}>
        <SelectTrigger className="w-full sm:w-44">
          <SelectValue placeholder="All types" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All types</SelectItem>
          <SelectItem value="lms-lesson">LMS lesson</SelectItem>
          <SelectItem value="training-resource">Training resource</SelectItem>
          <SelectItem value="announcement">Announcement</SelectItem>
        </SelectContent>
      </Select>
      <Select value={status} onValueChange={(v) => onStatusChange(v as ContentFilters["status"])}>
        <SelectTrigger className="w-full sm:w-44">
          <SelectValue placeholder="All statuses" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All statuses</SelectItem>
          <SelectItem value="draft">Draft</SelectItem>
          <SelectItem value="in-review">In review</SelectItem>
          <SelectItem value="published">Published</SelectItem>
          <SelectItem value="needs-changes">Needs changes</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
