export type Service = {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  idealFor: string[];
  details: string;
};

export const services: Service[] = [
  {
    slug: "dj-mc",
    number: "01",
    name: "DJ + MC",
    shortName: "DJ + MC",
    description:
      "A music-first experience with confident announcements, smooth transitions, and a room that stays connected.",
    highlights: ["Custom music direction", "Professional MC support", "Event-flow coordination"],
    image: "/images/service-dj-mc.png",
    imageAlt: "Enjoy Yourself Entertainment DJ and MC employees working together at a diverse celebration",
    idealFor: ["Weddings and receptions", "Birthdays and graduations", "Corporate and community events"],
    details: "Enjoy Yourself Entertainment pairs music preparation with confident live hosting. We plan the energy, protect the important moments, and adjust to the crowd instead of relying on one fixed playlist.",
  },
  {
    slug: "photo-booth",
    number: "02",
    name: "Photo Booth",
    shortName: "Photo Booth",
    description:
      "A social, guest-friendly photo experience that adds another reason to smile, gather, and remember the night.",
    highlights: ["Attendant-supported", "Event-ready setup", "Shareable memories"],
    image: "/images/service-photo-booth.png",
    imageAlt: "Enjoy Yourself Entertainment employees helping guests enjoy a modern photo booth",
    idealFor: ["Weddings", "Milestone celebrations", "Brand and employee events"],
    details: "The E.Y.E. photo booth gives guests something interactive to do between the big moments. Our team manages the setup and guest flow so the booth stays fun, inviting, and connected to the event.",
  },
  {
    slug: "karaoke",
    number: "03",
    name: "Karaoke",
    shortName: "Karaoke",
    description:
      "A hosted karaoke experience built for confident singers, first-timers, family fun, and high-energy crowds.",
    highlights: ["Hosted rotation", "Crowd-friendly catalog", "Professional sound"],
    image: "/images/service-karaoke.png",
    imageAlt: "Enjoy Yourself Entertainment karaoke host supporting singers at a lively event",
    idealFor: ["Adult and youth birthdays", "Corporate socials", "Community and family events"],
    details: "Enjoy Yourself Entertainment keeps karaoke organized, encouraging, and moving. A host manages the rotation and sound while helping confident singers and first-timers feel welcome.",
  },
  {
    slug: "music-bingo",
    number: "04",
    name: "Music Bingo",
    shortName: "Music Bingo",
    description:
      "A familiar game remixed with recognizable songs—ideal for schools, corporate groups, and community events.",
    highlights: ["Curated music rounds", "Hosted gameplay", "Group engagement"],
    image: "/images/service-music-bingo.png",
    imageAlt: "Enjoy Yourself Entertainment team hosting music bingo for an engaged group",
    idealFor: ["Corporate team events", "Schools and fundraisers", "Community gatherings"],
    details: "E.Y.E. turns recognizable songs into an easy group competition. We host the rounds, explain the rules, and keep the pace lively so every table can participate.",
  },
  {
    slug: "uplighting",
    number: "05",
    name: "Uplighting",
    shortName: "Uplighting",
    description:
      "Room-enhancing color and atmosphere that helps the venue match the mood, theme, and energy of your celebration.",
    highlights: ["Color coordination", "Clean room placement", "Event ambiance"],
    image: "/images/service-uplighting.png",
    imageAlt: "Enjoy Yourself Entertainment lighting team adjusting purple and gold uplighting in an event venue",
    idealFor: ["Wedding receptions", "Galas and corporate events", "Themed celebrations"],
    details: "Enjoy Yourself Entertainment uses uplighting to connect the room to the theme and mood. Placement and color are planned around the venue so the atmosphere supports the celebration without distracting from it.",
  },
];

export const eventTypes = [
  "Wedding",
  "Birthday",
  "Graduation",
  "Corporate event",
  "School event",
  "Community event",
  "Cultural celebration",
  "Other",
] as const;
