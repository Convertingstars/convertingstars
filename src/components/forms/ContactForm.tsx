'use client';

import { useT } from '@/components/i18n/LangProvider';
import Form, { SubmitButton } from './Form';
import { Consent, PhoneField, TextArea, TextField } from './fields';
import styles from './forms.module.scss';

// "Get in touch with us" on the home page. Old Contact Form 7 #69271 "Contact Simple".
export default function ContactForm() {
  const tr = useT();
  return (
    <Form type="contact">
      <div className={styles.row}>
        <div>
          <TextField name="name" label={tr('Your name*')} autoComplete="name" required />
          <TextField name="email" type="email" label={tr('Your email address*')} autoComplete="email" required />
          <PhoneField label={tr('Your mobile*')} required />
        </div>
        <TextArea name="message" label={tr('Your message')} />
      </div>
      <div className={styles.footerRow}>
        <Consent />
        <SubmitButton>{tr('SEND MESSAGE')}</SubmitButton>
      </div>
    </Form>
  );
}
