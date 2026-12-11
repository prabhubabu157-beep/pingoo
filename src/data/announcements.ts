// ============================================================
// ANNOUNCEMENTS / LATEST UPDATES
// ------------------------------------------------------------
// HOW TO ADD A NEW ANNOUNCEMENT:
// 1. Copy an example object below and paste it at the TOP of
//    the `announcements` array (newest first).
// 2. Update: id, title, date (YYYY-MM-DD), category, excerpt,
//    content (plain text, paragraphs separated by blank lines),
//    and optionally image (a URL).
// 3. Set status: 'published' to show it on the website, or
//    'draft' to keep it hidden while you prepare it.
// 4. Save. The website updates automatically.
// ============================================================

export type AnnouncementCategory =
  | 'Announcement'
  | 'City Launch'
  | 'Service Launch'
  | 'Technology'
  | 'Driver Network'
  | 'Partnership'
  | 'Notice'
  | 'Promotion';

export interface Announcement {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  category: AnnouncementCategory;
  excerpt: string;
  content: string;
  image?: string;
  status: 'published' | 'draft';
}

export const announcements: Announcement[] = [
  {
    id: 'pingoo-launch',
    title: 'PINGOO is now booking rides in Bengaluru',
    date: '2026-11-01',
    category: 'City Launch',
    excerpt:
      'PINGOO has begun connecting riders and drivers in Bengaluru through WhatsApp-based booking.',
    content:
      'PINGOO is now live in Bengaluru. Riders can book autos and cabs by starting a simple WhatsApp conversation — share your pickup and destination, receive fare information, and confirm your ride.\n\nWe are starting with a focused service area and will expand as our driver network grows. Follow this page for city launches and service updates.',
    image:
      'https://images.pexels.com/photos/14845309/pexels-photo-14845309.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    status: 'published',
  },
  {
    id: 'whatsapp-booking-explained',
    title: 'How WhatsApp booking works, explained',
    date: '2026-11-10',
    category: 'Announcement',
    excerpt:
      'A quick walkthrough of the PINGOO booking conversation — from your first ping to ride details.',
    content:
      'Booking with PINGOO is a conversation, not a form. You send a message, share where you are and where you want to go, and receive applicable fare information in the chat.\n\nAfter you confirm, you receive relevant booking confirmation and driver details when a driver is assigned. Everything stays in one WhatsApp thread you can always revisit.',
    status: 'published',
  },
  {
    id: 'driver-network-update',
    title: 'Driver network onboarding continues',
    date: '2026-11-20',
    category: 'Driver Network',
    excerpt:
      'Drivers across Bengaluru are joining the PINGOO network through the dedicated driver application.',
    content:
      'The PINGOO driver application onboarding process continues as we grow our network in Bengaluru. Drivers interested in joining can explore the driver application and its onboarding steps.\n\nWe will share driver network updates on this page as the network expands.',
    status: 'published',
  },
];

export const publishedAnnouncements = announcements.filter(
  (a) => a.status === 'published'
);

export const categories: AnnouncementCategory[] = [
  'Announcement',
  'City Launch',
  'Service Launch',
  'Technology',
  'Driver Network',
  'Partnership',
  'Notice',
  'Promotion',
];
