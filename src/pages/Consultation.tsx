import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSearchParams } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { PageHeader } from './About';
import { Reveal } from '@/components/Reveal';
import { GoldDivider } from '@/components/GoldDivider';
import { services } from '@/data/services';
import { formspreeEndpoints } from '@/config/formspree';
import { getFormspreeErrorMessage, submitToFormspree } from '@/lib/formspree';
import { CalendarClock, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

const schema = z.object({
  service: z.string().min(1, 'Please select a matter / service'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(10).max(15),
  matter: z.string().trim().min(20).max(1000),
});

type FormData = z.infer<typeof schema>;

const formatTime12h = (hour: number, minute: number) => {
  const period = hour >= 12 ? 'PM' : 'AM';
  const h = hour % 12 || 12;
  return `${h}:${minute.toString().padStart(2, '0')} ${period}`;
};

const consultationTimeSlots = (() => {
  const slots: { value: string; label: string }[] = [];
  for (let minutes = 8 * 60; minutes <= 22 * 60; minutes += 30) {
    const hour = Math.floor(minutes / 60);
    const minute = minutes % 60;
    const value = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    slots.push({ value, label: formatTime12h(hour, minute) });
  }
  return slots;
})();

const Consultation = () => {
  const [params] = useSearchParams();
  const presetService = params.get('service') ?? '';
  const [bookingId, setBookingId] = useState<string | null>(null);

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { service: presetService },
  });

  const selectedServiceSlug = watch('service');
  const selectedService = services.find((s) => s.slug === selectedServiceSlug);
  const serviceName = selectedService ? selectedService.name : 'Legal Service Booking';
  const selectedDate = watch('date');
  const selectedTime = watch('time');
  const selectedTimeLabel =
    consultationTimeSlots.find((slot) => slot.value === selectedTime)?.label ?? null;
  const selectedDateLabel = selectedDate
    ? new Date(`${selectedDate}T12:00:00`).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null;
  const slotLabel =
    selectedDateLabel && selectedTimeLabel
      ? `${selectedDateLabel}, ${selectedTimeLabel}`
      : selectedDateLabel ?? selectedTimeLabel ?? '—';

  const total = 11000;

  const onSubmit = async (data: FormData) => {
    const bookedService = services.find((s) => s.slug === data.service);
    const bookedServiceName = bookedService?.name ?? data.service;
    const timeLabel =
      consultationTimeSlots.find((slot) => slot.value === data.time)?.label ?? data.time;
    const dateLabel = data.date
      ? new Date(`${data.date}T12:00:00`).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })
      : '';
    const bookedSlot =
      dateLabel && timeLabel ? `${dateLabel}, ${timeLabel}` : dateLabel || timeLabel;

    try {
      await submitToFormspree(formspreeEndpoints.consultation, {
        name: data.name,
        email: data.email,
        phone: data.phone,
        service: bookedServiceName,
        preferredDate: data.date,
        preferredTime: timeLabel,
        matter: data.matter,
        consultationFee: `₹${total.toLocaleString('en-IN')}`,
        slot: bookedSlot,
        _subject: `Consultation: ${bookedServiceName}`,
        form: 'consultation',
      });
      const id = `BKG-${Date.now().toString(36).toUpperCase()}`;
      setBookingId(id);
      toast.success('Booking request received. We will confirm your slot shortly.');
    } catch (error) {
      toast.error(getFormspreeErrorMessage(error));
    }
  };

  if (bookingId) {
    return (
      <Layout>
        <PageHeader eyebrow="Confirmed" title="Service Booked" />
        <section className="paper-section py-20">
          <div className="container max-w-xl text-center">
            <Reveal>
              <div className="bg-card border-2 border-gold p-10">
                <p className="font-display text-[10px] uppercase tracking-[0.25em] text-gold-deep mb-2">Booking Reference</p>
                <p className="font-serif text-3xl gold-foil mb-6">{bookingId}</p>
                <GoldDivider />
                <p className="font-serif text-foreground/75 leading-relaxed">
                  Thank you. Our chambers will reach out within one working day on the contact details provided to confirm your slot. For urgent matters, please call directly.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHeader eyebrow="Engage" title="Book a Service" lead="Confidential, without obligation. The standard fee applies to all selected services." />

      <section className="paper-section py-20">
        <div className="container grid lg:grid-cols-[1fr_360px] gap-10 max-w-5xl">
          <form onSubmit={handleSubmit(onSubmit)} className="bg-card border border-border p-8 space-y-5">
            <Field label="Matter / Service" error={errors.service?.message}>
              <select {...register('service')} className="form-input">
                <option value="">Select a matter</option>
                {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
              </select>
            </Field>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Preferred Date" error={errors.date?.message}>
                <input type="date" {...register('date')} className="form-input" />
              </Field>
              <Field label="Preferred Time" error={errors.time?.message}>
                <select {...register('time')} className="form-input">
                  <option value="">Select a time</option>
                  {consultationTimeSlots.map((slot) => (
                    <option key={slot.value} value={slot.value}>
                      {slot.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Your Name" error={errors.name?.message}>
              <input {...register('name')} className="form-input" />
            </Field>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Email" error={errors.email?.message}>
                <input type="email" {...register('email')} className="form-input" />
              </Field>
              <Field label="Phone" error={errors.phone?.message}>
                <input type="tel" {...register('phone')} className="form-input" />
              </Field>
            </div>
            <Field label="Brief Description of Matter" error={errors.matter?.message}>
              <textarea rows={5} {...register('matter')} className="form-input resize-none" />
            </Field>

            <button type="submit" disabled={isSubmitting} className="btn-gold w-full">
              {isSubmitting ? 'Processing…' : `Pay ₹${total.toLocaleString('en-IN')} & Book`}
            </button>
            <p className="text-[11px] text-muted-foreground text-center font-serif italic">
              Secure payment will be processed via Razorpay. By booking, you agree to our Terms and Refund Policy.
            </p>
          </form>

          <aside className="lg:sticky lg:top-24 self-start">
            <div className="bg-ink text-cream p-7 border border-gold/40">
              <p className="font-display text-[10px] uppercase tracking-[0.25em] text-gold mb-2">Order Summary</p>
              <h3 className="font-serif text-2xl text-cream mb-4">{serviceName}</h3>
              <GoldDivider />
              <div className="space-y-3 text-sm font-serif">
                <Row icon={CalendarClock} label="Slot" value={slotLabel} />
                <div className="border-t border-gold/30 pt-3">
                  <div className="flex justify-between font-serif text-lg">
                    <span>Total</span><span className="gold-foil font-semibold">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                  <p className="text-right text-[10px] text-cream/60 italic mt-0.5">(Inclusive of all taxes)</p>
                </div>
              </div>
              <div className="flex items-start gap-2 text-cream/60 text-xs mt-5 font-serif italic">
                <ShieldCheck size={14} className="text-gold mt-0.5 shrink-0" />
                <span>All payments secured. Slots confirmed only after payment.</span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
};

const Row = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="flex items-start justify-between gap-3 text-cream/80">
    <span className="flex shrink-0 gap-2 items-center">
      <Icon size={14} className="text-gold" />
      {label}
    </span>
    <span className="text-cream text-right text-sm leading-snug">{value}</span>
  </div>
);

const Field = ({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="font-display text-[10px] uppercase tracking-[0.2em] text-foreground/70 block mb-2">{label}</span>
    {children}
    {error && <span className="text-xs text-destructive mt-1 block font-serif italic">{error}</span>}
  </label>
);

export default Consultation;
