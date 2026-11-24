'use client';

import Link from 'next/link';
import { useEffect, useId, useRef } from 'react';
import type { Iti } from 'intl-tel-input';
import 'intl-tel-input/styles';

import { useLang, useT } from '@/components/i18n/LangProvider';
import { localePath } from '@/lib/i18n';
import { useFieldError } from './Form';
import styles from './forms.module.scss';

function Error({ id, message }: { id: string; message?: string }) {
  return message ? (
    <span id={id} className={styles.error}>
      {message}
    </span>
  ) : null;
}

export function TextField({
  name,
  label,
  type = 'text',
  required,
  autoComplete,
}: {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'url';
  required?: boolean;
  autoComplete?: string;
}) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <div className={styles.field}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={label}
        autoComplete={autoComplete}
        aria-required={required || undefined}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-e` : undefined}
        className={styles.input}
      />
      <Error id={`${id}-e`} message={error} />
    </div>
  );
}

export function TextArea({ name, label, rows = 6 }: { name: string; label: string; rows?: number }) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <div className={`${styles.field} ${styles.grow}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <textarea id={id} name={name} rows={rows} placeholder={label} aria-invalid={!!error} className={`${styles.input} ${styles.textarea}`} />
      <Error id={`${id}-e`} message={error} />
    </div>
  );
}

// Visitor's country by IP from /api/geo (Vercel header), fetched once per page for all fields.
// The old site did the same with ipapi.co / ipinfo.io. Empty string when unknown (e.g. local dev).
let visitorCountryPromise: Promise<string> | null = null;
function visitorCountry(): Promise<string> {
  visitorCountryPromise ??= fetch('/api/geo/')
    .then((res) => res.json() as Promise<{ country?: string }>)
    .then(({ country }) => country ?? '')
    .catch(() => '');
  return visitorCountryPromise;
}

// Phone with a country picker (intl-tel-input, like the old site). Submits the full
// international number in a hidden input named `name`.
export function PhoneField({ name = 'phone', label = 'Your mobile*', required }: { name?: string; label?: string; required?: boolean }) {
  const id = useId();
  const error = useFieldError(name);
  const inputRef = useRef<HTMLInputElement>(null);
  const hiddenRef = useRef<HTMLInputElement>(null);
  const itiRef = useRef<Iti | null>(null);

  useEffect(() => {
    let cancelled = false;
    const input = inputRef.current;
    if (!input) return;
    const sync = () => {
      if (hiddenRef.current) hiddenRef.current.value = itiRef.current?.getNumber() || input.value.trim();
    };
    import('intl-tel-input/intlTelInputWithUtils').then(({ default: intlTelInput }) => {
      if (cancelled) return;
      itiRef.current = intlTelInput(input, { initialCountry: 'gb', separateDialCode: true });
      // like the old site: start with the visitor's country (unless they already typed a number)
      visitorCountry().then((iso) => {
        if (!cancelled && iso && !input.value.trim()) itiRef.current?.setSelectedCountry(iso as Parameters<Iti['setSelectedCountry']>[0]);
      });
    });
    input.addEventListener('input', sync);
    input.addEventListener('countrychange', sync);
    const form = input.form;
    const reset = () => itiRef.current?.setNumber('');
    form?.addEventListener('form-reset', reset);
    return () => {
      cancelled = true;
      input.removeEventListener('input', sync);
      input.removeEventListener('countrychange', sync);
      form?.removeEventListener('form-reset', reset);
      itiRef.current?.destroy();
      itiRef.current = null;
    };
  }, []);

  return (
    <div className={`${styles.field} ${styles.phone}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        ref={inputRef}
        id={id}
        type="tel"
        placeholder={label}
        autoComplete="tel"
        aria-required={required || undefined}
        aria-invalid={!!error}
        className={styles.input}
      />
      <input ref={hiddenRef} type="hidden" name={name} defaultValue="" />
      <Error id={`${id}-e`} message={error} />
    </div>
  );
}

export function Consent({ name = 'consent' }: { name?: string }) {
  const id = useId();
  const error = useFieldError(name);
  const lang = useLang();
  const tr = useT();
  return (
    <div className={styles.consent}>
      <input id={id} type="checkbox" name={name} value="yes" aria-invalid={!!error} />
      <label htmlFor={id}>
        {tr('I accept the terms & conditions and I understand that my data will be hold securely in accordance with the')}{' '}
        <Link href={localePath(lang, '/terms-and-conditions/')}>{tr('Terms and Conditions')}</Link>.
      </label>
      <Error id={`${id}-e`} message={error} />
    </div>
  );
}
