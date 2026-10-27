import { TutorUploadFlow } from "@/components/tutor/upload-flow";

export const metadata = { title: "Upload Content" };

export default function TutorUploadPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Upload content</h1>
        <p className="mt-2 text-muted-foreground">
          Add a new LMS lesson, training resource, or announcement. This is a
          mock workflow — nothing is saved or uploaded.
        </p>
      </div>
      <TutorUploadFlow />
    </div>
  );
}
