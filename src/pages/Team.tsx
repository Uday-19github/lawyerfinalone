import { Layout } from '@/components/Layout';
import { PageHeader } from './About';
import { Reveal } from '@/components/Reveal';
import { GoldDivider } from '@/components/GoldDivider';
import { firm } from '@/data/firm';
import { UserCheck, Award } from 'lucide-react';

const Team = () => (
  <Layout>
    <PageHeader eyebrow="The Counsel" title="Meet the Advocates" lead="Experienced practitioners, one chamber, decades of court experience." />

    <section className="paper-section py-20">
      <div className="container max-w-5xl space-y-16">
        {firm.founders.map((f, i) => (
          <Reveal key={f.name} delay={i * 0.1}>
            <div
              className={
                i % 2
                  ? 'grid md:grid-cols-[1fr_280px] gap-10 items-start md:[&>*:first-child]:order-2'
                  : 'grid md:grid-cols-[280px_1fr] gap-10 items-start'
              }
            >
              <div className="relative max-w-[280px] mx-auto md:mx-0 w-full border-2 border-gold/50">
                <div
                  className={`relative aspect-[4/5] w-full overflow-hidden ${
                    'imageFrame' in f && f.imageFrame ? f.imageFrame : 'bg-ink'
                  }`}
                >
                  {'image' in f && f.image ? (
                    <img
                      src={f.image}
                      alt={f.name}
                      className={
                        'imageClass' in f && f.imageClass
                          ? f.imageClass
                          : 'absolute inset-0 w-full h-full object-cover object-top'
                      }
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <UserCheck className="text-gold/40" size={100} />
                    </div>
                  )}
                  {f.role !== 'Advocate' && (
                    <div className="absolute bottom-4 right-4 z-20 bg-gold text-ink px-3 py-2 font-display text-[10px] uppercase tracking-[0.15em] leading-snug">
                      {f.role}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h2 className="font-serif text-4xl lg:text-5xl">{f.name}</h2>
                <GoldDivider className="!justify-start [&::before]:!hidden" />
                {'designation' in f && f.designation && (
                  <p className="font-serif italic text-foreground/70 mb-4 flex items-start gap-2">
                    <Award size={16} className="text-gold shrink-0 mt-1" />
                    <span>{f.designation}</span>
                  </p>
                )}
                {(f.qualifications || f.enrolled) && (
                  <p className="font-serif italic text-foreground/70 mb-4 flex items-center gap-2">
                    <Award size={16} className="text-gold" />
                    {f.qualifications}
                    {f.enrolled && ` · Enrolled ${f.enrolled}`}
                  </p>
                )}
                <p className="font-serif text-lg text-foreground/80 leading-relaxed mb-6">{f.bio}</p>
                <div>
                  <p className="font-display text-[10px] uppercase tracking-[0.2em] text-gold-deep mb-3">Areas of Practice</p>
                  <div className="flex flex-wrap gap-2">
                    {f.expertise.map((e) => (
                      <span key={e} className="text-xs font-display uppercase tracking-wider px-3 py-1.5 border border-gold/40 text-foreground/80 bg-card">{e}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  </Layout>
);

export default Team;
