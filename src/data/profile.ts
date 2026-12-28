export type SectionId = "visit" | "work" | "notes" | "reading" | "letter";

export type LinkItem = {
  id: SectionId;
  index: string;
  title: string;
  hint: string;
  featured?: boolean;
};

export const profile = {
  name: "Andy Casas",
  location: "San Francisco",
  availability: "Open for select work",
  bio: "I design and build software that stays out of the way. Pacing, type, and the last ten percent.",
  now: "Sketching a neighborhood guide and rereading The Mezzanine.",
};

export const links: LinkItem[] = [
  {
    id: "visit",
    index: "01",
    title: "Book a conversation",
    hint: "Thirty minutes, a few mornings a month",
    featured: true,
  },
  {
    id: "work",
    index: "02",
    title: "Selected work",
    hint: "Three recent projects",
  },
  {
    id: "notes",
    index: "03",
    title: "Field notes",
    hint: "Short writing on making things",
  },
  {
    id: "reading",
    index: "04",
    title: "Currently reading",
    hint: "What is open on the desk",
  },
  {
    id: "letter",
    index: "05",
    title: "The Sunday letter",
    hint: "One idea, every other week",
  },
];

export const projects = [
  {
    year: "2025",
    title: "Harbor",
    blurb: "Scheduling for a three-person ceramics studio. Fewer screens, one daily list, and a door schedule people actually check.",
  },
  {
    year: "2024",
    title: "Northline",
    blurb: "Signage and a pocket map for a Sunday market on the Embarcadero. Type you can read in fog.",
  },
  {
    year: "2023",
    title: "Field Kit",
    blurb: "A note app that opens onto a blank page and stays there. No streaks, no sidebar, no applause.",
  },
];

export const notes = [
  {
    kicker: "Note 12",
    title: "Loud interfaces cost attention",
    blurb: "A badge does not deserve a color just because the data changed. Most of the time, quiet is the feature.",
  },
  {
    kicker: "Note 09",
    title: "Paper, still",
    blurb: "I keep a notebook for decisions that should not ship yet. If it survives a week on paper, it can become software.",
  },
  {
    kicker: "Note 04",
    title: "Walking without the camera",
    blurb: "One rule for the city: look first. The waterfront is worse when every block is a thing to post.",
  },
];

export const books = [
  {
    title: "The Mezzanine",
    author: "Nicholson Baker",
    note: "A lunch hour, examined until it becomes a whole architecture.",
  },
  {
    title: "In Praise of Shadows",
    author: "Jun'ichirō Tanizaki",
    note: "Dim rooms, lacquer, and the case for not lighting everything.",
  },
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    note: "The doors were never the point. The point is who gets blamed.",
  },
];

export const sections: Record<
  SectionId,
  { title: string; lede: string }
> = {
  visit: {
    title: "Book a conversation",
    lede: "A half hour to look at something you are making. I keep a few mornings open — Tuesday and Thursday, Pacific time.",
  },
  work: {
    title: "Selected work",
    lede: "Independent work from the last three years. Small clients, finished things, nothing padded to look bigger.",
  },
  notes: {
    title: "Field notes",
    lede: "Notes from the studio. They stay short on purpose.",
  },
  reading: {
    title: "Currently reading",
    lede: "Three books that are actually open, not a pile I mean to get to.",
  },
  letter: {
    title: "The Sunday letter",
    lede: "One idea every other Sunday. No growth thread, no list of links you did not ask for.",
  },
};
