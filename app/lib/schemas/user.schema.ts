import { z } from "zod";

export const userSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address"),
});

export type UserFormData = z.infer<typeof userSchema>;
