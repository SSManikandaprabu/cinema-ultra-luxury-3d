import { Movie, CinemaLocation, Snack, PromotionalOffer, AudioTrack, Seat } from '../types';

export const MOCK_MOVIES: Movie[] = [
  {
    id: 'movie-jailer-2',
    title: 'JAILER 2: THE ALAPPARA BEGINS',
    tagline: 'Tiger Muthuvel Pandian returns. Hukum — The reign continues.',
    poster: '/posters/jailer2-poster.jpg',
    backdrop: '/posters/jailer2-backdrop.jpg',
    rating: 9.8,
    votes: '94.6K',
    genre: ['Action', 'Crime', 'Thriller'],
    duration: '2h 54m',
    language: 'Tamil (IMAX Laser • Dolby Atmos)',
    releaseDate: '2026-11-14',
    description: 'Superstar Rajinikanth returns as Tiger Muthuvel Pandian in Nelson Dilipkumar\'s monumental action crime epic. With a thunderous original score by Anirudh Ravichander and earth-shattering action set pieces, the king reclaims his throne in IMAX Dual 4K Laser.',
    availableFormats: ['IMAX', 'Dolby Atmos', '4DX', '2D'],
    cast: ['Superstar Rajinikanth', 'Mohanlal', 'Shiva Rajkumar', 'Ramya Krishnan', 'Mirnaa Menon'],
    director: 'Nelson Dilipkumar',
    trailerUrl: '/video/hukum.mp4',
    featured: true,
    ageRating: 'UA',
  },
  {
    id: 'movie-1',
    title: 'OPPENHEIMER: NOIR CHRONICLES',
    tagline: 'The world will remember this moment forever.',
    poster: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=800&q=80',
    backdrop: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1920&q=80',
    rating: 9.3,
    votes: '42.8K',
    genre: ['Biography', 'Drama', 'History'],
    duration: '3h 00m',
    language: 'English (Original)',
    releaseDate: '2026-10-15',
    description: 'An expansive 70mm cinematic examination of genius, hubris, and the dawn of the atomic era. Shot with custom large-format IMAX cameras and remastered for CINÉMA velvet auditoriums with immersive Dolby Atmos spatial audio.',
    availableFormats: ['IMAX', 'Dolby Atmos', '2D'],
    cast: ['Cillian Murphy', 'Emily Blunt', 'Matt Damon', 'Robert Downey Jr.'],
    director: 'Christopher Nolan',
    trailerUrl: '/video/cinema-trailer.mp4',
    featured: true,
    ageRating: 'UA',
  },
  {
    id: 'movie-2',
    title: 'DUNE: PROPHET OF ARRAKIS',
    tagline: 'Beyond fear, destiny awaits across the sands.',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
    backdrop: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1920&q=80',
    rating: 9.1,
    votes: '38.4K',
    genre: ['Sci-Fi', 'Adventure', 'Drama'],
    duration: '2h 46m',
    language: 'English (Original)',
    releaseDate: '2026-10-20',
    description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.',
    availableFormats: ['IMAX', 'Dolby Atmos'],
    cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson', 'Javier Bardem'],
    director: 'Denis Villeneuve',
    trailerUrl: '/video/dune2-trailer.mp4',
    featured: true,
    ageRating: 'UA',
  },
  {
    id: 'movie-3',
    title: 'INTERSTELLAR: INFINITE VOYAGE',
    tagline: 'Mankind was born on Earth. It was never meant to die here.',
    poster: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    backdrop: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1920&q=80',
    rating: 9.4,
    votes: '68.4K',
    genre: ['Sci-Fi', 'Drama', 'Mystery'],
    duration: '2h 49m',
    language: 'English (Dolby Atmos)',
    releaseDate: '2026-11-05',
    description: 'When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.',
    availableFormats: ['IMAX', 'Dolby Atmos'],
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain', 'Michael Caine'],
    director: 'Christopher Nolan',
    trailerUrl: 'https://www.youtube.com/watch?v=zSWdZVtXT7E',
    featured: true,
    ageRating: 'UA',
  },
  {
    id: 'movie-4',
    title: 'BLADE RUNNER 2049: ECLIPSE',
    tagline: 'The key to the future is finally unearthed.',
    poster: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=800&q=80',
    backdrop: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1920&q=80',
    rating: 8.9,
    votes: '24.1K',
    genre: ['Neo-Noir', 'Sci-Fi', 'Thriller'],
    duration: '2h 44m',
    language: 'English',
    releaseDate: '2026-10-18',
    description: 'Young Blade Runner K discovers a long-buried secret that leads him to track down former Blade Runner Rick Deckard, who has been missing for thirty years. Experience Roger Deakins masterpiece cinematography in 4K Laser.',
    availableFormats: ['IMAX', 'Dolby Atmos', '2D'],
    cast: ['Ryan Gosling', 'Harrison Ford', 'Ana de Armas', 'Sylvia Hoeks'],
    director: 'Denis Villeneuve',
    trailerUrl: 'https://www.youtube.com/watch?v=gCcx85zbxz4',
    ageRating: 'A',
  },
  {
    id: 'movie-5',
    title: 'THE GRAND BUDAPEST: NOCTURNE',
    tagline: 'A luxurious adventure wrapped in velvet and gold.',
    poster: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=800&q=80',
    backdrop: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1920&q=80',
    rating: 8.8,
    votes: '31.5K',
    genre: ['Comedy', 'Drama', 'Adventure'],
    duration: '1h 39m',
    language: 'English',
    releaseDate: '2026-10-25',
    description: 'A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy in the hotel glorious years under an exceptional concierge.',
    availableFormats: ['2D', 'Dolby Atmos'],
    cast: ['Ralph Fiennes', 'Tony Revolori', 'Saoirse Ronan', 'Willem Dafoe'],
    director: 'Wes Anderson',
    trailerUrl: 'https://www.youtube.com/watch?v=1Fg5iWmQjwk',
    ageRating: 'UA',
  },
  {
    id: 'movie-6',
    title: 'INCEPTION: DREAM REALM',
    tagline: 'Your mind is the scene of the crime.',
    poster: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=800&q=80',
    backdrop: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1920&q=80',
    rating: 9.2,
    votes: '55.0K',
    genre: ['Action', 'Sci-Fi', 'Thriller'],
    duration: '2h 28m',
    language: 'English (Original)',
    releaseDate: '2026-11-12',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project and his team to disaster.',
    availableFormats: ['IMAX', 'Dolby Atmos'],
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page', 'Tom Hardy'],
    director: 'Christopher Nolan',
    trailerUrl: 'https://www.youtube.com/watch?v=YoHD9XEInc0',
    comingSoon: true,
    ageRating: 'UA',
  },
  {
    id: 'movie-7',
    title: 'THE BATMAN: GOTHAM SHADOWS',
    tagline: 'Vengeance in the rain.',
    poster: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&w=800&q=80',
    backdrop: 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&w=1920&q=80',
    rating: 8.7,
    votes: '28.3K',
    genre: ['Action', 'Crime', 'Drama'],
    duration: '2h 56m',
    language: 'English',
    releaseDate: '2026-11-20',
    description: 'When a sadistic serial killer begins murdering key political figures in Gotham, the Batman is forced to investigate the city hidden corruption and question his family involvement.',
    availableFormats: ['IMAX', 'Dolby Atmos', '4DX'],
    cast: ['Robert Pattinson', 'Zoë Kravitz', 'Paul Dano', 'Colin Farrell'],
    director: 'Matt Reeves',
    trailerUrl: 'https://www.youtube.com/watch?v=mqqft2x_Aa4',
    comingSoon: true,
    ageRating: 'A',
  },
  {
    id: 'movie-8',
    title: 'PARASITE: IMPERIAL CUT',
    tagline: 'Act like you own the place.',
    poster: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    backdrop: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1920&q=80',
    rating: 9.0,
    votes: '34.7K',
    genre: ['Drama', 'Thriller'],
    duration: '2h 12m',
    language: 'Korean (English Subtitles)',
    releaseDate: '2026-10-30',
    description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan in this Palme d\'Or and multi-Academy Award winning masterpiece.',
    availableFormats: ['2D', 'Dolby Atmos'],
    cast: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong', 'Choi Woo-shik'],
    director: 'Bong Joon Ho',
    trailerUrl: 'https://www.youtube.com/watch?v=5xH0RzeSojI',
    ageRating: 'A',
  },
];

