export interface NavItem {
  label: string;
  to: string;
  /** Original site used "Pioneer" on event.html and "Mentors" on index.html/projects.html */
  alternateLabel?: string;
}

export interface ContactPerson {
  role: string;
  name: string;
  phone: string;
}

export interface RegistrationLinkConfig {
  id: string;
  label: string;
  url: string;
  sourcePages: string;
  publicTitle: string;
  statusNote: string;
}

export const siteConfig = {
  name: 'AeroClub Nitte',
  shortName: 'AEROCLUB NITTE',
  tagline: "If it's about the skies, then it's about us.",
  institution: 'NMAM Institute of Technology, Nitte',
  logoOriginalPath: 'assets/img/AERO/logo aero.png',
  address: '3rd Floor V.Raja Raman Block, NMAM Institute of Technology, Karkala, Udupi, Karnataka -574110',
  email: 'aeroclub.nmamit@nitte.edu.in',
  copyright: '© Copyright Aeroclub Nitte. All Rights Reserved',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15538.718301788333!2d74.9342767!3d13.1825919!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbcabeddd315d07%3A0xf31581cfa9499131!2sAERO%20CLUB%20NITTE!5e0!3m2!1sen!2sin!4v1732336735348!5m2!1sen!2sin',

  /**
   * Configurable submission endpoint for the Contact Form (e.g. Formspree, Web3Forms, or custom API).
   * Leave empty ('') until a real submission service is connected.
   */
  contactFormEndpoint: '',

  /**
   * Centralized registration URLs from the original website.
   * Both URLs are preserved here because they point to different Google Forms.
   */
  registrationLinks: {
    primary: {
      id: 'primary-register',
      label: 'Register Now',
      url: 'https://forms.gle/Mq5skc1ZRAXX2Qdr9',
      sourcePages: 'index.html, projects.html, pioneer.html, team.html, achievements.html, contact.html',
      publicTitle: 'Protected / Login-gated Google Form (title not publicly accessible)',
      statusNote: 'Redirects to accounts.google.com sign-in; likely restricted to institutional accounts.',
    } satisfies RegistrationLinkConfig,
    eventsMembership2024_25: {
      id: 'events-membership-2024-25',
      label: 'Membership Form (2024–25)',
      url: 'https://forms.gle/fM6JF3CLf5JmAYor5',
      sourcePages: 'event.html',
      publicTitle: 'AEROCLUB MEMBERSHIP REGISTRATION 2024-25',
      statusNote: 'Form is currently closed ("no longer accepting responses").',
    } satisfies RegistrationLinkConfig,
  },

  /**
   * Preserved contact configurations from the live site.
   * Discrepancy flagged for manual confirmation:
   * - `standard` appears on index, projects, pioneer, team, achievements, and contact pages.
   * - `eventsPage` appears on event.html.
   */
  contacts: {
    activeProfile: 'standard' as 'standard' | 'eventsPage',
    discrepancyNote:
      'Live site lists different leadership contacts on event.html vs. all other pages. Confirm current office bearers before publishing.',
    standard: [
      { role: 'President', name: 'Gagandeep Kayara', phone: '+91 8762922179' },
      { role: 'Technical Lead', name: 'Chinmay Kulkarni', phone: '+91 7899687497' },
    ] satisfies ContactPerson[],
    eventsPage: [
      { role: 'President', name: 'Rithesh Shetty', phone: '+91 9731477827' },
      { role: 'Vice President', name: 'Gagandeep Kayara', phone: '+91 8762922179' },
    ] satisfies ContactPerson[],
  },

  navItems: [
    { label: 'Home', to: '/' },
    { label: 'Projects', to: '/projects' },
    { label: 'Mentors', to: '/mentors', alternateLabel: 'Pioneer' },
    { label: 'Events', to: '/events' },
    { label: 'Team', to: '/team' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Achievements', to: '/achievements' },
    { label: 'Contact', to: '/contact' },
  ] satisfies NavItem[],

  socialLinks: [
    { label: 'YouTube', url: 'https://www.youtube.com/@aeroclubnitte' },
    { label: 'Facebook', url: 'https://www.facebook.com/aeroclubnitte/' },
    { label: 'Instagram', url: 'https://instagram.com/aeroclubnitte?utm_medium=copy_link' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/aeroclub-nitte' },
  ],

  legalLinks: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms & Conditions', to: '/terms' },
    { label: 'Refund & Cancellation', to: '/refund' },
    { label: 'Shipping Policy', to: '/shipping' },
  ],
};
