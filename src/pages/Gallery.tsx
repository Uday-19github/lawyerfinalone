import { Layout } from '@/components/Layout';
import { PageHeader } from './About';
import { GallerySection } from '@/components/GallerySection';

const Gallery = () => (
  <Layout>
    <PageHeader eyebrow="Gallery" title="Memories & Engagements" lead="Selected clicks from courts, chamber work, public events and client interactions." />
    <GallerySection variant="page" />
  </Layout>
);

export default Gallery;
