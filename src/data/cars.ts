export type Car = {
  id: string;
  brand: "Lexus" | "Mercedes-Benz" | "BMW";
  model: string;
  year: number;
  price: number;
  description: string;
  image: string;
  engine: string;
  horsepower: number;
  torque: string;
  fuelType: "Petrol" | "Diesel" | "Hybrid" | "Electric";
  transmission: "Automatic" | "Manual" | "CVT";
  drivetrain: "AWD" | "RWD" | "FWD";
  fuelEconomy: string;
  topSpeed: string;
  acceleration: string;
  safety: string[];
  interior: string[];
  exterior: string;
  technology: string[];
  warranty: string;
  reviews: { name: string; rating: number; comment: string }[];
};

// Premium automotive photography via Unsplash CDN
export const cars: Car[] = [
  {
    id: "lexus-lc500-2025",
    brand: "Lexus",
    model: "LC 500",
    year: 2025,
    price: 102000,
    description:
      "A grand tourer that fuses sculpted Japanese design with a thunderous naturally-aspirated V8. The LC 500 is built for those who view driving as an art form.",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=80",
    engine: "5.0L V8 Naturally Aspirated",
    horsepower: 471,
    torque: "540 Nm",
    fuelType: "Petrol",
    transmission: "Automatic",
    drivetrain: "RWD",
    fuelEconomy: "11.2 L/100km",
    topSpeed: "270 km/h",
    acceleration: "4.4s",
    safety: ["10 SRS airbags", "Pre-Collision System", "Lane Departure Alert", "Adaptive Cruise Control", "Blind Spot Monitor"],
    interior: ["Hand-stitched leather", "Alcantara headliner", "13-speaker Mark Levinson audio", "Heated & ventilated seats"],
    exterior: "Spindle grille, LED triple-beam headlamps, 21-inch forged alloys, active rear spoiler.",
    technology: ["10.3-inch touchscreen", "Apple CarPlay & Android Auto", "Head-up display", "Wireless charging"],
    warranty: "4 years / 80,000 km comprehensive",
    reviews: [
      { name: "Daniel R.", rating: 5, comment: "Sounds incredible. A true modern classic." },
      { name: "Sarah K.", rating: 5, comment: "Daily-usable yet utterly special." },
    ],
  },
  {
    id: "lexus-rx500h-2026",
    brand: "Lexus",
    model: "RX 500h F Sport",
    year: 2026,
    price: 78500,
    description:
      "A turbocharged hybrid SUV combining luxury craftsmanship with sharp dynamics. The RX 500h is the most powerful RX ever built.",
    image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1600&q=80",
    engine: "2.4L Turbo Hybrid",
    horsepower: 366,
    torque: "550 Nm",
    fuelType: "Hybrid",
    transmission: "Automatic",
    drivetrain: "AWD",
    fuelEconomy: "8.1 L/100km",
    topSpeed: "210 km/h",
    acceleration: "6.2s",
    safety: ["Lexus Safety System+ 3.0", "360° camera", "Adaptive headlights", "Rear cross-traffic brake"],
    interior: ["Semi-aniline leather", "Panoramic roof", "21-speaker Mark Levinson", "Heated rear seats"],
    exterior: "F Sport bodywork, 21-inch alloys, signature L-shaped LED DRLs.",
    technology: ["14-inch infotainment", "Cloud navigation", "Digital key", "Wireless CarPlay"],
    warranty: "4 years / 80,000 km",
    reviews: [
      { name: "Marco T.", rating: 4, comment: "Effortless power and quiet cabin." },
    ],
  },
  {
    id: "mercedes-s580-2025",
    brand: "Mercedes-Benz",
    model: "S 580 4MATIC",
    year: 2025,
    price: 138000,
    description:
      "The benchmark luxury sedan. The S-Class wraps occupants in serenity with rear-axle steering, MBUX Hyperscreen, and limousine-grade comfort.",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=80",
    engine: "4.0L Twin-Turbo V8 + EQ Boost",
    horsepower: 503,
    torque: "700 Nm",
    fuelType: "Petrol",
    transmission: "Automatic",
    drivetrain: "AWD",
    fuelEconomy: "10.5 L/100km",
    topSpeed: "250 km/h",
    acceleration: "4.4s",
    safety: ["Pre-Safe Impulse Side", "Active Distance Assist", "Active Lane Change", "Night View Assist"],
    interior: ["Nappa leather", "Massaging seats with hot stone", "Burmester 4D surround", "Executive rear lounge"],
    exterior: "Long-wheelbase silhouette, illuminated star grille, 20-inch multi-spoke alloys.",
    technology: ["MBUX Hyperscreen", "Augmented reality nav", "Rear-axle steering", "Energizing comfort"],
    warranty: "5 years / 100,000 km",
    reviews: [
      { name: "Helena B.", rating: 5, comment: "Floats over road imperfections." },
      { name: "Jon P.", rating: 5, comment: "The interior is otherworldly." },
    ],
  },
  {
    id: "mercedes-gle450-2024",
    brand: "Mercedes-Benz",
    model: "GLE 450 4MATIC",
    year: 2024,
    price: 92000,
    description:
      "A commanding mid-size luxury SUV with E-Active body control air suspension and seven-seat versatility.",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=1600&q=80",
    engine: "3.0L Inline-6 Turbo + EQ Boost",
    horsepower: 375,
    torque: "500 Nm",
    fuelType: "Petrol",
    transmission: "Automatic",
    drivetrain: "AWD",
    fuelEconomy: "9.4 L/100km",
    topSpeed: "250 km/h",
    acceleration: "5.7s",
    safety: ["Active Brake Assist", "Blind Spot Assist", "Attention Assist", "9 airbags"],
    interior: ["Two 12.3-inch displays", "Heated steering", "64-color ambient lighting", "Optional third row"],
    exterior: "Sport bumpers, AMG-line alloys, panoramic sunroof.",
    technology: ["MBUX voice control", "Wireless charging", "Off-road Engineering pack"],
    warranty: "5 years / 100,000 km",
    reviews: [
      { name: "Aaron L.", rating: 4, comment: "Quiet, capable, and surprisingly quick." },
    ],
  },
  {
    id: "bmw-m5-2025",
    brand: "BMW",
    model: "M5 Competition",
    year: 2025,
    price: 125000,
    description:
      "A super-sedan that hides supercar pace beneath a refined four-door body. The M5 redefines what a daily driver can be.",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    engine: "4.4L Twin-Turbo V8",
    horsepower: 617,
    torque: "750 Nm",
    fuelType: "Petrol",
    transmission: "Automatic",
    drivetrain: "AWD",
    fuelEconomy: "10.8 L/100km",
    topSpeed: "305 km/h",
    acceleration: "3.3s",
    safety: ["Active Driving Assistant Pro", "Parking Assistant Plus", "Frontal Collision Warning"],
    interior: ["Merino leather", "M Carbon bucket seats", "Bowers & Wilkins Diamond audio"],
    exterior: "M-specific aero, quad exhaust, 20-inch forged M wheels, carbon roof.",
    technology: ["Curved iDrive 8 display", "Head-up display", "M Drive Professional", "Drift analyzer"],
    warranty: "3 years unlimited km",
    reviews: [
      { name: "Riley M.", rating: 5, comment: "Otherworldly pace, planted at any speed." },
    ],
  },
  {
    id: "bmw-i7-2025",
    brand: "BMW",
    model: "i7 xDrive60",
    year: 2025,
    price: 145000,
    description:
      "An all-electric flagship that pairs limousine luxury with whisper-quiet performance and a 31-inch Theatre Screen.",
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1600&q=80",
    engine: "Dual Electric Motors, 101.7 kWh battery",
    horsepower: 536,
    torque: "745 Nm",
    fuelType: "Electric",
    transmission: "Automatic",
    drivetrain: "AWD",
    fuelEconomy: "19.6 kWh/100km",
    topSpeed: "240 km/h",
    acceleration: "4.7s",
    safety: ["Driving Assistant Professional", "Highway Assistant hands-free", "Active blind spot detection"],
    interior: ["Cashmere wool option", "Executive Lounge Seating", "Crystal headlights", "31-inch 8K Theatre Screen"],
    exterior: "Illuminated kidney grille, automatic doors, 21-inch aero wheels.",
    technology: ["My Modes ambient scenes", "Digital key Plus", "Air suspension with rear-axle steering"],
    warranty: "3 years unlimited km, 8 years battery",
    reviews: [
      { name: "Priya N.", rating: 5, comment: "Like riding in a private theater." },
    ],
  },
];

