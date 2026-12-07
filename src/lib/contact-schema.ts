import { z } from "zod";

export const projectTypes = [
  "YouTube video",
  "Instagram Reel",
  "Talking-head video",
  "Motion graphics",
  "Client video",
  "Creative collaboration",
  "Other",
] as const;

export const budgets = [
  "Not sure yet",
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "Above ₹50,000",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80, "Keep your name under 80 characters."),
  email: z.email("Enter a valid email address so I can reply.").max(160),
  projectType: z.enum(projectTypes, { error: "Choose a project type." }),
  budget: z.enum(budgets, { error: "Choose a budget range." }),
  message: z
    .string()
    .trim()
    .min(20, "Tell me a little more — at least 20 characters.")
    .max(3000, "Keep the description under 3,000 characters."),
  /** Honeypot. Real visitors never see or fill it; the API quietly drops messages where it's filled. */
  company: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
