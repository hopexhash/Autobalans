/** Shared (client + server) validation for the contact form. */

export const subjects = {
  autobanden: "Autobanden",
  uitlijnen: "Auto uitlijnen",
  overig: "Overige vragen",
} as const;

export type SubjectKey = keyof typeof subjects;

export type ContactInput = {
  name: string;
  phone: string;
  email: string;
  subject: SubjectKey | "";
  message: string;
  /** honeypot – must stay empty */
  company?: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s-]{8,20}$/;

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const message = input.message.trim();

  if (name.length < 2) errors.name = "Vul uw naam in.";
  else if (name.length > 100) errors.name = "Uw naam mag maximaal 100 tekens bevatten.";

  if (!email) errors.email = "Vul uw e-mailadres in.";
  else if (!EMAIL.test(email) || email.length > 200) errors.email = "Vul een geldig e-mailadres in.";

  if (phone && (!PHONE.test(phone) || phone.replace(/\D/g, "").length < 8))
    errors.phone = "Vul een geldig telefoonnummer in (of laat dit veld leeg).";

  if (!input.subject || !(input.subject in subjects)) errors.subject = "Kies waarmee wij u kunnen helpen.";

  if (message.length < 10) errors.message = "Vertel ons iets meer (minimaal 10 tekens).";
  else if (message.length > 3000) errors.message = "Uw bericht mag maximaal 3000 tekens bevatten.";

  return errors;
}
