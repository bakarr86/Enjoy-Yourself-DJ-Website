export type EventExperience = {
  slug: string;
  name: string;
  kicker: string;
  headline: string;
  description: string;
  moments: string[];
  recommended: string[];
};

export const eventExperiences: EventExperience[] = [
  {
    slug: "weddings",
    name: "Weddings",
    kicker: "From the entrance to the last dance",
    headline: "A wedding soundtrack that feels like the two of you.",
    description: "Clear announcements, intentional transitions, and music direction that respects every generation in the room.",
    moments: ["Ceremony and reception flow", "Introductions and special dances", "Cocktail and dinner atmosphere", "Open-dance-floor energy"],
    recommended: ["DJ + MC", "Photo Booth", "Uplighting"],
  },
  {
    slug: "birthdays",
    name: "Birthdays",
    kicker: "Milestones deserve a moment",
    headline: "Make the guest of honor feel the whole room celebrating.",
    description: "From children and teens to milestone adult birthdays, we shape the music and interaction around the people attending.",
    moments: ["Grand entrance or spotlight moment", "Age-appropriate music direction", "Games and crowd interaction", "Cake and tribute announcements"],
    recommended: ["DJ + MC", "Karaoke", "Photo Booth"],
  },
  {
    slug: "graduations",
    name: "Graduations",
    kicker: "A finish line worth celebrating",
    headline: "Turn the accomplishment into a real celebration.",
    description: "High-energy music, family-friendly hosting, and optional photo experiences for graduates of every age.",
    moments: ["Graduate entrance", "Family and friend dedications", "Clean edits when requested", "Photo-ready celebration moments"],
    recommended: ["DJ + MC", "Photo Booth", "Uplighting"],
  },
  {
    slug: "corporate",
    name: "Corporate",
    kicker: "Professional without feeling stiff",
    headline: "Give coworkers a reason to put the phones down and join in.",
    description: "Polished hosting and flexible entertainment for employee appreciation, holiday parties, networking, and team events.",
    moments: ["Branded announcements", "Awards and recognition", "Networking atmosphere", "Interactive team entertainment"],
    recommended: ["DJ + MC", "Music Bingo", "Photo Booth"],
  },
  {
    slug: "schools-community",
    name: "Schools + Community",
    kicker: "Built to engage the whole group",
    headline: "Clean, inclusive entertainment with structure behind it.",
    description: "Flexible programming for pep rallies, dances, family nights, nonprofit gatherings, and neighborhood celebrations.",
    moments: ["Clean music options", "Age-aware crowd engagement", "Structured games and activities", "Clear organizer communication"],
    recommended: ["DJ + MC", "Music Bingo", "Karaoke"],
  },
  {
    slug: "cultural-events",
    name: "Cultural Events",
    kicker: "Music should recognize who is in the room",
    headline: "A celebration that respects tradition and welcomes everybody in.",
    description: "Music direction across African, Caribbean, Latin, Bollywood, hip-hop, R&B, and mixed-culture celebrations.",
    moments: ["Family and cultural traditions", "Multi-generational music planning", "Special announcements", "Cross-genre dance-floor flow"],
    recommended: ["DJ + MC", "Uplighting", "Photo Booth"],
  },
];

export function getEventExperience(slug: string) {
  return eventExperiences.find((event) => event.slug === slug);
}

