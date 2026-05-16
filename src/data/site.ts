import {
  Smartphone, Battery, Droplets, Cpu, Wrench, Camera,
  ShieldCheck, Clock, Award, Sparkles,
} from "lucide-react";

export const SERVICES = [
  { icon: Smartphone, title: "Screen Replacement", desc: "Cracked or unresponsive display? We restore it like new.", price: "$49 – $299", tag: "Repairs" },
  { icon: Battery, title: "Battery Replacement", desc: "Genuine batteries, all-day power restored in 30 minutes.", price: "$39 – $129", tag: "Repairs" },
  { icon: Droplets, title: "Water Damage", desc: "Liquid damage diagnostics and full board-level recovery.", price: "From $89", tag: "Diagnostics" },
  { icon: Cpu, title: "Logic Board Repair", desc: "Micro-soldering for chips, IC, and short circuits.", price: "From $149", tag: "Advanced" },
  { icon: Camera, title: "Camera Repair", desc: "Front/rear camera and lens replacement, focus issues.", price: "$59 – $189", tag: "Repairs" },
  { icon: Wrench, title: "Software & Data", desc: "OS issues, data recovery, transfers, and unlocking.", price: "From $35", tag: "Software" },
] as const;

export const WHY_US = [
  { icon: ShieldCheck, title: "Certified Technicians", desc: "Apple & Samsung trained pros.", color: "var(--google-blue)" },
  { icon: Clock, title: "30-Min Express", desc: "Most common repairs while you wait.", color: "var(--antigravity-purple)" },
  { icon: Award, title: "12-Month Warranty", desc: "Every repair backed in writing.", color: "var(--antigravity-pink)" },
  { icon: Sparkles, title: "Genuine Parts", desc: "OEM-grade quality, every time.", color: "var(--antigravity-teal)" },
] as const;

export const PHONES = [
  { id: 1, brand: "Apple",   model: "iPhone 15 Pro",     condition: "New",         storage: "256GB", price: 1599, hue: "from-[#1A73E8] to-[#7C3AED]" },
  { id: 2, brand: "Samsung", model: "Galaxy S24 Ultra",  condition: "New",         storage: "512GB", price: 1899, hue: "from-[#7C3AED] to-[#EC4899]" },
  { id: 3, brand: "Google",  model: "Pixel 8 Pro",       condition: "New",         storage: "128GB", price: 1249, hue: "from-[#14B8A6] to-[#1A73E8]" },
  { id: 4, brand: "Apple",   model: "iPhone 13",         condition: "Pre-owned",   storage: "128GB", price: 749,  hue: "from-[#FBBC04] to-[#EC4899]" },
  { id: 5, brand: "Samsung", model: "Galaxy S22",        condition: "Pre-owned",   storage: "256GB", price: 549,  hue: "from-[#EC4899] to-[#7C3AED]" },
  { id: 6, brand: "OnePlus", model: "OnePlus 12",        condition: "New",         storage: "256GB", price: 999,  hue: "from-[#1A73E8] to-[#14B8A6]" },
  { id: 7, brand: "Apple",   model: "iPhone 14",         condition: "Pre-owned",   storage: "128GB", price: 899,  hue: "from-[#7C3AED] to-[#1A73E8]" },
  { id: 8, brand: "Google",  model: "Pixel 7a",          condition: "Pre-owned",   storage: "128GB", price: 449,  hue: "from-[#14B8A6] to-[#FBBC04]" },
  { id: 9, brand: "Xiaomi",  model: "Xiaomi 14",         condition: "New",         storage: "256GB", price: 899,  hue: "from-[#EC4899] to-[#FBBC04]" },
] as const;

export const ACCESSORIES = [
  { id: 1, name: "Silicone MagSafe Case",  cat: "Cases",            price: 39,  hue: "from-[#1A73E8] to-[#14B8A6]" },
  { id: 2, name: "Tempered Glass 9H",      cat: "Screen Protectors",price: 19,  hue: "from-[#7C3AED] to-[#EC4899]" },
  { id: 3, name: "65W GaN Charger",        cat: "Chargers",         price: 49,  hue: "from-[#FBBC04] to-[#EC4899]" },
  { id: 4, name: "Pro Wireless Earbuds",   cat: "Earphones",        price: 129, hue: "from-[#14B8A6] to-[#1A73E8]" },
  { id: 5, name: "Braided USB-C Cable 2m", cat: "Cables",           price: 22,  hue: "from-[#EC4899] to-[#7C3AED]" },
  { id: 6, name: "20,000mAh Power Bank",   cat: "Power Banks",      price: 79,  hue: "from-[#1A73E8] to-[#7C3AED]" },
  { id: 7, name: "Clear Slim Case",        cat: "Cases",            price: 25,  hue: "from-[#7C3AED] to-[#14B8A6]" },
  { id: 8, name: "Privacy Screen Guard",   cat: "Screen Protectors",price: 29,  hue: "from-[#FBBC04] to-[#1A73E8]" },
  { id: 9, name: "Car Fast Charger",       cat: "Chargers",         price: 35,  hue: "from-[#EC4899] to-[#14B8A6]" },
] as const;

export const TESTIMONIALS = [
  { name: "Aroha M.",   text: "Fixed my smashed iPhone screen in 25 minutes. Looks brand new and the warranty gives me real peace of mind.", rating: 5 },
  { name: "James K.",   text: "Bought a pre-owned Pixel here — flawless condition, half the price of new. Best phone shop in the city.",      rating: 5 },
  { name: "Priya S.",   text: "They recovered my photos after water damage when two other shops said it was impossible. Lifesavers.",       rating: 5 },
] as const;

export const FAQ = [
  { q: "How long does a screen repair take?", a: "Most screen replacements take 25–45 minutes while you wait." },
  { q: "Do you offer a warranty?", a: "Yes — every repair carries a 12-month warranty covering parts and labour." },
  { q: "Do you use genuine parts?", a: "We use OEM-grade and genuine parts wherever possible, and always disclose grade." },
  { q: "Can you recover data from a dead phone?", a: "In most cases, yes. We offer board-level recovery and clean-room diagnostics." },
] as const;
