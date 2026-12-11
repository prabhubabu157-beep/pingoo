// ============================================================
// FAQ — edit questions and answers here. Answers support plain
// text only. Keep answers short and factual.
// ============================================================

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: 'What is PINGOO?',
    answer: 'PINGOO is a technology-driven mobility platform that lets you book autos and cabs through a simple WhatsApp conversation.',
  },
  {
    question: 'How does PINGOO work?',
    answer: 'You start a WhatsApp conversation, share your pickup and destination, receive fare information, confirm your request, and receive relevant ride and driver details when assigned.',
  },
  {
    question: 'How can I book a ride?',
    answer: 'Tap any "Start on WhatsApp" button on this website, or save our official WhatsApp number and send us a message saying you need a ride.',
  },
  {
    question: 'Do I need to download an application?',
    answer: 'No. PINGOO booking works entirely through WhatsApp. A separate PINGOO driver application exists for drivers who join our network.',
  },
  {
    question: 'How do I share my pickup location?',
    answer: 'You can type your pickup point or use WhatsApp\'s built-in location sharing to send your current location in the chat.',
  },
  {
    question: 'How can I know the fare?',
    answer: 'During the booking conversation, PINGOO shares the applicable fare information for your journey before you confirm.',
  },
  {
    question: 'How will I receive driver details?',
    answer: 'Once your ride request is confirmed and a driver is assigned, relevant driver and vehicle information is communicated to you in the WhatsApp chat.',
  },
  {
    question: 'Which cities does PINGOO operate in?',
    answer: 'PINGOO currently operates in Bengaluru, with plans to grow to more cities. See the Operating Locations section for the latest list.',
  },
  {
    question: 'How can I become a PINGOO driver?',
    answer: 'Drivers can join through the separate PINGOO driver application and its onboarding process. See the Driver Network section for details.',
  },
  {
    question: 'How can I contact customer support?',
    answer: 'The fastest way is WhatsApp — send us a message and our team will help you. You can also call or email us using the details in the Contact section.',
  },
];