export const MOCK_CINEMAS: CinemaLocation[] = [
  {
    id: 'cinema-palais',
    name: 'CINÉMA The Grand Palais',
    city: 'Mumbai',
    address: 'Colaba Causeway, Near Gateway Promenade, Mumbai 400001',
    distance: '1.2 km away',
    screens: [
      { id: 'palais-scr-1', name: 'Grand IMAX Dual Laser 1', format: 'IMAX', totalSeats: 160, cinemaId: 'cinema-palais' },
      { id: 'palais-scr-2', name: 'Velvet Dolby Atmos Soundstage 2', format: 'Dolby Atmos', totalSeats: 96, cinemaId: 'cinema-palais' },
      { id: 'palais-scr-3', name: 'The Royal VIP Recliner Suite 3', format: '2D', totalSeats: 40, cinemaId: 'cinema-palais' },
    ],
    facilities: ['IMAX Laser 4K', 'Dolby Atmos 128-ch', 'Valet Butler Parking', 'Gourmet Lounge & Bar', 'Heated Velvet Recliners'],
  },
  {
    id: 'cinema-horizon',
    name: 'CINÉMA Royal Horizon',
    city: 'Bandra West',
    address: 'Carter Road Seaface, Bandra West, Mumbai 400050',
    distance: '4.8 km away',
    screens: [
      { id: 'horizon-scr-1', name: 'Dolby Cinema Screen 1', format: 'Dolby Atmos', totalSeats: 96, cinemaId: 'cinema-horizon' },
      { id: 'horizon-scr-2', name: 'Luxe 3D Auditoria 2', format: '3D', totalSeats: 72, cinemaId: 'cinema-horizon' },
      { id: 'horizon-scr-3', name: 'Private Screening Lounge 3', format: '2D', totalSeats: 40, cinemaId: 'cinema-horizon' },
    ],
    facilities: ['Sea-view Champagne Terrace', 'In-Seat Sommelier Service', 'Recliner USB-C Charging', 'Acoustic Wool Architecture'],
  },
  {
    id: 'cinema-sovereign',
    name: 'CINÉMA The Sovereign IMAX',
    city: 'Lower Parel',
    address: 'High Street Phoenix Mills, Senapati Bapat Marg, Mumbai 400013',
    distance: '6.4 km away',
    screens: [
      { id: 'sovereign-scr-1', name: 'Grand IMAX Dual Laser 1', format: 'IMAX', totalSeats: 160, cinemaId: 'cinema-sovereign' },
      { id: 'sovereign-scr-2', name: 'Atmos Premiere Screen 2', format: 'Dolby Atmos', totalSeats: 96, cinemaId: 'cinema-sovereign' },
      { id: 'sovereign-scr-3', name: '4DX Dynamic Motion Suite 3', format: '4DX', totalSeats: 72, cinemaId: 'cinema-sovereign' },
    ],
    facilities: ['70ft Grand IMAX Screen', '4DX Motion Technology', 'Executive Gold Lounge', 'Concierge Seat Service'],
  },
];

