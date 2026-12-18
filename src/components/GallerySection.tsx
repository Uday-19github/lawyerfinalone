import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Reveal } from '@/components/Reveal';
import { GoldDivider } from '@/components/GoldDivider';
import { galleryItems, type GalleryItem } from '@/data/gallery';
import { X } from 'lucide-react';
import { Dialog, DialogClose, DialogContent } from '@/components/ui/dialog';

const GALLERY_ROWS = 2;

const getColumnCount = () => {
  if (typeof window === 'undefined') return 3;
  if (window.matchMedia('(min-width: 1024px)').matches) return 3;
  if (window.matchMedia('(min-width: 640px)').matches) return 2;
  return 1;
};

type GallerySectionProps = {
  variant?: 'home' | 'page';
};

export const GallerySection = ({ variant = 'home' }: GallerySectionProps) => {
  const isPage = variant === 'page';
  const sectionRef = useRef<HTMLElement>(null);
  const collapsingRef = useRef(false);
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [showAll, setShowAll] = useState(isPage);
  const [cols, setCols] = useState(getColumnCount);

  useEffect(() => {
    const update = () => setCols(getColumnCount());
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const previewCount = cols * GALLERY_ROWS;
  const visibleItems = isPage || showAll ? galleryItems : galleryItems.slice(0, previewCount);
  const hasMore = !isPage && galleryItems.length > previewCount;

  const toggleShowAll = () => {
    if (showAll) {
      collapsingRef.current = true;
      setShowAll(false);
    } else {
      setShowAll(true);
    }
  };

  useLayoutEffect(() => {
    if (isPage || !collapsingRef.current || showAll) return;
    collapsingRef.current = false;
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [showAll, isPage]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className={isPage ? 'paper-section py-20' : 'paper-section pt-0 pb-20 scroll-mt-28'}
    >
      <div className="container max-w-6xl">
        {!isPage && (
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-4xl lg:text-5xl">Gallery</h2>
            <GoldDivider />
          </Reveal>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.05}>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="group w-full text-left bg-card border border-border overflow-hidden hover:border-gold/60 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-ink/5 flex items-center justify-center">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="max-w-full max-h-full w-auto h-auto object-contain"
                    loading="lazy"
                  />
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {hasMore && (
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={toggleShowAll}
              className="btn-gold-outline"
            >
              {showAll ? 'Show less' : 'Show all'}
            </button>
          </div>
        )}
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent
          className="max-w-3xl p-0 overflow-hidden border-gold/30 bg-ink duration-150
            data-[state=open]:animate-in data-[state=closed]:animate-out
            data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
            data-[state=closed]:zoom-out-100 data-[state=open]:zoom-in-100
            [&>button]:hidden"
        >
          {selected && (
            <div className="relative bg-ink max-h-[85vh] flex items-center justify-center">
              <DialogClose
                className="absolute right-3 top-3 z-[100] flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-ink/95 text-cream opacity-100 shadow-lg transition-colors hover:bg-ink focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <X className="h-5 w-5" strokeWidth={2} />
                <span className="sr-only">Close</span>
              </DialogClose>
              <img src={selected.src} alt={selected.alt} className="max-h-[85vh] w-full object-contain" />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
