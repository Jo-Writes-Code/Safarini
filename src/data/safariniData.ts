export const IMAGES = {
  fuelBodas: 'https://d64gsuwffb70l.cloudfront.net/6990875cef39b8d9c553f5e5_1771079646751_0bb11f15.jpeg',
  electricMotorcycle: 'https://d64gsuwffb70l.cloudfront.net/6990875cef39b8d9c553f5e5_1771079681785_183f09b0.jpeg',
  electricCar: 'https://d64gsuwffb70l.cloudfront.net/6990875cef39b8d9c553f5e5_1771079696503_c3672f10.jpeg',
  logo: 'https://d64gsuwffb70l.cloudfront.net/6990875cef39b8d9c553f5e5_1771079776867_bd99f9a3.png',
  electricBajaj: 'https://d64gsuwffb70l.cloudfront.net/6990875cef39b8d9c553f5e5_1771080130222_af7f9d64.jpeg',
};

export interface Vehicle {
  id: string;
  name: string;
  type: 'electric' | 'fuel';
  category: 'motorcycle' | 'car' | 'bajaj';
  image: string;
  description: string;
  basePrice: number; // in TZS
  pricePerKm: number;
  capacity: number;
  eta: string;
  features: string[];
  boltPrice: number;
  uberPrice: number;
}

export const vehicles: Vehicle[] = [
  {
    id: 'e-motorcycle',
    name: 'E-Piki Piki',
    type: 'electric',
    category: 'motorcycle',
    image: IMAGES.electricMotorcycle,
    description: 'Fast & eco-friendly electric motorcycle for quick city rides',
    basePrice: 1500,
    pricePerKm: 400,
    capacity: 1,
    eta: '3-5 min',
    features: ['Zero Emissions', 'Fast Pickup', 'Affordable', 'City Routes'],
    boltPrice: 2000,
    uberPrice: 2200,
  },
  {
    id: 'e-car',
    name: 'E-Gari',
    type: 'electric',
    category: 'car',
    image: IMAGES.electricCar,
    description: 'Comfortable electric car with AC for a premium ride experience',
    basePrice: 3500,
    pricePerKm: 800,
    capacity: 4,
    eta: '5-8 min',
    features: ['Air Conditioned', 'Comfortable', 'Zero Emissions', 'Premium'],
    boltPrice: 4500,
    uberPrice: 5000,
  },
  {
    id: 'e-bajaj',
    name: 'E-Bajaj',
    type: 'electric',
    category: 'bajaj',
    image: IMAGES.electricBajaj,
    description: 'Electric three-wheeler perfect for short to medium trips',
    basePrice: 2000,
    pricePerKm: 500,
    capacity: 3,
    eta: '4-7 min',
    features: ['Spacious', 'Eco-Friendly', 'Budget Friendly', 'Family Rides'],
    boltPrice: 2800,
    uberPrice: 3000,
  },
  {
    id: 'fuel-boda',
    name: 'Boda Boda',
    type: 'fuel',
    category: 'motorcycle',
    image: IMAGES.fuelBodas,
    description: 'Traditional fuel motorcycle for areas with limited charging',
    basePrice: 1800,
    pricePerKm: 450,
    capacity: 1,
    eta: '2-4 min',
    features: ['Wide Coverage', 'Fast', 'Available Everywhere', 'Reliable'],
    boltPrice: 2200,
    uberPrice: 2500,
  },
];

export interface DeliveryOption {
  id: string;
  name: string;
  icon: string;
  description: string;
  basePrice: number;
  pricePerKm: number;
  maxWeight: string;
  eta: string;
}

export const deliveryOptions: DeliveryOption[] = [
  {
    id: 'food',
    name: 'Food Delivery',
    icon: 'utensils',
    description: 'Hot meals delivered fresh from your favorite restaurants',
    basePrice: 2000,
    pricePerKm: 300,
    maxWeight: '10 kg',
    eta: '20-35 min',
  },
  {
    id: 'package-small',
    name: 'Small Package',
    icon: 'package',
    description: 'Documents, small boxes, and lightweight items',
    basePrice: 2500,
    pricePerKm: 350,
    maxWeight: '5 kg',
    eta: '30-45 min',
  },
  {
    id: 'package-medium',
    name: 'Medium Package',
    icon: 'box',
    description: 'Medium-sized packages and shopping bags',
    basePrice: 4000,
    pricePerKm: 500,
    maxWeight: '20 kg',
    eta: '35-50 min',
  },
  {
    id: 'package-large',
    name: 'Large Package',
    icon: 'truck',
    description: 'Large items requiring car delivery',
    basePrice: 8000,
    pricePerKm: 800,
    maxWeight: '50 kg',
    eta: '45-60 min',
  },
];

