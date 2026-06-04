import { useState, useCallback, type KeyboardEvent } from 'react';
import { Star } from 'lucide-react';
import { testimonials } from '@/data/testimonials';

const TestimonialCard = ({ name, text }: { name: string; text: string }) => (
  <article className="shrink-0 w-[min(100vw-3rem,380px)] bg-card border border-gold/30 p-6 flex flex-col">
    <div className="flex gap-0.5 mb-3" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} className="text-gold fill-gold" />
      ))}
    </div>
    <p className="font-serif text-sm text-foreground/80 leading-relaxed flex-1">{text}</p>
    <p className="font-display text-[10px] uppercase tracking-[0.18em] text-gold-deep mt-4 pt-4 border-t border-gold/20">{name}</p>
  </article>
);

export const TestimonialsMarquee = () => {
  const [paused, setPaused] = useState(false);
  const loop = [...testimonials, ...testimonials];

  const toggle = useCallback(() => setPaused((p) => !p), []);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div>
      <div
        className="overflow-hidden cursor-pointer select-none"
        onClick={toggle}
        onKeyDown={onKeyDown}
        role="button"
        tabIndex={0}
        aria-pressed={paused}
        aria-label={paused ? 'Resume scrolling testimonials' : 'Pause scrolling testimonials'}
      >
        <div
          className="flex gap-6 w-max testimonials-marquee-track"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
          {loop.map((t, i) => (
            <TestimonialCard key={`${t.id}-${i}`} name={t.name} text={t.text} />
          ))}
        </div>
      </div>
    </div>
  );
};
