'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, AlertCircle, Phone, Send, Loader2 } from 'lucide-react';
import { Input, Textarea, Select, FieldWrapper } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { BUSINESS, SERVICES } from '@/lib/constants';

const schema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  phone: z
    .string()
    .min(10, 'Please enter a valid phone number')
    .regex(/^[0-9+\-().\s]+$/, 'Phone number contains invalid characters'),
  email: z.string().email('Please enter a valid email'),
  address: z.string().min(3, 'Please enter your city or zip code'),
  service: z.string().min(1, 'Please pick the service you need'),
  message: z
    .string()
    .min(10, 'A short description helps us prepare — please add a sentence or two')
    .max(2000, 'Please keep the description under 2000 characters'),
  // Honeypot — bots fill this; humans don't see it.
  website: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof schema>;

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
  });

  // TODO: wire to Web3Forms or backend endpoint before going live
  const onSubmit = async (data: FormValues) => {
    if (data.website && data.website.length > 0) {
      // Honeypot tripped — silently succeed.
      setStatus('success');
      return;
    }
    setStatus('submitting');
    try {
      // Demo handler — replace with real submission.
      // eslint-disable-next-line no-console
      console.log('Contact form submission', data);
      await new Promise((r) => setTimeout(r, 700));
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 sm:p-10 shadow-card"
      >
        <div className="flex items-start gap-4">
          <span
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shrink-0"
            aria-hidden="true"
          >
            <CheckCircle2 className="h-7 w-7" strokeWidth={2.2} />
          </span>
          <div>
            <h2 className="text-2xl font-bold text-ink">
              Thanks — we got your request.
            </h2>
            <p className="mt-2 text-ink-body leading-relaxed">
              We&apos;ll call you back within 24 hours — usually much faster. If your project is
              time-sensitive, give us a ring directly:
            </p>
            <a
              href={BUSINESS.phoneHref}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-base font-semibold text-white shadow-card hover:bg-brand-600 transition-colors"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {BUSINESS.phone}
            </a>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="mt-4 ml-4 text-sm font-semibold text-brand hover:underline"
            >
              Submit another request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-10 shadow-card"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <FieldWrapper
          label="Full name"
          htmlFor="name"
          required
          error={errors.name?.message}
        >
          <Input
            id="name"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-desc' : undefined}
            error={!!errors.name}
            {...register('name')}
          />
        </FieldWrapper>

        <FieldWrapper
          label="Phone"
          htmlFor="phone"
          required
          error={errors.phone?.message}
        >
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(520) 555-1234"
            aria-required="true"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-desc' : undefined}
            error={!!errors.phone}
            {...register('phone')}
          />
        </FieldWrapper>

        <FieldWrapper
          label="Email"
          htmlFor="email"
          required
          error={errors.email?.message}
        >
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-desc' : undefined}
            error={!!errors.email}
            {...register('email')}
          />
        </FieldWrapper>

        <FieldWrapper
          label="City or ZIP"
          htmlFor="address"
          required
          hint="Helps us confirm you're in our service area."
          error={errors.address?.message}
        >
          <Input
            id="address"
            type="text"
            autoComplete="postal-code"
            placeholder="Oro Valley, 85704"
            aria-required="true"
            aria-invalid={!!errors.address}
            aria-describedby="address-desc"
            error={!!errors.address}
            {...register('address')}
          />
        </FieldWrapper>

        <FieldWrapper
          label="Service needed"
          htmlFor="service"
          required
          error={errors.service?.message}
        >
          <Select
            id="service"
            aria-required="true"
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? 'service-desc' : undefined}
            error={!!errors.service}
            defaultValue=""
            {...register('service')}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Other">Something else</option>
          </Select>
        </FieldWrapper>

        <div className="sm:col-span-2">
          <FieldWrapper
            label="Brief description"
            htmlFor="message"
            required
            hint="A sentence or two about what's going on helps us prepare for the call."
            error={errors.message?.message}
          >
            <Textarea
              id="message"
              aria-required="true"
              aria-invalid={!!errors.message}
              aria-describedby="message-desc"
              error={!!errors.message}
              {...register('message')}
            />
          </FieldWrapper>
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('website')}
          />
        </div>
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="h-5 w-5 mt-0.5 shrink-0" aria-hidden="true" />
          <p>
            Something went wrong sending your request. Please try again or call us directly at{' '}
            <a
              href={BUSINESS.phoneHref}
              className="font-semibold underline underline-offset-2"
            >
              {BUSINESS.phone}
            </a>
            .
          </p>
        </div>
      )}

      <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          We&apos;ll never share your information. Replies usually within 24 hours.
        </p>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Request Quote
              <Send className="h-5 w-5" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