export const popularLocations = [
  { name: 'Mlimani City Mall', coords: '-6.7724, 39.2083' },
  { name: 'Kariakoo Market', coords: '-6.8235, 39.2695' },
  { name: 'Julius Nyerere International Airport', coords: '-6.8781, 39.2026' },
  { name: 'Coco Beach', coords: '-6.7556, 39.2969' },
  { name: 'University of Dar es Salaam', coords: '-6.7805, 39.2088' },
  { name: 'Muhimbili Hospital', coords: '-6.8024, 39.2597' },
  { name: 'Slipway Shopping Centre', coords: '-6.7473, 39.2759' },
  { name: 'Posta (Central Post Office)', coords: '-6.8160, 39.2887' },
  { name: 'Mwenge Bus Stand', coords: '-6.7670, 39.2260' },
  { name: 'Ubungo Bus Terminal', coords: '-6.7912, 39.2147' },
  { name: 'Mikocheni', coords: '-6.7650, 39.2550' },
  { name: 'Masaki Peninsula', coords: '-6.7450, 39.2850' },
];

export const riderGuidelines = [
  {
    title: 'Safety First',
    items: [
      'Always wear a helmet when riding motorcycles or bajajs',
      'Fasten your seatbelt in electric cars',
      'Keep your belongings secure during the ride',
      'Share your trip details with a trusted contact',
    ],
  },
  {
    title: 'Ride Etiquette',
    items: [
      'Be ready at the pickup point when your driver arrives',
      'Treat your driver with respect and courtesy',
      'Do not eat or smoke inside the vehicle',
      'Keep the vehicle clean during your ride',
    ],
  },
  {
    title: 'Payment & Pricing',
    items: [
      'All prices are shown upfront before booking',
      'Pay through the app or cash — your choice',
      'Tips are optional but appreciated',
      'Report any pricing discrepancies within 24 hours',
    ],
  },
  {
    title: 'Cancellation Policy',
    items: [
      'Free cancellation within 2 minutes of booking',
      'TZS 500 fee after driver is en route',
      'No charge if driver takes more than 10 minutes',
      'Repeated cancellations may affect your account',
    ],
  },
];

export const driverGuidelines = [
  {
    title: 'Vehicle Requirements',
    items: [
      'Electric vehicles must have minimum 30% battery before accepting rides',
      'All vehicles must pass SAFARINI safety inspection every 3 months',
      'Keep your vehicle clean inside and outside at all times',
      'Display your SAFARINI driver ID visibly in the vehicle',
    ],
  },
  {
    title: 'Driver Conduct',
    items: [
      'Greet every passenger with a friendly welcome',
      'Follow the GPS route unless passenger requests otherwise',
      'No phone usage while driving — use hands-free only',
      'Maintain professional appearance and behavior',
    ],
  },
  {
    title: 'Earnings & Commission',
    items: [
      'SAFARINI takes only 12% commission (vs 25% at competitors)',
      'Weekly payouts every Friday to your M-Pesa or bank account',
      'Bonus incentives during peak hours (6-9 AM, 5-8 PM)',
      'Referral bonus of TZS 50,000 for each new driver you bring',
    ],
  },
  {
    title: 'Safety Protocols',
    items: [
      'Emergency button available in the driver app at all times',
      'Report any incidents immediately through the app',
      'Carry a first aid kit in your vehicle',
      'Follow all traffic laws — violations may result in deactivation',
    ],
  },
];

export const driverStats = {
  todayEarnings: 45000,
  todayTrips: 8,
  weekEarnings: 285000,
  weekTrips: 52,
  rating: 4.8,
  completionRate: 96,
  onlineHours: 6.5,
  acceptanceRate: 92,
};

export const recentRides = [
  { id: 1, from: 'Mlimani City', to: 'Kariakoo', amount: 4500, time: '14:20', status: 'completed' },
  { id: 2, from: 'Mikocheni', to: 'Masaki', amount: 3200, time: '13:45', status: 'completed' },
  { id: 3, from: 'Ubungo', to: 'Posta', amount: 5800, time: '12:30', status: 'completed' },
  { id: 4, from: 'Mwenge', to: 'Coco Beach', amount: 6200, time: '11:15', status: 'completed' },
  { id: 5, from: 'JNIA Airport', to: 'Slipway', amount: 15000, time: '09:40', status: 'completed' },
];