export const MOCK_SNACKS: Snack[] = [
  {
    id: 'snack-1',
    name: 'Black Truffle & Parmesan Popcorn',
    category: 'Popcorn',
    description: 'Freshly popped jumbo kernels infused with Italian white truffle oil and aged 24-month Parmigiano-Reggiano.',
    price: 490,
    image: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=400&q=80',
    popular: true,
    isVeg: true,
    calories: '420 kcal',
  },
  {
    id: 'snack-2',
    name: 'Smoked Himalayan Salt & Caramel Popcorn',
    category: 'Popcorn',
    description: 'Crisp golden caramel coating balanced with mineral-rich pink Himalayan rock salt crystals.',
    price: 420,
    image: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?auto=format&fit=crop&w=400&q=80',
    popular: true,
    isVeg: true,
    calories: '490 kcal',
  },
  {
    id: 'snack-3',
    name: 'Spanish Smoked Paprika & Butter Popcorn',
    category: 'Popcorn',
    description: 'Golden churned French butter with warm pimentón dulce oak-smoked paprika.',
    price: 380,
    image: 'https://images.unsplash.com/photo-1585647347384-2593bc35786b?auto=format&fit=crop&w=400&q=80',
    popular: false,
    isVeg: true,
    calories: '390 kcal',
  },
  {
    id: 'snack-4',
    name: 'Sparkling Wild Berry Mocktail',
    category: 'Beverages',
    description: 'Muddled macerated blackcurrants, raspberries, and cold-pressed lime topped with sparkling botanical soda.',
    price: 360,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80',
    popular: true,
    isVeg: true,
    calories: '110 kcal',
  },
  {
    id: 'snack-5',
    name: 'Artisanal Single-Origin Cold Brew',
    category: 'Beverages',
    description: '18-hour steeped Ethiopian Yirgacheffe beans served with vanilla cream float over crystal ice spheres.',
    price: 340,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=400&q=80',
    popular: false,
    isVeg: true,
    calories: '45 kcal',
  },
  {
    id: 'snack-6',
    name: 'Yuzu Ginger Fizz & Gold Leaf',
    category: 'Beverages',
    description: 'Japanese yuzu citrus, crushed organic ginger root, organic agave nectar, dusted with edible 24k gold leaf.',
    price: 420,
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=400&q=80',
    popular: true,
    isVeg: true,
    calories: '95 kcal',
  },
  {
    id: 'snack-7',
    name: 'The Sovereign VIP Velvet Platter',
    category: 'Combos',
    description: 'Large Truffle Popcorn + Two Craft Beverages + Artisanal Belgian Pralines duo in luxury velvet box.',
    price: 1190,
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=400&q=80',
    popular: true,
    isVeg: true,
    calories: '860 kcal',
  },
  {
    id: 'snack-8',
    name: 'Gourmet Artisanal Nachos & Aged Queso',
    category: 'Combos',
    description: 'Stone-ground blue and yellow corn crisps with smoked jalapeño cheese, guacamole, and charred tomato salsa.',
    price: 520,
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=400&q=80',
    popular: true,
    isVeg: true,
    calories: '610 kcal',
  },
  {
    id: 'snack-9',
    name: 'Brioche Slider Duo (Gourmet Paneer)',
    category: 'Combos',
    description: 'Spiced tandoori marinated cottage cheese patties on toasted brioche with mint emulsion and caramelized onions.',
    price: 590,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80',
    popular: false,
    isVeg: true,
    calories: '540 kcal',
  },
  {
    id: 'snack-10',
    name: '70% Valrhona Dark Chocolate Ganache Tart',
    category: 'Desserts',
    description: 'Silky French single-plantation chocolate in almond butter crust finished with sea salt crystals.',
    price: 440,
    image: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&w=400&q=80',
    popular: true,
    isVeg: true,
    calories: '380 kcal',
  },
  {
    id: 'snack-11',
    name: 'Parisian Pistachio & Gold Macaron Box (4 pcs)',
    category: 'Desserts',
    description: 'Crisp almond shells layered with Sicilian Bronte pistachio buttercream and gold flakes.',
    price: 490,
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=400&q=80',
    popular: false,
    isVeg: true,
    calories: '320 kcal',
  },
  {
    id: 'snack-12',
    name: 'Tahitian Vanilla Bean Gelato Sundae',
    category: 'Desserts',
    description: 'Rich churned gelato crowned with warm bourbon fudge sauce and candied hazelnuts.',
    price: 390,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=400&q=80',
    popular: false,
    isVeg: true,
    calories: '310 kcal',
  },
  {
    id: 'snack-13',
    name: 'Tandoori Paneer Tikka Puff Pastry',
    category: 'Indian Gourmet',
    description: 'Flaky golden French puff pastry stuffed with clay-oven smoked paneer, spiced bell peppers, and fresh mint chutney.',
    price: 280,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80',
    popular: true,
    isVeg: true,
    calories: '340 kcal',
  },
  {
    id: 'snack-14',
    name: 'Desi Masala Nachos Grande & Makhani Fondue',
    category: 'Indian Gourmet',
    description: 'Crisp stone-ground nachos seasoned with peri-peri chaat masala, served with rich warm makhani cheese dip & salsa.',
    price: 460,
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=400&q=80',
    popular: true,
    isVeg: true,
    calories: '580 kcal',
  },
  {
    id: 'snack-15',
    name: 'Spiced Sweet Corn & Cheddar Puff',
    category: 'Indian Gourmet',
    description: 'Buttery multi-layered puff pastry pocket loaded with sweet golden corn, melted aged cheddar, and chopped green chilies.',
    price: 260,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=400&q=80',
    popular: true,
    isVeg: true,
    calories: '310 kcal',
  },
  {
    id: 'snack-16',
    name: 'Samosa Chaat Royale with Mint Chutney',
    category: 'Indian Gourmet',
    description: 'Two golden Punjabi potato samosas crushed over slow-cooked spiced chole, topped with sev, pomegranate, and saunth.',
    price: 360,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80',
    popular: true,
    isVeg: true,
    calories: '480 kcal',
  },
  {
    id: 'snack-17',
    name: 'Royal Saffron Masala Chai Flask',
    category: 'Beverages',
    description: 'Steaming thermos of hand-pounded cardamom, crushed ginger, and Kashmiri saffron-infused whole milk tea with 2 biscotti.',
    price: 290,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=400&q=80',
    popular: true,
    isVeg: true,
    calories: '180 kcal',
  },
];

