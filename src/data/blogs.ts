export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  readMinutes: number;
  paragraphs: string[];
};

export const blogs: BlogPost[] = [
  {
    slug: 'property-partition-suits-basics',
    title: 'Property Partition Suits: What Families Should Know',
    excerpt:
      'A partition suit can help co-owners divide inherited or jointly held property fairly. Here is when it applies, what courts look for, and how to prepare.',
    date: '2026-04-12',
    author: 'ART Legal & Co.',
    category: 'Property Law',
    readMinutes: 5,
    paragraphs: [
      'When several heirs or co-owners hold rights in the same land or building, disagreements over use, sale or division are common. A partition suit asks the civil court to recognise each person\'s share and, where possible, divide the property physically or by sale and distribution of proceeds.',
      'Courts first examine title documents, family settlements, wills and revenue records. Clear proof of ownership or succession strengthens the case. Where physical division is impractical, the court may order sale through a commissioner and divide the amount among sharers according to their established shares.',
      'Before filing, gather sale deeds, khata or mutation records, succession certificates where relevant, and any prior agreements between co-owners. Early legal advice helps you choose between negotiation, mediation and litigation, and avoids delays from incomplete pleadings or missing parties.',
      'At ART Legal & Co., we guide clients from initial title review through pleadings, interim orders and final decree. Every matter is assessed on its facts; this article is general information and not legal advice for your specific dispute.',
    ],
  },
  {
    slug: 'consumer-complaints-redressal',
    title: 'Consumer Complaints: Steps Before You Approach the Forum',
    excerpt:
      'Defective goods, deficient services and unfair trade practices can be challenged under consumer law. Learn the documents and timelines that matter most.',
    date: '2026-05-02',
    author: 'ART Legal & Co.',
    category: 'Consumer Law',
    readMinutes: 4,
    paragraphs: [
      'The consumer protection framework allows individuals to seek relief for defective products, deficient services, unfair trade practices and related grievances. Relief may include refund, replacement, compensation or directions to the opposite party to cease unfair conduct.',
      'Start by preserving evidence: invoices, warranty cards, emails, call logs, photographs and any complaint lodged with the company\'s customer care. A written complaint to the company with a clear description of the defect and the relief sought creates a useful record if the matter proceeds further.',
      'Jurisdiction depends on where you reside or where the cause of action arose, and on the value of the claim. Pleadings should state the transaction date, product or service details, attempts at resolution and the specific relief requested. Supporting affidavits and expert opinions are used where technical defects are disputed.',
      'Many disputes settle once a structured notice is sent and negotiations are handled with clarity. When a forum complaint becomes necessary, organised documentation speeds up admission and hearing. For advice tailored to your purchase or service contract, book a consultation with our advocates.',
    ],
  },
];

export const getBlog = (slug: string) => blogs.find((b) => b.slug === slug);

export const formatBlogDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
