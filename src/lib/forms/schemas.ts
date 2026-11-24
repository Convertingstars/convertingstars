import { z } from 'zod';

// The forms of the old site (Contact Form 7). Used on the client and in /api/forms.
// contact = "Get in touch with us" (#69271 "Contact Simple");
// join / advertiser / webmaster = request popups (#38735 header "Join", #75577 and #75578 on the
// "You are an advertiser" / "You are a webmaster" cards).
export const FORM_TYPES = ['contact', 'join', 'advertiser', 'webmaster'] as const;
export type FormType = (typeof FORM_TYPES)[number];

export const REQUIRED = 'Please fill out this field.';
const name = z.string().trim().min(1, REQUIRED).max(200);
const email = z.string().trim().min(1, REQUIRED).email('Please enter an email address.').max(200);
const phone = z.string().trim().min(5, 'Please enter a valid phone number.').max(40);
const message = z.string().trim().max(5000).optional().default('');
const consent = z.literal('yes', { message: 'Please accept the terms and conditions.' });

const popup = z.object({ name, email, phone });

export const formSchemas = {
  contact: z.object({ name, email, phone, message, consent }),
  join: popup,
  advertiser: popup,
  webmaster: popup,
} satisfies Record<FormType, z.ZodType>;

export type FormValues<T extends FormType> = z.infer<(typeof formSchemas)[T]>;

// Email subjects
export const SUBJECTS: Record<FormType, string> = {
  contact: 'Converting Stars Contact form',
  join: 'Converting Stars Join',
  advertiser: 'Converting Stars Join (advertiser)',
  webmaster: 'Converting Stars Join (webmaster)',
};
