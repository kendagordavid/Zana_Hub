"use client";

import { useState } from "react";
import { BookOpen, GraduationCap } from "lucide-react";
import { signUpAction } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";
import type { UserRole } from "@/types/user-role";
import { cn } from "@/lib/utils";

const roleOptions: {
  role: UserRole;
  title: string;
  description: string;
  icon: typeof BookOpen;
}[] = [
  {
    role: "student",
    title: "Student",
    description: "Enroll in courses, track progress, and earn certificates.",
    icon: GraduationCap,
  },
  {
    role: "tutor",
    title: "Tutor",
    description: "Upload lessons, manage training resources, and review content.",
    icon: BookOpen,
  },
];

export function RegisterForm() {
  const [role, setRole] = useState<UserRole>("student");

  return (
    <form action={signUpAction} className="space-y-4">
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">I am joining as a</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {roleOptions.map((option) => (
            <label
              key={option.role}
              className={cn(
                "cursor-pointer rounded-lg border p-4 transition-colors",
                role === option.role
                  ? "border-brand-primary bg-brand-primary/5 ring-2 ring-brand-primary/20"
                  : "hover:border-muted-foreground/40",
              )}
            >
              <input
                type="radio"
                name="role"
                value={option.role}
                checked={role === option.role}
                onChange={() => setRole(option.role)}
                className="sr-only"
              />
              <option.icon className="size-5 text-brand-primary" />
              <p className="mt-2 font-medium">{option.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {option.description}
              </p>
            </label>
          ))}
        </div>
      </fieldset>

      <Button
        type="submit"
        className="w-full bg-brand-warm text-brand-navy hover:bg-brand-warm/90"
      >
        Continue to register
      </Button>
    </form>
  );
}
