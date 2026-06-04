import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Mail, Scale, ShieldCheck, UserCheck, GraduationCap } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Logo } from '@/components/Logo';
import { LogoWordmark } from '@/components/LogoWordmark';
import { GoldDivider } from '@/components/GoldDivider';
import { Reveal } from '@/components/Reveal';
import { ServiceGroupCard } from '@/components/ServiceGroupCard';
import { GallerySection } from '@/components/GallerySection';
import { TestimonialsMarquee } from '@/components/TestimonialsMarquee';
import { firm, firmVisionStory } from '@/data/firm';
import type { ServiceGroup } from '@/data/services';

const groups: ServiceGroup[] = ['family', 'property', 'litigation', 'corporate', 'foreign'];

const Index = () => (
  <Layout>
    {/* HERO */}
    <section className="relative bg-ink text-cream overflow-hidden">
      <div className="container relative py-24 lg:py-36 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div className="flex justify-center w-full px-2">
            <Logo
              showText={false}
              iconClassName="h-20 w-auto sm:h-28 md:h-32 lg:h-40"
              className="mb-6 sm:mb-8"
            />
          </div>
          <LogoWordmark size="lg" variant="light" className="mx-auto mb-6 w-full max-w-full px-2" />
          <p className="font-serif text-xl italic text-cream/70 text-center">
            Envisioned in {firm.founded}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="border-t border-gold/50 pt-8 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-12">
            <p className="text-cream/85 text-lg leading-relaxed font-serif">
              {firmVisionStory} With over 35 years of combined experience, ART Legal & Co. helps individuals, families and businesses across India navigate civil, criminal, family, property and corporate matters with clarity and care.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/consultation" className="btn-gold">Book Consultation <ArrowRight size={14} /></Link>
              <Link to="/services" className="btn-gold-outline">Our Services</Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>

    {/* TRUST STRIP */}
    <section className="bg-cream border-y border-gold/20">
      <div className="container py-12 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x divide-gold/30">
        {[
          { stat: '35+', label: 'Years Combined Experience' },
          { stat: '1991', label: 'Year Envisioned' },
          { stat: '28', label: 'Practice Areas' },
          { stat: 'India', label: 'Bar Council' },
        ].map((s, i) => (
          <Reveal key={s.label} delay={i * 0.07} className="text-center lg:px-4">
            <div className="font-serif text-5xl lg:text-6xl gold-foil italic">{s.stat}</div>
            <div className="font-display text-[10px] uppercase tracking-[0.2em] text-foreground/70 mt-2">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>

    {/* SERVICES */}
    <section className="bg-paper py-24">
      <div className="container">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-gold-deep mb-3">Our Practice</p>
          <h2 className="text-4xl lg:text-5xl">Areas of Practice</h2>
          <GoldDivider />
          <p className="text-foreground/70 font-serif text-lg">
            Comprehensive legal services across personal, property, litigation and corporate matters, under one roof.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mt-14">
          {groups.map((g, i) => (
            <Reveal key={g} delay={i * 0.08}><ServiceGroupCard group={g} /></Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* FOUNDERS */}
    <section className="bg-ink text-cream py-24">
      <div className="container">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-gold mb-3">Counsel</p>
          <h2 className="text-4xl lg:text-5xl text-cream">Meet the Advocates</h2>
          <GoldDivider />
        </Reveal>
        <div className="grid md:grid-cols-2 gap-8 mt-14 max-w-5xl mx-auto">
          {firm.founders.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.1}>
              <div className="border border-gold/30 p-8 hover:border-gold transition-all bg-charcoal/60">
                <div className="flex items-center gap-5 mb-5">
                  <div className="relative w-20 h-20 shrink-0 overflow-hidden border border-gold/30">
                    {'image' in f && f.image ? (
                      <img
                        src={f.image}
                        alt={f.name}
                        className={
                          'thumbClass' in f && f.thumbClass
                            ? `w-full h-full ${f.thumbClass}`
                            : 'w-full h-full object-cover object-top'
                        }
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 hex-frame bg-ink" />
                        <UserCheck className="absolute inset-0 m-auto text-gold" size={32} />
                      </>
                    )}
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl text-cream">{f.name}</h3>
                    <p className="font-display text-[10px] uppercase tracking-[0.2em] text-gold mt-1">{f.role}</p>
                    {'designation' in f && f.designation && (
                      <p className="text-cream/60 text-xs font-serif italic mt-2 leading-snug">{f.designation}</p>
                    )}
                  </div>
                </div>
                <p className="text-cream/75 text-sm font-serif leading-relaxed mb-4">{f.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {f.expertise.map((e) => (
                    <span key={e} className="text-[10px] font-display uppercase tracking-wider px-2 py-1 border border-gold/40 text-gold-light">{e}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/team" className="btn-gold-outline">View Full Profiles</Link>
        </div>
      </div>
    </section>

    {/* WHY CHOOSE */}
    <section className="paper-section pt-24 pb-8">
      <div className="container">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-gold-deep mb-3">Why Choose Us</p>
          <h2 className="text-4xl lg:text-5xl">Considered Counsel, Steady Hands</h2>
          <GoldDivider />
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Scale, title: 'Experience', text: 'Over three decades of court practice across India.' },
            { icon: UserCheck, title: 'Personalised Attention', text: 'Each client matter is led personally by an advocate. Communication is direct, prompt and clear.' },
            { icon: ShieldCheck, title: 'Confidentiality', text: 'All engagements are bound by strict professional confidentiality. Your matter never leaves the firm.' },
          ].map((it, i) => (
            <Reveal key={it.title} delay={i * 0.1} className="text-center">
              <div className="relative w-20 h-20 mx-auto mb-6">
                <div className="absolute inset-0 hex-frame bg-ink" />
                <it.icon className="absolute inset-0 m-auto text-gold" size={30} />
              </div>
              <h3 className="font-serif text-2xl mb-3">{it.title}</h3>
              <p className="text-foreground/70 font-serif leading-relaxed">{it.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* TESTIMONIALS */}
    <section className="bg-ink text-cream pt-24 pb-6 overflow-hidden">
      <div className="container mb-12">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-gold mb-3">Client Voices</p>
          <h2 className="text-4xl lg:text-5xl text-cream">What Our Clients Say</h2>
          <GoldDivider />
          <p className="font-serif italic text-cream/70 text-lg">
            Five-star reviews from clients across India and Abroad.
          </p>
        </Reveal>
      </div>
      <TestimonialsMarquee />
      <div className="container mt-10 mb-10">
        <div className="h-px w-full max-w-4xl mx-auto bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
      </div>
    </section>

    {/* INTERNSHIP BANNER */}
    <section className="bg-ink text-cream pt-2 pb-20">
      <div className="container grid lg:grid-cols-[auto_1fr_auto] gap-8 items-center">
        <div className="relative w-20 h-20 shrink-0">
          <div className="absolute inset-0 hex-frame bg-charcoal" />
          <GraduationCap className="absolute inset-0 m-auto text-gold" size={32} />
        </div>
        <div>
          <p className="font-display text-xs uppercase tracking-[0.25em] text-gold mb-2">Limited Seats Available</p>
          <h2 className="font-serif text-3xl lg:text-4xl text-cream">Law Internship Programme</h2>
          <p className="text-cream/70 mt-2 font-serif">Court visits, drafting, research and direct mentorship from practising advocates.</p>
        </div>
        <Link to="/internship" className="btn-gold whitespace-nowrap">Apply Now</Link>
      </div>
    </section>

    {/* CONTACT CTA */}
    <section className="bg-paper pt-24 pb-6">
      <div className="container max-w-4xl">
        <Reveal>
          <div className="border-2 border-gold p-10 lg:p-14 bg-card text-center">
            <p className="font-display text-xs uppercase tracking-[0.25em] text-gold-deep mb-3">Get in Touch</p>
            <h2 className="text-4xl lg:text-5xl mb-3">Speak with an Advocate</h2>
            <GoldDivider />
            <p className="text-foreground/70 font-serif text-lg mb-8">Schedule a confidential consultation to discuss your matter.</p>
            <div className="grid sm:grid-cols-2 gap-8 max-w-xl mx-auto text-left mb-10">
              {[
                { icon: Phone, label: 'Call', val: firm.phone, href: `tel:${firm.phoneRaw}` },
                { icon: Mail, label: 'Email', val: firm.email, href: `mailto:${firm.email}` },
              ].map((c) => (
                <div key={c.label} className="flex gap-3">
                  <c.icon className="text-gold mt-1 shrink-0" size={18} />
                  <div className="text-sm">
                    <div className="font-display text-[10px] uppercase tracking-widest text-foreground/50">{c.label}</div>
                    {c.href ? (
                      <a href={c.href} className="font-serif text-base hover:text-gold-deep break-all">{c.val}</a>
                    ) : (
                      <span className="font-serif text-base">{c.val}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <Link to="/consultation" className="btn-gold">Book Consultation <ArrowRight size={14} /></Link>
          </div>
        </Reveal>
      </div>
    </section>

    <GallerySection variant="home" />
  </Layout>
);

export default Index;
