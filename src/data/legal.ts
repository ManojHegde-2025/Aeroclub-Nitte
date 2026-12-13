export interface LegalSection {
  heading?: string;
  paragraphs: string[];
  listItems?: {
    text: string;
    subItems?: string[];
  }[];
}

export interface LegalPageData {
  id: 'privacy' | 'terms' | 'refund' | 'shipping';
  title: string;
  effectiveDate: string;
  intro?: string[];
  sections: LegalSection[];
}

export const legalPagesData: Record<LegalPageData['id'], LegalPageData> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    effectiveDate: '05-07-2025',
    intro: [
      'At Aeroclub Nitte, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines how we collect, use, share, and safeguard the information you provide using our website.',
    ],
    sections: [
      {
        heading: 'Information We Collect',
        paragraphs: [
          'When you visit our website or engage with us, we may collect the following types of information:',
          'Personal Information: Name, contact information (email address, phone number), and any other information you voluntarily provide.',
          'Usage Information: We may collect information about how you interact with our website, including IP addresses, browser types, and browsing patterns.',
        ],
      },
      {
        heading: 'How We Use Your Information',
        paragraphs: [
          'We will use the information we collect for the following purposes:',
          'To contact you about our events and activities.',
          'To improve our website and enhance user experience.',
          'To communicate with you regarding updates, newsletters, and other relevant information.',
        ],
      },
      {
        heading: 'Sharing Your Information',
        paragraphs: [
          'We may share your information with our partners, who may contact you about their products and services. However, we will not sell, trade, or rent your personal information to third parties for marketing purposes.',
        ],
      },
      {
        heading: 'Your Consent',
        paragraphs: [
          'By providing your information to Aeroclub Nitte, you consent to collecting, using, and sharing your information as described in this Privacy Policy.',
        ],
      },
      {
        heading: 'Security',
        paragraphs: [
          'We take reasonable measures to protect the information you provide to us from unauthorized access or disclosure. However, no data transmission over the Internet can be guaranteed to be completely secure, and we cannot ensure or warrant the security of any information you transmit to us.',
        ],
      },
      {
        heading: 'Your Choices',
        paragraphs: [
          'You can opt out of receiving communications from us or our partners. If you wish, please contact us at aeroclub.nmamit@nitte.edu.in',
        ],
      },
      {
        heading: 'Changes to the Privacy Policy',
        paragraphs: [
          'We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.',
        ],
      },
      {
        heading: 'Contact Us',
        paragraphs: [
          'If you have any questions or concerns about our Privacy Policy, please contact us at aeroclub.nmamit@nitte.edu.in.',
          'Thank you for trusting Aeroclub Nitte with your information. We are dedicated to maintaining your privacy and providing a secure and enjoyable online experience.',
        ],
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms and Conditions',
    effectiveDate: '05-07-2025',
    intro: [
      'By using this website or participating in any activity organized by AeroClub Nitte, you agree to the following terms and conditions:',
    ],
    sections: [
      {
        heading: '1. Membership',
        paragraphs: [
          'Membership is open to students of NMAMIT. A one-time fee is applicable and non-transferable.',
        ],
      },
      {
        heading: '2. Participation',
        paragraphs: [
          'Only registered members can avail discounts on workshops. Non-members must pay full workshop fees.',
        ],
      },
      {
        heading: '3. Event Changes',
        paragraphs: [
          'AeroClub reserves the right to change or cancel events due to unavoidable circumstances.',
        ],
      },
      {
        heading: '4. Code of Conduct',
        paragraphs: [
          'Members must behave respectfully during events and follow the guidelines set by the club coordinators.',
        ],
      },
      {
        heading: '5. Liability',
        paragraphs: [
          'AeroClub is not responsible for personal injury, lost property, or any indirect damages during participation in its events.',
        ],
      },
      {
        heading: '6. Governing Law',
        paragraphs: [
          'These terms are governed by college policies and applicable laws of Karnataka, India.',
        ],
      },
    ],
  },
  refund: {
    id: 'refund',
    title: 'Refund & Cancellation Policy',
    effectiveDate: '05-07-2025',
    intro: ['This policy outlines the refund and cancellation policies for AeroClub Nitte.'],
    sections: [
      {
        heading: 'Membership Fee',
        paragraphs: ['The ₹400 membership fee is non-refundable under normal circumstances once paid.'],
      },
      {
        heading: 'Event Fees',
        paragraphs: ['Workshop or event fees are refundable only if the event is canceled by the club.'],
      },
      {
        heading: 'How to Request a Refund',
        paragraphs: [
          'To request a refund (only in valid cases), email us at aeroclub.nmamit@nitte.edu.in within 48 hours of payment with proof of transaction and reason.',
        ],
      },
      {
        heading: 'Cancellation by Participant',
        paragraphs: [
          'If a participant voluntarily cancels their registration, the amount will not be refunded.',
        ],
      },
      {
        heading: 'Cancellation by Club',
        paragraphs: [
          'If an event is canceled by AeroClub, full refunds will be initiated to the registered members.',
        ],
      },
    ],
  },
  shipping: {
    id: 'shipping',
    title: 'Shipping Policy',
    effectiveDate: '05-07-2025',
    sections: [
      {
        paragraphs: [
          'Shipping is not applicable as AeroClub Nitte is a student club and not a commercial business.',
          'We do not deliver physical products. All communication, certificates, and updates will be shared digitally via registered emails or college-approved platforms.',
          'If any physical material (such as workshop kits) is to be distributed, it will be handed over in person at the college campus.',
          'For delivery-related concerns, please contact us at aeroclub.nmamit@nitte.edu.in.',
        ],
      },
      {
        heading: 'Membership Fee',
        paragraphs: [
          '₹400 (One-time Payment)',
          'This fee is valid for the entire duration of your course at NMAMIT.',
          'As a registered member of AeroClub Nitte, you will receive the following benefits:',
        ],
        listItems: [
          {
            text: 'Discounted access to premium workshops such as:',
            subItems: ['RC Workshop', 'Quadcopter Workshop'],
          },
          { text: 'Priority access to registrations for limited-seat events.' },
          { text: 'Eligibility to participate in internal club activities and training programs.' },
        ],
      },
    ],
  },
};
