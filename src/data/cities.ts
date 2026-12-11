// ============================================================
// CITIES — edit operating and upcoming cities here.
// Only list cities where PINGOO actually operates.
// ============================================================

export interface City {
  name: string;
  desc: string;
  status: 'operating' | 'upcoming';
  image?: string;
}

export const cities: City[] = [
  {
    name: 'Chennai',
    desc: 'Our home city. Book autos and cabs across Chennai through WhatsApp.',
    status: 'operating',
    image:
      'https://images.pexels.com/photos/14845309/pexels-photo-14845309.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Mysuru',
    desc: 'Coming soon. PINGOO is preparing to launch in Mysuru.',
    status: 'upcoming',
    image:
      'https://images.pexels.com/photos/34962788/pexels-photo-34962788.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Mumbai',
    desc: 'Planned expansion. Stay tuned for launch announcements.',
    status: 'upcoming',
    image:
      'https://images.pexels.com/photos/5414582/pexels-photo-5414582.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Delhi',
    desc: 'Planned expansion. Stay tuned for launch announcements.',
    status: 'upcoming',
    image:
      'https://images.pexels.com/photos/28678222/pexels-photo-28678222.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];