export const MOCK_OFFERS: PromotionalOffer[] = [
  {
    id: 'offer-1',
    code: 'VELVETVIP',
    title: 'Velvet Premiere Experience',
    description: 'Flat 20% off on all Recliner and Royal Box seats on weekdays.',
    discountPercent: 20,
    maxDiscount: 400,
    validTill: '2026-12-31',
    terms: 'Valid on bookings of 2 or more seats. Applicable on Recliner categories.',
  },
  {
    id: 'offer-2',
    code: 'IMAXFIRST',
    title: 'IMAX Laser Launch Privilege',
    description: 'Enjoy ₹250 instant savings on any IMAX screening with concessions.',
    discountPercent: 15,
    maxDiscount: 250,
    validTill: '2026-11-30',
    terms: 'Valid once per customer on IMAX format bookings.',
  },
  {
    id: 'offer-3',
    code: 'ROYALGOLD',
    title: 'Royal Gold Connoisseur',
    description: 'Complimentary gourmet combo savings of 25% on total cart value.',
    discountPercent: 25,
    maxDiscount: 500,
    validTill: '2026-12-15',
    terms: 'Minimum cart value ₹1,500 required.',
  },
  {
    id: 'offer-4',
    code: 'NIGHTOWL',
    title: 'Midnight Screening Special',
    description: 'Flat ₹150 off on post-10:00 PM shows with free popcorn upgrade.',
    discountPercent: 10,
    maxDiscount: 150,
    validTill: '2026-12-31',
    terms: 'Applicable on shows starting after 22:00.',
  },
  {
    id: 'offer-5',
    code: 'NOIRPASS',
    title: 'Cinematic Noir Season Pass',
    description: 'Flat ₹300 off on any weekend evening reservation.',
    discountPercent: 18,
    maxDiscount: 300,
    validTill: '2026-11-25',
    terms: 'Valid for Friday, Saturday and Sunday evening showtimes.',
  },
];

