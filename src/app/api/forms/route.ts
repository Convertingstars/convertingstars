import { NextResponse } from 'next/server';

import { FORM_TYPES, SUBJECTS, formSchemas, type FormType } from '@/lib/forms/schemas';
import { escapeHtml, sendAdminMail } from '@/lib/mail';

export const runtime = 'nodejs';

const LABELS: Record<string, string> = {
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  message: 'Message',
  consent: 'Accepted terms',
};

export async function POST(request: Request) {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot filled in -> a bot. Pretend success so it does not retry.
  if (String(data.get('website_url') ?? '').trim()) return NextResponse.json({ message: 'ok' });

  const type = String(data.get('type') ?? '') as FormType;
  if (!FORM_TYPES.includes(type)) return NextResponse.json({ message: 'Unknown form.' }, { status: 400 });

  const raw: Record<string, string> = {};
  for (const key of Object.keys(LABELS)) if (data.has(key)) raw[key] = String(data.get(key));
  // page language of the visitor (en / de / it), shown in the email
  const lang = String(data.get('lang') ?? '').slice(0, 5);

  const parsed = formSchemas[type].safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ message: 'Validation failed.', issues: parsed.error.issues }, { status: 400 });
  }
  const values = parsed.data as Record<string, string>;

  const rows = [...Object.entries(values), ['language', lang] as const]
    .filter(([, v]) => v)
    .map(([k, v]) => `<p><strong>${escapeHtml(LABELS[k] ?? 'Language')}:</strong> ${escapeHtml(v)}</p>`)
    .join('\n');

  try {
    await sendAdminMail({
      subject: SUBJECTS[type],
      html: `<h2>${escapeHtml(SUBJECTS[type])}</h2>\n${rows}`,
      replyTo: typeof values.email === 'string' ? values.email : undefined,
    });
    return NextResponse.json({ message: 'ok' });
  } catch (error) {
    console.error('Form mail failed:', error instanceof Error ? error.message : error);
    return NextResponse.json({ message: 'Failed to send.' }, { status: 500 });
  }
}
