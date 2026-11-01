export interface CinemaTrack {
  id: string;
  channelNumber: number;
  title: string;
  movie: string;
  artist: string;
  category: 'Tamil Song' | 'Hollywood IMAX';
  badge: string;
  year: string;
  src: string;
  watermark: string;
  subWatermark: string;
}

export const CINEMA_TRACKS: CinemaTrack[] = [
  {
    id: 'hukum',
    channelNumber: 1,
    title: 'Hukum — The Alappara Reign',
    movie: 'JAILER 2',
    artist: 'Superstar Rajinikanth • Anirudh Ravichander',
    category: 'Tamil Song',
    badge: 'THALAIVAR ANTHEM',
    year: '2026',
    src: '/video/hukum.mp4',
    watermark: 'JAILER 2 • HUKUM (SUPERSTAR RAJINIKANTH • ANIRUDH)',
    subWatermark: 'IMAX® LIVE 4K LASER • 1.43:1',
  },
  {
    id: 'kannae-kanmaniye',
    channelNumber: 2,
    title: 'Kannae Kanmaniye',
    movie: 'TERE ISHK MEIN',
    artist: 'Dhanush • Kriti Sanon • A. R. Rahman',
    category: 'Tamil Song',
    badge: '2026 A.R. RAHMAN HIT',
    year: '2026',
    src: '/video/kannae-kanmaniye.mp4',
    watermark: 'KANNAE KANMANIYE • DHANUSH • A. R. RAHMAN',
    subWatermark: 'IMAX® 4K REMASTER • DOLBY ATMOS',
  },
  {
    id: 'manasilaayo',
    channelNumber: 3,
    title: 'Manasilaayo',
    movie: 'VETTAIYAN',
    artist: 'Superstar Rajinikanth • Manju Warrier • Anirudh',
    category: 'Tamil Song',
    badge: 'VIRAL 2026 CHARTBUSTER',
    year: '2025 / 2026',
    src: '/video/manasilaayo.mp4',
    watermark: 'VETTAIYAN • MANASILAAYO (RAJINIKANTH • ANIRUDH)',
    subWatermark: 'IMAX® LIVE DUAL LASER • 1.43:1',
  },
  {
    id: 'hey-minnale',
    channelNumber: 4,
    title: 'Hey Minnale',
    movie: 'AMARAN',
    artist: 'Sivakarthikeyan • Sai Pallavi • GV Prakash Kumar',
    category: 'Tamil Song',
    badge: 'MEGA BLOCKBUSTER',
    year: '2025 / 2026',
    src: '/video/hey-minnale.mp4',
    watermark: 'AMARAN • HEY MINNALE (SIVAKARTHIKEYAN • GV PRAKASH)',
    subWatermark: 'DOLBY CINEMA 4K • 2.39:1 SCOPE',
  },
  {
    id: 'coolie-disco',
    channelNumber: 5,
    title: 'D.I.S.C.O (Title Teaser)',
    movie: 'COOLIE',
    artist: 'Superstar Rajinikanth • Lokesh Kanagaraj • Anirudh',
    category: 'Tamil Song',
    badge: '2026 MONSTER HIT',
    year: '2026',
    src: '/video/coolie-disco.mp4',
    watermark: 'COOLIE • D.I.S.C.O (RAJINIKANTH • LOKESH • ANIRUDH)',
    subWatermark: 'IMAX® DUAL LASER 4K • 1.43:1',
  },
  {
    id: 'naa-ready',
    channelNumber: 6,
    title: 'Naa Ready',
    movie: 'LEO',
    artist: 'Thalapathy Vijay • Anirudh Ravichander',
    category: 'Tamil Song',
    badge: 'THALAPATHY ANTHEM',
    year: '2024 / 2026',
    src: '/video/tamil-song.mp4',
    watermark: 'LEO • NAA READY (THALAPATHY VIJAY • ANIRUDH)',
    subWatermark: 'IMAX® LIVE 4K LASER • 1.43:1',
  },
  {
    id: 'oppenheimer',
    channelNumber: 7,
    title: 'Oppenheimer (Official Trailer)',
    movie: 'OPPENHEIMER',
    artist: 'Christopher Nolan • Cillian Murphy',
    category: 'Hollywood IMAX',
    badge: 'IMAX 70MM FILM',
    year: '2023 / 2026',
    src: '/video/cinema-trailer.mp4',
    watermark: 'OPPENHEIMER • 70MM SPECIAL ENGAGEMENT',
    subWatermark: 'IMAX® DUAL 4K LASER • 1.43:1',
  },
  {
    id: 'dune-2',
    channelNumber: 8,
    title: 'Dune: Part Two (Official Trailer)',
    movie: 'DUNE: PART TWO',
    artist: 'Denis Villeneuve • Timothée Chalamet & Zendaya',
    category: 'Hollywood IMAX',
    badge: 'IMAX SCI-FI SPECTACLE',
    year: '2024 / 2026',
    src: '/video/dune2-trailer.mp4',
    watermark: 'DUNE: PART TWO • DIRECTED BY DENIS VILLENEUVE',
    subWatermark: 'FILMED FOR IMAX® • 1.90:1 EXPANDED RATIO',
  },
];
