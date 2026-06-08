export const imageSet = {
  hero: '/images/foot6.jpeg',
  football: '/images/foot1.jpg',
  cricket: '/images/foot3.jpeg',
  training: '/images/foot2.jpeg',
  lights: '/images/foot4.jpeg',
  tournament: '/images/foot5.jpeg',
}

export const sports = [
  { id: 'football', label: 'Football' },
  { id: 'cricket', label: 'Cricket' },
]

export const timeSlots = [
  '06:00',
  '07:30',
  '16:00',
  '17:30',
  '19:00',
  '20:30',
  '22:00',
]

export const plans = [
  {
    id: 'single',
    title: 'Match Day Slot',
    price: '₹1,800',
    cadence: 'per session',
    summary: 'Book one football or cricket slot for a confirmed date and time.',
    features: ['90 minute turf access', 'Changing room access', 'Water station included'],
  },
  {
    id: 'monthly',
    title: 'Monthly Team Plan',
    price: '₹18,000',
    cadence: 'per month',
    summary: 'Reserve recurring slots across a month for regular team practice.',
    features: ['8 weekday sessions', 'Priority rescheduling', 'Team attendance support'],
  },
  {
    id: 'yearly',
    title: 'Yearly Weekly Plan',
    price: '₹1,60,000',
    cadence: 'per year',
    summary: 'Play once every week at the same time with season-long priority.',
    features: ['52 weekly sessions', 'Tournament entry discount', 'Dedicated admin support'],
  },
]

export const facilities = [
  {
    title: 'FIFA-style turf surface',
    detail: 'High-grip synthetic grass prepared for quick football movement and safe dives.',
  },
  {
    title: 'Floodlit evening play',
    detail: 'Bright lighting for late football and cricket sessions after office hours.',
  },
  {
    title: 'Cricket practice setup',
    detail: 'Bowling-friendly pitch markings, soft boundary zones, and team warm-up space.',
  },
  {
    title: 'Team-ready amenities',
    detail: 'Changing rooms, water points, basic first aid, parking, and spectator seating.',
  },
]

export const tournaments = [
  {
    id: 'friday-5s',
    title: 'Friday 5s Football League',
    date: 'Every Friday',
    prize: '₹25,000 winners purse',
    advance: '₹2,000',
    slots: '12 teams',
    sport: 'Football',
    image: imageSet.football,
  },
  {
    id: 'night-cricket',
    title: 'Night Cricket Bash',
    date: 'Second Saturday',
    prize: 'Trophy + yearly plan discount',
    advance: '₹3,000',
    slots: '8 teams',
    sport: 'Cricket',
    image: imageSet.cricket,
  },
  {
    id: 'corporate-cup',
    title: 'Corporate Turf Cup',
    date: 'Monthly knockout',
    prize: 'Team kits and medals',
    advance: '₹5,000',
    slots: '16 teams',
    sport: 'Football + Cricket',
    image: imageSet.tournament,
  },
]

export const closedTournaments = [
  {
    title: 'Monsoon Football Shield',
    date: 'Closed: August 2025',
    winner: 'North End FC',
    runnerUp: 'Green Strikers',
    score: '3 - 2',
  },
  {
    title: 'Winter Cricket Super 8',
    date: 'Closed: December 2025',
    winner: 'Boundary Crew',
    runnerUp: 'Night Hawks',
    score: 'Won by 18 runs',
  },
  {
    title: 'Founders Turf Cup',
    date: 'Closed: March 2026',
    winner: 'South Side Strikers',
    runnerUp: 'Metro United',
    score: '2 - 1',
  },
]
