export const firm = {
  name: 'ART Legal & Co',
  tagline: 'Advocates & Legal Consultants',
  founded: 1991,
  visionStory:
    'ART Legal & Co. was envisioned in 1991, when its founder began practising law in the courts.',
  footerBlurb:
    'Envisioned in 1991. Trusted legal counsel across India, built on diligence, discretion, and care.',
  experienceYears: 35,
  founders: [
    {
      name: 'P.R. Tiwari',
      role: 'Founding Partner',
      image: '/pr-tiwari.png',
      designation: 'President, Bar Association, Civil Court, Areraj, East Champaran, Bihar.',
      chamber: 'Civil Court, Areraj, East Champaran, Bihar',
      bio: 'With four decades of court practice, P.R. Tiwari advises and represents clients in civil litigation. He works closely with clients from first consultation through pleadings and hearings, with clear, practical guidance throughout.',
      expertise: ['Civil Litigation'],
    },
    {
      name: 'Kumar Pankaj',
      role: 'Co-founding Partner',
      image: '/kumar-pankaj.png',
      imageFrame: 'bg-white',
      imageClass: 'absolute inset-0 w-full h-full object-cover object-[center_20%]',
      thumbClass: 'object-cover object-[center_22%] bg-white',
      designation: 'Advocate, District & Session Court, Motihari',
      bio: 'Kumar Pankaj practises criminal defence before trial and appellate courts, advising clients from investigation through bail, trial and appeal with clear, practical guidance at each stage.',
      expertise: ['Criminal Defence', 'Child custody', 'Financial matters', 'Family court'],
    },
    {
      name: 'Alok Ranjan',
      role: 'Advocate',
      image: '/alok-ranjan.png',
      designation: 'Advocate, High Court Judicature at Patna, Bihar',
      chamber: 'High Court Judicature at Patna, Bihar',
      bio: 'Alok Ranjan brings years of court practice to foreign act and cross-border work, criminal defence, corporate matters, real estate and property law. Clients value his direct counsel, careful preparation, and steady representation from investigation through trial and appeal.',
      expertise: ['Foreign Act', 'Criminal Defence', 'Corporate Matters', 'Real Estate Law', 'Property Law'],
    },
    {
      name: 'Sarvesh Kashyap',
      role: 'Advocate',
      image: '/sarvesh-kashyap.png',
      designation: 'Advocate, High Court, Patna',
      bio: 'Sarvesh Kashyap practises before the High Court at Patna in bail matters, appeals, writ petitions and quashing proceedings, advising clients with clear, practical guidance from filing through hearing and disposal.',
      expertise: ['Bail matters', 'Appeal', 'Writ petitions', 'Quashing'],
    },
    {
      name: 'Manish Kumar',
      role: 'Advocate',
      image: '/manish-kumar.png',
      designation: 'Advocate, District and Session Court, East Champaran, Motihari',
      bio: 'Manish Kumar practises criminal defence before trial and appellate courts, advising clients from investigation through bail, trial and appeal with clear, practical guidance at each stage.',
      expertise: ['Criminal Defence'],
    },
    {
      name: 'Ravi Ranjan Dixit',
      role: 'Advocate',
      image: '/ravi-ranjan-dixit.png',
      imageFrame: 'bg-white',
      imageClass:
        'absolute inset-0 w-full h-full object-cover object-top scale-[2.15] origin-top',
      thumbClass: 'object-cover object-top scale-[2.2] origin-top bg-white',
      designation: 'Advocate, High Court, Patna',
      bio: 'Ravi Ranjan Dixit practises before the High Court at Patna in bail matters, appeals, writ petitions and quashing proceedings, advising clients with clear, practical guidance from filing through hearing and disposal.',
      expertise: ['Bail matters', 'Appeal', 'Writ petitions', 'Quashing'],
    },
  ],
  offices: [
    {
      name: 'Patna Office',
      address: 'House No. - B/22, Road No. -18, Rajeev Nagar, Patna, Bihar - 800024',
      mapsUrl:
        'https://www.google.com/maps?q=House+No.+B/22,+Road+No.+18,+Rajeev+Nagar,+Patna,+Bihar+800024',
    },
    {
      name: 'Motihari Office',
      address: 'Road No. - 2, Brahmanpuri, Raghunathpur, Motihari, Bihar - 845401',
      mapsUrl: 'https://maps.app.goo.gl/V8AjEeJ2AuyzapYG8?g_st=iwb',
      mapsEmbedUrl:
        'https://www.google.com/maps?q=Road+No.+2,+Brahmanpuri,+Raghunathpur,+Motihari,+Bihar+845401&output=embed',
    },
  ],
  address: {
    line1: 'Road No. - 2, Brahmanpuri, Raghunathpur',
    city: 'Motihari',
    district: 'East Champaran',
    state: 'Bihar',
    pin: '845401',
  },
  phone: '+91 9304 000001',
  phoneRaw: '919304000001',
  email: 'artlegal.co@gmail.com',
  domain: 'artlegal.co.in',
  hours: [{ day: 'Mon to Sat', time: '8:00 AM to 10:00 PM' }],
  whatsapp: 'https://wa.me/919304000001',
};

export const fullAddress = `${firm.address.line1}, ${firm.address.city}, ${firm.address.state} - ${firm.address.pin}`;
export const firmVisionStory = firm.visionStory;
export const footerBlurb = firm.footerBlurb;
