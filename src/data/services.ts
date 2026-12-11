// ============================================================
// SERVICES — edit availability, names, descriptions and images.
// status: 'available' | 'upcoming'  (only advertise what is real)
// ============================================================

export type ServiceStatus = 'available' | 'upcoming';

export interface Service {
  title: string;
  desc: string;
  status: ServiceStatus;
  image: string;
}

export const services: Service[] = [
  {
    title: 'Auto Rickshaw',
    desc: 'Convenient transportation for everyday city journeys.',
    status: 'available',
    image:
      'https://images.pexels.com/photos/67183/pexels-photo-67183.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Cab Services',
    desc: 'Comfortable transportation for personal and professional travel.',
    status: 'available',
    image:
      'https://images.pexels.com/photos/5834939/pexels-photo-5834939.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'City Travel',
    desc: 'Mobility solutions for everyday urban journeys.',
    status: 'available',
    image:
      'https://images.pexels.com/photos/12280608/pexels-photo-12280608.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Airport Transfers',
    desc: 'Transportation to and from airports, where available.',
    status: 'upcoming',
    image:
      'https://images.pexels.com/photos/6726195/pexels-photo-6726195.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Outstation Travel',
    desc: 'Long-distance travel options, subject to service availability.',
    status: 'upcoming',
    image:
      'https://images.pexels.com/photos/1879323/pexels-photo-1879323.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Corporate Mobility',
    desc: 'Mobility solutions for business and organisational requirements.',
    status: 'upcoming',
    image:
      'https://images.pexels.com/photos/3888029/pexels-photo-3888029.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];
