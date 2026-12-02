import { z } from "zod";

export interface NewsletterValidationMessages {
  emailRequired: string;
  emailInvalid: string;
  emailMax: string;
}

export const defaultNewsletterMessages: NewsletterValidationMessages = {
  emailRequired: "Alamat email wajib diisi.",
  emailInvalid: "Format alamat email tidak valid.",
  emailMax: "Alamat email maksimal 120 karakter.",
};

export function createNewsletterSchema(
  messages: NewsletterValidationMessages = defaultNewsletterMessages
) {
  return z.object({
    email: z
      .string()
      .trim()
      .min(1, messages.emailRequired)
      .max(120, messages.emailMax)
      .email(messages.emailInvalid),
    company: z.string().optional(),
  });
}

export const newsletterSchema = createNewsletterSchema();

export type NewsletterInput = z.infer<typeof newsletterSchema>;