export const MOCK_AUDIO_TRACKS: AudioTrack[] = [
  {
    id: 'track-1',
    title: 'Grand Velvet Overture',
    artist: 'CINÉMA Philharmonic Ensemble',
    src: '/audio/cinematic-intro.mp3',
    duration: 184,
  },
  {
    id: 'track-2',
    title: 'Velvet Dream',
    artist: 'The London Noir Chamber',
    src: '/audio/velvet-dream.mp3',
    duration: 215,
  },
  {
    id: 'track-3',
    title: 'Midnight Orchestra',
    artist: 'Prague Cinematic Symphony',
    src: '/audio/midnight-orchestra.mp3',
    duration: 198,
  },
  {
    id: 'track-4',
    title: 'Golden Moments',
    artist: 'Aethelgard Cello & Piano Duo',
    src: '/audio/golden-moments.mp3',
    duration: 172,
  },
  {
    id: 'track-5',
    title: 'Final Act Crescendo',
    artist: 'CINÉMA Master Orchestra',
    src: '/audio/final-act.mp3',
    duration: 240,
  },
];

export interface ScreenStructure {
  screenType: 'IMAX' | 'Dolby Atmos' | 'VIP Recliner' | '4DX';
  rows: string[];
  seatsPerRow: number;
  aisleGaps: number[];
  rowCategories: Record<string, { category: 'Standard' | 'Premium' | 'Recliner'; price: number }>;
  tierRise: number;
  rowDepth: number;
  totalCapacity: number;
  description: string;
}

