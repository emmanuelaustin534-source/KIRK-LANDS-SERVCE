import { z } from "zod";

const phone = z
  .string()
  .trim()
  .min(7, "Please enter a valid phone number.")
  .max(24, "That phone number looks too long.")
  .regex(/^[0-9+()\-.\s]+$/, "Use digits, spaces and + ( ) - only.");

const email = z.string().trim().email("Please enter a valid email address.");

/** Hidden spam trap. Real people never see or fill it. */
const honeypot = z.string().max(0).optional();

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email,
  phone,
  subject: z.string().trim().min(3, "Please add a subject."),
  message: z.string().trim().min(10, "Please write a short message (10 characters or more)."),
  _gotcha: honeypot,
});

export type ContactValues = z.infer<typeof contactSchema>;

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email,
  phone,
  service: z.string().min(1, "Please choose a service."),
  pickup: z.string().trim().min(3, "Please enter a pickup location."),
  dropoff: z.string().trim().min(3, "Please enter a drop-off location."),
  date: z
    .string()
    .min(1, "Please choose a date.")
    .refine((value) => {
      const picked = new Date(`${value}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return !Number.isNaN(picked.getTime()) && picked >= today;
    }, "Please choose today or a future date."),
  time: z.string().min(1, "Please choose a time."),
  passengers: z
    .string()
    .min(1, "Please enter the number of passengers.")
    .regex(/^\d{1,2}$/, "Enter a number, for example 2."),
  vehicle: z.string().min(1, "Please choose a vehicle."),
  notes: z.string().trim().max(1000, "Please keep notes under 1000 characters.").optional(),
  _gotcha: honeypot,
});

export type QuoteValues = z.infer<typeof quoteSchema>;

export type SubmitResult = { ok: true } | { ok: false; reason: "not-configured" | "failed" };

/** Sends a form to Formspree. There is no backend. Needs NEXT_PUBLIC_FORMSPREE_ID. */
export async function submitToFormspree(
  formspreeId: string,
  payload: Record<string, unknown>,
): Promise<SubmitResult> {
  if (!formspreeId) return { ok: false, reason: "not-configured" };
  try {
    const response = await fetch(`https://formspree.io/f/${encodeURIComponent(formspreeId)}`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return response.ok ? { ok: true } : { ok: false, reason: "failed" };
  } catch {
    return { ok: false, reason: "failed" };
  }
}