export const brands = [
  {
    name: "Lexus" as const,
    tagline: "Experience Amazing",
    description: "Japanese precision and obsessive craftsmanship — Lexus blends serene comfort with daring design.",
    founded: 1989,
    country: "Japan",
    logo: "L",
  },
  {
    name: "Mercedes-Benz" as const,
    tagline: "The Best or Nothing",
    description: "The original luxury automaker — Mercedes-Benz sets the global benchmark for refinement, safety, and innovation.",
    founded: 1926,
    country: "Germany",
    logo: "M",
  },
  {
    name: "BMW" as const,
    tagline: "The Ultimate Driving Machine",
    description: "Driver-focused engineering since 1916 — BMW pairs sharp dynamics with cutting-edge electrification.",
    founded: 1916,
    country: "Germany",
    logo: "B",
  },
];

export const news = [
  {
    id: "lexus-lf-zc-concept",
    title: "Lexus LF-ZC Concept Previews Next-Gen Electric Sedan",
    date: "2026-05-14",
    excerpt: "Lexus unveils a sleek battery-electric concept with 1,000 km of projected range and a redesigned digital cockpit.",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80",
    category: "Lexus",
  },
  {
    id: "amg-gt-coupe-review",
    title: "Mercedes-AMG GT Coupe Returns with 4MATIC+ as Standard",
    date: "2026-04-22",
    excerpt: "The second-generation AMG GT gets all-wheel drive, rear seats, and a 577 hp twin-turbo V8.",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80",
    category: "Mercedes-Benz",
  },
  {
    id: "bmw-neue-klasse",
    title: "BMW Neue Klasse Production Begins — i3 Sedan Leads the Charge",
    date: "2026-06-02",
    excerpt: "BMW's clean-sheet EV platform debuts on the new i3 with up to 800 km of range and 30% faster charging.",
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
    category: "BMW",
  },
  {
    id: "ev-charging-network",
    title: "Premium Brands Unite on European Ultra-Fast Charging Network",
    date: "2026-03-18",
    excerpt: "Lexus, Mercedes-Benz, and BMW announce a shared 400 kW charging alliance spanning 5,000 sites by 2028.",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=80",
    category: "Industry",
  },
];
