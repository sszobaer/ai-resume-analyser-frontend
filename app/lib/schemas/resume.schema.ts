import { z } from "zod";

export const resumeSchema = z.object({
  resume: z
    .custom<FileList>()
    .refine((files) => files?.length === 1, "Resume is required")
    .refine(
      (files) => files?.[0]?.type === "application/pdf",
      "Only PDF files are allowed"
    )
    .refine(
      (files) => files?.[0]?.size <= 5 * 1024 * 1024,
      "PDF must be under 5MB"
    ),
});

export type ResumeFormData = z.infer<typeof resumeSchema>;
