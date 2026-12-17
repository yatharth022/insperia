// ==========================================================
//  EDIT ALL WEBSITE CONTENT & EXTERNAL LINKS HERE
// ==========================================================
export const EVENT = "Inspiria 6.0";
export const ORGANIZER = "TPC-PCE";
export const TAGLINE = "The Blueprint For Your Future";
export const MOTTO = "As We Grow Together";

// Countdown target date (ISO format with timezone, e.g. "2027-02-20T10:00:00+05:30")
export const EVENT_DATE = "2027-02-20T10:00:00+05:30";

// Paste the external registration software URL here when ready (e.g. "https://register.inspiria.in")
export const REGISTER_URL = "";

// Short summary shown in the Explore section
export const ABOUT = `${EVENT}, the flagship event of ${ORGANIZER}, brings students and industry leaders together for expert talks and interactive sessions that bridge academic learning with real-world careers.`;

export const TPC_POINTS = [
  "Career guidance & roadmap clarity",
  "Direct industry & alumni connect",
  "Practical skill-building workshops",
  "Dedicated placement & interview support",
];

// photo: put the file in public/ and write "/name.jpg"
export const SPEAKERS = [
  {
    name: "Speaker One",
    role: "Senior Engineering Leader, Tech Corp",
    topic: "Bridging Campus to Corporate Engineering",
    session: "Keynote",
    photo: "/speaker.jpg",
  },
  
];

// Put photos in public/ and write "/photo1.jpg"
export const GALLERY = [
  { src: "/gallery-1.jpg", caption: "Inspiria 5.0 Keynote Stage", tag: "5.0 Highlights" },
  { src: "/gallery-2.jpg", caption: "Full-House Auditorium", tag: "Campus" },
  { src: "/gallery-3.jpg", caption: "Interactive Mentor Q&A", tag: "Session" },
  { src: "/gallery-4.jpg", caption: "Industry Panel Discussion", tag: "Speakers" },
  { src: "/gallery-6.jpg", caption: "TPC-PCE Organizing Crew", tag: "Team" },
];

export const SCHEDULE = [
  {
    time: "09:30 AM",
    title: "Registrations & Welcome Desk",
    detail: "Check-in, badge collection, and morning networking at the PCE auditorium lobby.",
    tag: "Check-in",
  },
  {
    time: "10:00 AM",
    title: "Inauguration & Opening Note",
    detail: "Lighting the lamp and unveiling the vision for Inspiria 6.0 by TPC-PCE.",
    tag: "Ceremony",
  },
  {
    time: "11:00 AM",
    title: "Expert Keynote Sessions",
    detail: "Industry leaders share real-world insights, career frameworks, and emerging trends.",
    tag: "Keynote",
  },
  {
    time: "01:00 PM",
    title: "Interactive Activity & Panel Q&A",
    detail: "Hands-on problem solving, open-mic student questions, and live mentor feedback.",
    tag: "Interactive",
  },
  {
    time: "03:00 PM",
    title: "Closing Ceremony & Takeaways",
    detail: "Speaker felicitations, certificates, group photo, and closing remarks.",
    tag: "Closing",
  },
];

// Supports either plain strings OR { quote, name, branch } objects
export const TESTIMONIALS = [
  {
    quote:
      "Inspiria gave me clarity, not just motivation. It showed me exactly how to bridge the gap between academics and the real corporate world.",
    name: "Shravani Kumbhar",
    branch: "BE/EXTC",
  },
  {
    quote:
      "I came for the certificate, but stayed for the experience. Met real mentors and made connections that actually matter.",
    name: "Yash Raikar",
    branch: "BE/IT",
  },
  {
    quote:
      "Inspiria 4.0 felt more like a tech conference than a college event. Everything, from speakers to execution, was top class.",
    name: "Tanish Rajwar",
    branch: "BE/IT",
  },
];

export const FOOTER_DATA = {
  links: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#events" },
    { label: "Events", href: "#schedule" },
    { label: "Contact", href: "#footer" },
  ],
  team: [
    { label: "Committee", href: "#events" },
    { label: "Faculty", href: "#events" },
  ],
  otherServices: [
    { label: "LinkTree", href: "https://linktr.ee", external: true },
    { label: "PCE", href: "https://www.pce.ac.in", external: true },
    { label: "Social-Media", href: "#footer" },
  ],
  phones: ["022-27456100", "022-27482400"],
  email: "studenttpc@mes.ac.in",
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com",
  },
};