export function getScreenStructure(screenId: string): ScreenStructure {
  if (screenId.includes('scr-3') || screenId.includes('recliner') || screenId.includes('private')) {
    // 40 seats, 4 rows (A-D), 10 seats per row in pairs
    return {
      screenType: 'VIP Recliner',
      rows: ['A', 'B', 'C', 'D'],
      seatsPerRow: 10,
      aisleGaps: [2, 4, 6, 8],
      rowCategories: {
        A: { category: 'Premium', price: 950 },
        B: { category: 'Recliner', price: 1250 },
        C: { category: 'Recliner', price: 1350 },
        D: { category: 'Recliner', price: 1450 },
      },
      tierRise: 0.48,
      rowDepth: 2.35,
      totalCapacity: 40,
      description: 'Intimate VIP club with motorized heated recliners & personal sommelier tables',
    };
  } else if (screenId.includes('scr-2') || screenId.includes('atmos')) {
    // 96 seats, 8 rows (A-H), 12 seats per row
    return {
      screenType: 'Dolby Atmos',
      rows: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
      seatsPerRow: 12,
      aisleGaps: [3, 9],
      rowCategories: {
        A: { category: 'Standard', price: 420 },
        B: { category: 'Standard', price: 420 },
        C: { category: 'Standard', price: 420 },
        D: { category: 'Premium', price: 620 },
        E: { category: 'Premium', price: 620 },
        F: { category: 'Premium', price: 620 },
        G: { category: 'Recliner', price: 890 },
        H: { category: 'Recliner', price: 890 },
      },
      tierRise: 0.38,
      rowDepth: 1.95,
      totalCapacity: 96,
      description: 'Dolby Cinema soundstage with 128-channel spatial audio & 2.39:1 scope screen',
    };
  } else if (screenId.includes('4dx') || screenId.includes('3d')) {
    // 72 seats, 6 rows (A-F), 12 seats per row
    return {
      screenType: '4DX',
      rows: ['A', 'B', 'C', 'D', 'E', 'F'],
      seatsPerRow: 12,
      aisleGaps: [4, 8],
      rowCategories: {
        A: { category: 'Standard', price: 550 },
        B: { category: 'Standard', price: 550 },
        C: { category: 'Premium', price: 750 },
        D: { category: 'Premium', price: 750 },
        E: { category: 'Premium', price: 750 },
        F: { category: 'Recliner', price: 980 },
      },
      tierRise: 0.46,
      rowDepth: 2.05,
      totalCapacity: 72,
      description: 'Synchronized motion pitch/roll seating with wind, fog & rain atmospheric effects',
    };
  } else {
    // Default: IMAX Dual Laser Grand Auditorium (160 seats, 10 rows A-K)
    return {
      screenType: 'IMAX',
      rows: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K'],
      seatsPerRow: 16,
      aisleGaps: [8],
      rowCategories: {
        A: { category: 'Standard', price: 480 },
        B: { category: 'Standard', price: 480 },
        C: { category: 'Standard', price: 480 },
        D: { category: 'Premium', price: 680 },
        E: { category: 'Premium', price: 680 },
        F: { category: 'Premium', price: 680 },
        G: { category: 'Premium', price: 680 },
        H: { category: 'Recliner', price: 980 },
        J: { category: 'Recliner', price: 980 },
        K: { category: 'Recliner', price: 980 },
      },
      tierRise: 0.44,
      rowDepth: 1.85,
      totalCapacity: 160,
      description: 'Towering 70ft curved IMAX screen with steep stadium rake & 4K laser projection',
    };
  }
}

