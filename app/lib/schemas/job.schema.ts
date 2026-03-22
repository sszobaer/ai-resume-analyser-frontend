import { z } from "zod";

export const jobSchema = z.object({
    title: z.string().min(3, "Job title must be at least 3 characters"),
    company: z.string().min(2, "Company name is required"),
    description: z.string().min(10, "Description must be at least 10 characters"),
});

export type JobFormData = z.infer<typeof jobSchema>;
