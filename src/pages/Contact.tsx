import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Layout } from '@/components/Layout';
import { PageHeader } from './About';
import { Reveal } from '@/components/Reveal';
import { GoldDivider } from '@/components/GoldDivider';
import { firm } from '@/data/firm';
import { formspreeEndpoints } from '@/config/formspree';
import { getFormspreeErrorMessage, submitToFormspree } from '@/lib/formspree';
import { Phone, Mail, MapPin, MessageCircle, Clock, type LucideIcon } from 'lucide-react';
import { toast } from 'sonner';

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(10).max(15),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(20).max(1500),
});
type FormData = z.infer<typeof schema>;

const motihariOffice = firm.offices.find((o) => o.name === 'Motihari Office');

const Contact = () => {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) });
  const onSubmit = async (data: FormData) => {
    try {
      await submitToFormspree(formspreeEndpoints.contact, {
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
        _subject: `Contact: ${data.subject}`,
        form: 'contact',
      });
      reset();
      toast.success('Message received. We will respond shortly.');
    } catch (error) {
      toast.error(getFormspreeErrorMessage(error));
    }
  };

  return (
    <Layout>
      <PageHeader eyebrow="Contact" title="Reach the Chambers" lead="By appointment, in writing or in person." />

      <section className="paper-section py-20">
        <div className="container grid lg:grid-cols-2 gap-10 max-w-6xl">
          <Reveal>
            <h2 className="text-3xl mb-2">Get in Touch</h2>
            <div className="w-12 h-[2px] bg-gold mb-8" />
            <div className="space-y-6">
              {firm.offices
                .filter((office) => office.name !== 'Patna Office')
                .map((office) => (
                <ContactRow
                  key={office.name}
                  icon={MapPin}
                  label={office.name}
                  href={office.mapsUrl}
                  external
                >
                  <p className="font-serif text-foreground/80 leading-relaxed">{office.address}</p>
                </ContactRow>
                ))}
              <ContactRow icon={Phone} label="Telephone" href={`tel:${firm.phoneRaw}`}>
                <a href={`tel:${firm.phoneRaw}`} className="font-serif text-lg hover:text-gold-deep">{firm.phone}</a>
              </ContactRow>
              <ContactRow icon={MessageCircle} label="WhatsApp" href={firm.whatsapp} external>
                <a href={firm.whatsapp} target="_blank" rel="noopener noreferrer" className="font-serif text-lg hover:text-gold-deep">Message on WhatsApp →</a>
              </ContactRow>
              <ContactRow icon={Mail} label="Email" href={`mailto:${firm.email}`}>
                <a href={`mailto:${firm.email}`} className="font-serif text-lg hover:text-gold-deep break-all">{firm.email}</a>
              </ContactRow>
              <ContactRow icon={Clock} label="Office Hours" href="/consultation">
                <ul className="font-serif text-foreground/80 space-y-1">
                  {firm.hours.map((h) => (
                    <li key={h.day}><span className="font-semibold">{h.day}:</span> {h.time}</li>
                  ))}
                </ul>
              </ContactRow>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit(onSubmit)} className="bg-card border border-border p-8 space-y-5">
              <h3 className="font-serif text-2xl mb-1">Send a Message</h3>
              <div className="w-12 h-[2px] bg-gold mb-4" />
              <Field label="Name" error={errors.name?.message}><input {...register('name')} className="form-input" /></Field>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Email" error={errors.email?.message}><input type="email" {...register('email')} className="form-input" /></Field>
                <Field label="Phone" error={errors.phone?.message}><input type="tel" {...register('phone')} className="form-input" /></Field>
              </div>
              <Field label="Subject" error={errors.subject?.message}><input {...register('subject')} className="form-input" /></Field>
              <Field label="Message" error={errors.message?.message}><textarea rows={6} {...register('message')} className="form-input resize-none" /></Field>
              <button type="submit" disabled={isSubmitting} className="btn-gold w-full">
                {isSubmitting ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper pb-20">
        <div className="container max-w-6xl">
          <Reveal>
            <a
              href={motihariOffice?.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-gold/40 overflow-hidden h-80 lg:h-96"
              aria-label="Open Motihari office in Google Maps"
            >
              <iframe
                title="ART Legal & Co. Motihari office location"
                src={motihariOffice?.mapsEmbedUrl ?? ''}
                width="100%"
                height="100%"
                style={{ border: 0, pointerEvents: 'none' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </a>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

const ContactRow = ({
  icon: Icon,
  label,
  href,
  external = false,
  children,
}: {
  icon: LucideIcon;
  label: string;
  href?: string;
  external?: boolean;
  children: React.ReactNode;
}) => {
  const iconBox = (
    <div className="relative w-12 h-12 shrink-0">
      <div className="absolute inset-0 hex-frame bg-ink transition-colors group-hover:bg-ink/90" />
      <Icon className="absolute inset-0 m-auto text-gold" size={18} />
    </div>
  );

  return (
    <div className="flex items-start gap-4">
      {href ? (
        <a
          href={href}
          aria-label={label}
          className="group shrink-0 rounded-sm transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {iconBox}
        </a>
      ) : (
        iconBox
      )}
      <div className="min-w-0">
        <p className="font-display text-[10px] uppercase tracking-[0.2em] text-gold-deep mb-1">{label}</p>
        {children}
      </div>
    </div>
  );
};

const Field = ({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="font-display text-[10px] uppercase tracking-[0.2em] text-foreground/70 block mb-2">{label}</span>
    {children}
    {error && <span className="text-xs text-destructive mt-1 block font-serif italic">{error}</span>}
  </label>
);

export default Contact;
