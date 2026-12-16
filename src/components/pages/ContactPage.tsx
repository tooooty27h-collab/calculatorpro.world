import { useState } from 'react';
import { useApp } from '../AppContext';
import { sendContactMessage } from '../../lib/contact';

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const STRINGS = {
  en: {
    title: 'Contact Us',
    intro: 'We welcome your questions, suggestions, and feedback. Fill in the form below and we will get back to you as soon as possible.',
    orEmail: 'Or email us directly at:',
    name: 'Name',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
    namePh: 'Your full name',
    subjectPh: 'Subject of your message',
    messagePh: 'Write your message here...',
    errName: 'Please enter your name',
    errEmail: 'Please enter your email address',
    errEmailInvalid: 'Invalid email address',
    errSubject: 'Please enter a subject',
    errMessage: 'Your message is too short (at least 10 characters)',
    errSend: 'Could not send your message right now. Please try again later.',
    sentTitle: 'Your message has been sent!',
    sentBody: 'Thank you for reaching out. We will reply as soon as possible.',
    sendAnother: 'Send another message',
    sending: 'Sending...',
    send: 'Send Message',
  },
  ar: {
    title: 'اتصل بنا',
    intro: 'نرحب بأسئلتك واقتراحاتك وملاحظاتك. املأ النموذج أدناه وسنرد عليك في أقرب وقت ممكن.',
    orEmail: 'أو راسلنا مباشرة على:',
    name: 'الاسم',
    email: 'البريد الإلكتروني',
    subject: 'الموضوع',
    message: 'الرسالة',
    namePh: 'اسمك الكامل',
    subjectPh: 'موضوع رسالتك',
    messagePh: 'اكتب رسالتك هنا...',
    errName: 'الرجاء إدخال اسمك',
    errEmail: 'الرجاء إدخال بريدك الإلكتروني',
    errEmailInvalid: 'البريد الإلكتروني غير صالح',
    errSubject: 'الرجاء إدخال الموضوع',
    errMessage: 'الرسالة قصيرة جداً (10 أحرف على الأقل)',
    errSend: 'تعذر إرسال رسالتك الآن. يرجى المحاولة مرة أخرى لاحقاً.',
    sentTitle: 'تم إرسال رسالتك بنجاح!',
    sentBody: 'شكراً لتواصلك معنا. سنرد عليك في أقرب وقت ممكن.',
    sendAnother: 'إرسال رسالة أخرى',
    sending: 'جاري الإرسال...',
    send: 'إرسال الرسالة',
  },
} as const;

export function ContactPage() {
  const { lang } = useApp();
  const s = STRINGS[lang];
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: ContactFormErrors = {};
    if (!form.name.trim()) newErrors.name = s.errName;
    if (!form.email.trim()) {
      newErrors.email = s.errEmail;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = s.errEmailInvalid;
    }
    if (!form.subject.trim()) newErrors.subject = s.errSubject;
    if (!form.message.trim()) {
      newErrors.message = s.errMessage;
    } else if (form.message.trim().length < 10) {
      newErrors.message = s.errMessage;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      await sendContactMessage(form);
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSendError(s.errSend);
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass = (field: keyof ContactFormErrors) =>
    `w-full rounded-lg border bg-white px-4 py-2.5 text-slate-700 outline-none transition focus:ring-2 dark:bg-slate-700 dark:text-white ${
      errors[field]
        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
        : 'border-slate-200 focus:border-brand-500 focus:ring-brand-200 dark:border-slate-600'
    }`;

  return (
    <div className="animate-fade-in mx-auto max-w-2xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <h1 className="mb-2 text-3xl font-bold text-slate-800 dark:text-white">{s.title}</h1>
        <p className="mb-2 text-slate-500 dark:text-slate-400">{s.intro}</p>
        <p className="mb-8 text-sm text-slate-600 dark:text-slate-300">
          {s.orEmail}{' '}
          <a href="mailto:contact@calculatorpro.world" className="font-medium text-brand-600 underline underline-offset-2 transition hover:text-brand-700 dark:text-brand-400">contact@calculatorpro.world</a>
        </p>

        {submitted ? (
          <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center dark:border-green-800 dark:bg-green-900/20">
            <svg className="mx-auto mb-3 h-12 w-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="mb-1 text-lg font-bold text-green-700 dark:text-green-300">{s.sentTitle}</h3>
            <p className="text-sm text-green-600 dark:text-green-400">{s.sentBody}</p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 rounded-lg bg-green-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              {s.sendAnother}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{s.name}</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={fieldClass('name')}
                placeholder={s.namePh}
              />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{s.email}</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={fieldClass('email')}
                placeholder="example@email.com"
                dir="ltr"
              />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{s.subject}</label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className={fieldClass('subject')}
                placeholder={s.subjectPh}
              />
              {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">{s.message}</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                className={fieldClass('message')}
                placeholder={s.messagePh}
              />
              {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
            </div>
            {sendError && (
              <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
                {sendError}
              </div>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
            >
              {submitting ? s.sending : s.send}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
