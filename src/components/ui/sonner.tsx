"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="light"
      toastOptions={{
        classNames: {
          toast:
            "group toast border-border bg-card text-foreground shadow-none",
          title: "font-semibold text-brand-primary",
          description: "text-muted-foreground",
          actionButton: "bg-brand-primary text-brand-primary-foreground",
          cancelButton: "bg-muted text-muted-foreground",
        },
      }}
      {...props}
    />
  );
}
