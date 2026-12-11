// ============================================================
// PINGOO SITE CONFIGURATION
// Edit company information, links and contact details here.
// ============================================================

export const site = {
  brand: 'PINGOO',
  legalName: 'PINGOO SERVICES PRIVATE LIMITED',
  tagline: 'Ping. Connect. Go.',
  logo: '/pingoo-logo-transparent.png',
  description:
    'PINGOO is a technology-driven mobility platform. Book autos and cabs through a simple WhatsApp conversation.',

  // Official WhatsApp booking number — do not change without owner confirmation.
  whatsappNumber: '91 9187783477',
  phone: '+91 9187783477',

  // Editable placeholders — update when confirmed by PINGOO.
  email: 'info@pingooservices.com',
  website: 'https://pingooservices.com',
  office: 'Chennai, Tamil Nadu, India',
  registeredAddress:
    'No 81/33, Thiyagappachetty Street, Washermanpet, Tondiarpet, Fort St George, Chennai - 600021, Tamil Nadu',
  proprietor: 'Kamal Babu M',

  social: {
    instagram: '#',
    facebook: '#',
    linkedin: '#',
    twitter: '#',
  },

  // Link to the separate PINGOO driver application (placeholder).
  driverAppUrl: '#driver-network',
};

export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const waBooking = waLink('Hi PINGOO! I need a ride.');
export const waDriver = waLink('Hi PINGOO! I want to learn more about the driver network.');
