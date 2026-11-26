export interface TestimonialItem {
  id: string;
  name: string;
  headline: string;
  review: string;
  avatar: string;
  rotation: string;
  rating: number;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: "1",
    name: "Monica T.",
    headline: "Clean, Professional",
    review: "The clinic is spotless, and the team is highly professional. I always feel confident I'm in good hands.",
    avatar: "/images/author-1.webp",
    rotation: "md:-rotate-[6.2deg]",
    rating: 5
  },
  {
    id: "2",
    name: "Emily Carter",
    headline: "Genuinely Caring Staff",
    review: "Everyone made me feel comfortable and heard. It’s rare to find such kind and attentive care these days.",
    avatar: "/images/author-2.webp",
    rotation: "md:rotate-[10.66deg]",
    rating: 5
  },
  {
    id: "3",
    name: "David R.",
    headline: "Fast, Easy Appointments",
    review: "I booked online in minutes and saw the doctor the same day—super convenient and stress-free.",
    avatar: "/images/author-3.webp",
    rotation: "md:-rotate-[5.89deg]",
    rating: 5
  },
  {
    id: "4",
    name: "Priya K.",
    headline: "Trusted by Our Family",
    review: "We've been coming here for years. The doctors know us, and the care is always consistent and thoughtful.",
    avatar: "/images/author-4.webp",
    rotation: "md:rotate-[8.06deg]",
    rating: 5
  },
  {
    id: "5",
    name: "Jason L.",
    headline: "Great for Virtual Visits",
    review: "Their telehealth option is a lifesaver. I get expert advice without leaving home—perfect for busy schedules.",
    avatar: "/images/author-5.webp",
    rotation: "md:-rotate-[6.39deg]",
    rating: 5
  }
];