// Helper to generate seat map with standard, premium and recliner rows dynamically configured
export function generateAuditoriumSeats(screenId: string, showtimeId?: string): Seat[] {
  const structure = getScreenStructure(screenId);
  const { rows, seatsPerRow, aisleGaps, rowCategories, tierRise, rowDepth } = structure;
  const seats: Seat[] = [];

  const seed = `${screenId}-${showtimeId || 'default'}`;
  const hash = seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

  rows.forEach((row, rowIndex) => {
    const rowConfig = rowCategories[row] || { category: 'Standard', price: 450 };

    for (let num = 1; num <= seatsPerRow; num++) {
      const seatId = `${row}${num}`;

      let extraAisleShift = 0;
      aisleGaps.forEach((gapIdx) => {
        if (num > gapIdx) {
          extraAisleShift += 1.1;
        }
      });

      const baseWidth = (seatsPerRow - 1) * 1.15;
      const centeredX = (num - 1) * 1.15 - baseWidth / 2 + extraAisleShift - (aisleGaps.length * 1.1) / 2;

      const zPos = -7.5 + rowIndex * rowDepth;
      const yPos = 0.2 + rowIndex * tierRise;

      const pseudoRandom = Math.sin(hash + rowIndex * 17 + num * 31);
      const isBooked = pseudoRandom > 0.46 && rowIndex > 0 && rowIndex < rows.length;

      seats.push({
        id: seatId,
        row,
        number: num,
        category: rowConfig.category,
        price: rowConfig.price,
        status: isBooked ? 'booked' : 'available',
        position3D: [centeredX, yPos, zPos],
      });
    }
  });

  return seats;
}

// Generate showtimes dynamically for a given movie and date with different screen structures
export function getShowtimesForMovieAndDate(movieId: string, cinemaId: string, dateStr: string) {
  const cinema = MOCK_CINEMAS.find((c) => c.id === cinemaId) || MOCK_CINEMAS[0];
  const screens = cinema.screens;

  const periods = [
    { time: '10:30 AM', period: 'Morning' as const, screenIndex: 1, basePrice: 420 },
    { time: '02:15 PM', period: 'Afternoon' as const, screenIndex: 2, basePrice: 540 },
    { time: '06:45 PM', period: 'Evening' as const, screenIndex: 0, basePrice: 720 },
    { time: '10:15 PM', period: 'Night' as const, screenIndex: 2, basePrice: 650 },
  ];

  return periods.map((p, idx) => {
    const screen = screens[p.screenIndex % screens.length];
    const structure = getScreenStructure(screen.id);

    return {
      id: `st-${movieId}-${cinemaId}-${dateStr}-${idx}`,
      movieId,
      cinemaId,
      screenId: screen.id,
      screenName: screen.name,
      date: dateStr,
      startTime: p.time,
      period: p.period,
      format: screen.format,
      basePrice: p.basePrice,
      availableSeatsCount: Math.round(structure.totalCapacity * 0.62) + ((idx * 3) % 9),
    };
  });
}
