import { z } from "zod";
import { getTodayWibInputValue } from "@/lib/utils";

export function normalizePhoneContact(raw: string): string {
  return raw.replace(/[\s-]/g, "").trim();
}

export function isValidIndonesianContact(raw: string): boolean {
  const cleaned = normalizePhoneContact(raw);
  if (cleaned.length > 20) return false;
  if (!/^(\+62|0)\d+$/.test(cleaned)) return false;

  const digitsOnly = cleaned.replace(/\D/g, "");
  // If starts with +62, total digits 10..15 (e.g. +62812345678 = 11 digits; or local 9..15 digits)
  if (cleaned.startsWith("+62")) {
    const subscriberDigits = digitsOnly.slice(2);
    return subscriberDigits.length >= 8 && subscriberDigits.length <= 13;
  }
  return digitsOnly.length >= 9 && digitsOnly.length <= 15;
}

export interface InvitationValidationMessages {
  nameMin: string;
  nameMax: string;
  contactRequired: string;
  contactInvalid: string;
  eventDateRequired: string;
  eventDatePast: string;
  locationMin: string;
  locationMax: string;
}

export const defaultInvitationMessages: InvitationValidationMessages = {
  nameMin: "Nama minimal 3 karakter.",
  nameMax: "Nama maksimal 100 karakter.",
  contactRequired: "Nomor WhatsApp atau telepon wajib diisi.",
  contactInvalid: "Nomor harus 9 sampai 15 digit, diawali 0 atau +62.",
  eventDateRequired: "Tanggal acara wajib diisi.",
  eventDatePast: "Tanggal acara tidak boleh sebelum hari ini.",
  locationMin: "Lokasi minimal 5 karakter.",
  locationMax: "Lokasi maksimal 200 karakter.",
};

export function createInvitationSchema(
  messages: InvitationValidationMessages = defaultInvitationMessages
) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(3, messages.nameMin)
      .max(100, messages.nameMax),
    contact: z
      .string()
      .trim()
      .min(1, messages.contactRequired)
      .refine(isValidIndonesianContact, messages.contactInvalid),
    eventDate: z
      .string()
      .trim()
      .min(1, messages.eventDateRequired)
      .refine((value) => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
        return value >= getTodayWibInputValue();
      }, messages.eventDatePast),
    location: z
      .string()
      .trim()
      .min(5, messages.locationMin)
      .max(200, messages.locationMax),
    website: z.string().optional(),
  });
}

export const invitationSchema = createInvitationSchema();

export type InvitationInput = z.infer<typeof invitationSchema>;
