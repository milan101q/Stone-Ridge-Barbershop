
import { Service } from './types';

export const BUSINESS_INFO = {
  name: "Stone Ridge Barber Shop",
  branch: "Aldie",
  address: "42020 Village Center Plaza #110, Aldie, VA 20105",
  location: "Stone Ridge community",
  phone: "(703) 327-3124",
  mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=42020+Village+Center+Plaza+110+Aldie+VA+20105",
  reviewUrl: "https://www.google.com/maps/place/Stone+Ridge+Barber+Shop/@38.9395115,-77.5476565,17z/data=!4m8!3m7!1s0x89b641cdb3280e35:0x43749a460585b64d!8m2!3d38.9395115!4d-77.5476565!9m1!1b1!16s%2Fg%2F1tf36vf8?authuser=0&hl=en&entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D",
  hours: {
    monFri: "09:00 — 19:00",
    sat: "08:00 — 17:00",
    sun: "10:00 — 17:00"
  },
  facilities: [
    { label: "Village Center Plaza", icon: "📍" },
    { label: "Community Favorite", icon: "🏘️" },
    { label: "Open 7 Days", icon: "🗓️" },
    { label: "Walk-ins Welcome", icon: "🚶" },
    { label: "Master Barbering", icon: "💈" }
  ]
};

export const SERVICES: Service[] = [
  {
    id: 'sr1',
    name: "Signature Haircut",
    description: "Expertly styled precision cut including straight razor neck cleanup.",
    duration: "30 min",
    category: 'Barber'
  },
  {
    id: 'sr2',
    name: "Precision Fade",
    description: "Detailed skin fade or taper tailored to your style.",
    duration: "45 min",
    category: 'Barber'
  },
  {
    id: 'sr3',
    name: "Beard Sculpt",
    description: "Reshaping and line-up for the modern beard with hot towel.",
    duration: "25 min",
    category: 'Barber'
  },
  {
    id: 'sr4',
    name: "Youth Cut",
    description: "Grooming for children in the community.",
    duration: "30 min",
    category: 'Barber'
  },
  {
    id: 'sr5',
    name: "Classic Shave",
    description: "Traditional straight razor hot towel shave.",
    duration: "40 min",
    category: 'Treatment'
  }
];
