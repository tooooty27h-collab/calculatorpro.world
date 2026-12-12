import { useState } from 'react';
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

export function ContactPage() {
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
    if (!form.name.trim()) newErrors.name = 'الرجاء إدخال اسمك';
    if (!form.email.trim()) {
      newErrors.email = 'الرجاء إدخال بريدك الإلكتروني';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'البريد الإلكتروني غير صالح';
    }
    if (!form.subject.trim()) newErrors.subject = 'الرجاء إدخال الموضوع';
    if (!form.message.trim()) {
      newErrors.message = 'الرجاء إدخال رسالتك';
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'الرسالة قصيرة جداً (10 أحرف على الأقل)';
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
      setSendError('تعذر إرسال رسالتك الآن. يرجى المحاولة مرة أخرى لاحقاً.');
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
        <h1 className="mb-2 text-3xl font-bold text-slate-800 dark:text-white">اتصل بنا</h1>
        <p className="mb-2 text-slate-500 dark:text-slate-400">
          نرحب بأسئلتك واقتراحاتك وملاحظاتك. املأ النموذج أدناه وسنرد عليك في أقرب وقت ممكن.
        </p>
        <p className="mb-8 text-sm text-slate-600 dark:text-slate-300">
          أو راسلنا مباشرة على:{' '}
          <a href="mailto:contact@calculatorpro.world" className="font-medium text-brand-600 underline underline-offset-2 transition hover:text-brand-700 dark:text-brand-400">contact@calculatorpro.world</a>
        </p>

        {submitted ? (
          <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center dark:border-green-800 dark:bg-green-900/20">
            <svg className="mx-auto mb-3 h-12 w-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="mb-1 text-lg font-bold text-green-700 dark:text-green-300">تم إرسال رسالتك بنجاح!</h3>
            <p className="text-sm text-green-600 dark:text-green-400">شكراً لتواصلك معنا. سنرد عليك في أقرب وقت ممكن.</p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 rounded-lg bg-green-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              إرسال رسالة أخرى
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5" dir="rtl">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">الاسم</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={fieldClass('name')}
                placeholder="اسمك الكامل"
              />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">البريد الإلكتروني</label>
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
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">الموضوع</label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className={fieldClass('subject')}
                placeholder="موضوع رسالتك"
              />
              {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">الرسالة</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                className={fieldClass('message')}
                placeholder="اكتب رسالتك هنا..."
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
              {submitting ? 'جاري الإرسال...' : 'إرسال الرسالة'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
