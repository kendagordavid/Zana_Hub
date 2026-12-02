/**
 * Content for the Gate Automation section (/gate-automation).
 *
 * This is the only place on the site that talks about gates. The course itself
 * is also listed in courses.json (slug "gate-automation") so registration,
 * lessons, and progress tracking keep working.
 *
 * Videos are YouTube embeds from manufacturers and installers, credited by
 * channel. Swap `youtubeId` for Zana Hub's own recordings as they are filmed.
 */

export const GATE_COURSE_SLUG = "gate-automation";
export const GATE_COURSE_PRICE = 45_000;

export type GateVideo = {
  youtubeId: string;
  title: string;
  /** Display length, e.g. "3:46" */
  duration: string;
  channel: string;
  summary: string;
};

export type GateType = {
  id: "swing" | "sliding" | "roller-shutter";
  name: string;
  shortName: string;
  tagline: string;
  image: string;
  imageAlt: string;
  intro: string;
  whereUsed: string;
  skills: string[];
  equipment: string[];
  videos: GateVideo[];
};

export const gateTypes: GateType[] = [
  {
    id: "swing",
    name: "Swing gates",
    shortName: "Swing",
    tagline: "Single and double-leaf gates on hinges",
    image: "/images/gates/swing-gate.jpg",
    imageAlt: "Linear swing gate operator fitted to a white double-leaf driveway gate",
    intro:
      "Swing gates open like a door, so the motor has to push and pull the leaf through an arc. Getting the arm geometry and post bracket right decides whether the gate runs smoothly for ten years or strains its gearbox in ten months.",
    whereUsed:
      "Common on residential compounds, maisonettes, and churches where the driveway slopes or there is no room along the wall for a sliding track.",
    skills: [
      "Measure the A and B dimensions and set the post bracket",
      "Choose between linear, articulated-arm, and underground operators",
      "Mount, align, and lock leaves in the correct open and close sequence",
      "Set force, speed, and soft-stop on the control board",
      "Fit a drop bolt and mechanical stops so the leaves cannot over-travel",
    ],
    equipment: ["Linear swing operators", "Articulated-arm operators", "Dual-leaf control boards", "Electric locks and drop bolts"],
    videos: [
      {
        youtubeId: "m-IEE9GvZ70",
        title: "How a swing gate motor works",
        duration: "0:54",
        channel: "Delight Auto Home Solutions",
        summary: "A quick look at a full open and close cycle before we take it apart.",
      },
      {
        youtubeId: "JYdeGZZNiqw",
        title: "Swing arm geometry, explained",
        duration: "1:13",
        channel: "First Electric Gates",
        summary: "Why the pivot point position matters more than motor size.",
      },
      {
        youtubeId: "0iB6aFdN-fI",
        title: "The must-know rule for swing gate motors",
        duration: "3:46",
        channel: "Tigerlink Hardware",
        summary: "The one installation mistake that destroys swing operators early.",
      },
      {
        youtubeId: "JaugxgrCoGg",
        title: "Fitting an articulated-arm operator",
        duration: "5:38",
        channel: "GLOBAL ACCESS",
        summary: "Bracket placement and arm set-up for wide gate pillars.",
      },
    ],
  },
  {
    id: "sliding",
    name: "Sliding gates",
    shortName: "Sliding",
    tagline: "Gates that run along a track on a rack and pinion",
    image: "/images/gates/sliding-gate.jpg",
    imageAlt: "Sliding gate motor with a solar panel mounted on a concrete plinth beside a mesh gate",
    intro:
      "Sliding gates are the most installed automated gate in Kenya. The work is in the foundation, the rack, and the limits: a motor sitting on a poor plinth or a badly spaced rack will chew through pinions within months.",
    whereUsed:
      "The standard for estates, apartment blocks, warehouses, and homes with a level driveway and wall space to the side.",
    skills: [
      "Cast a level motor plinth and set the motor offset",
      "Fit steel and nylon racking with the correct pinion gap",
      "Install anti-theft brackets and earth the motor properly",
      "Set limits, run profile, and auto-close timers",
      "Wire batteries and solar for running through power cuts",
    ],
    equipment: ["Sliding gate motors (300 kg to 1,000 kg)", "Steel and nylon rack", "Anti-theft brackets", "Backup batteries and solar kits"],
    videos: [
      {
        youtubeId: "GdC-OV36BgE",
        title: "A sliding gate on site in Kenya",
        duration: "0:26",
        channel: "Security and Home Automation Systems",
        summary: "A finished sliding gate installation running on a smart motor.",
      },
      {
        youtubeId: "Dnqkgo1O-Vo",
        title: "Mounting a sliding gate motor",
        duration: "1:28",
        channel: "NetProtocolNG",
        summary: "Setting the motor on its base plate and engaging the rack.",
      },
      {
        youtubeId: "T66sCHb1CDU",
        title: "Fitting the opener and nylon racking",
        duration: "3:32",
        channel: "Supergates Automation & Fencing",
        summary: "Rack height, spacing, and the pinion gap explained on a real gate.",
      },
      {
        youtubeId: "8QG7Av3-P0M",
        title: "Assembling a sliding gate motor, step by step",
        duration: "5:14",
        channel: "Centurion Smart Gates",
        summary: "Unboxing to base plate: every part of a common sliding operator.",
      },
    ],
  },
  {
    id: "roller-shutter",
    name: "Roller shutter doors",
    shortName: "Roller shutter",
    tagline: "Steel curtains for shops, garages, and warehouses",
    image: "/images/gates/roller-shutter.jpg",
    imageAlt: "Row of three steel roller shutter doors closed over a shopfront",
    intro:
      "Roller shutters are everywhere in Kenyan towns, but most are still lifted by hand. Automating them means choosing the right motor for the curtain weight, balancing the barrel, and adding a manual override for when the power goes.",
    whereUsed:
      "Shops and dukas, petrol stations, garages, godowns, and loading bays in industrial areas.",
    skills: [
      "Weigh the curtain and size tubular and side-mount motors",
      "Fit the motor to the barrel and set end-stops",
      "Install guides, bottom rails, and safety edges",
      "Wire single-phase motors with push-button and remote control",
      "Add chain or crank override for power failures",
    ],
    equipment: ["Tubular motors", "Side-mount (outboard) motors", "Push-button and key switches", "Safety edges and manual override kits"],
    videos: [
      {
        youtubeId: "CfPDhT_AEL8",
        title: "Industrial shutter with a side-mount motor",
        duration: "4:46",
        channel: "Security Direct Products Ltd",
        summary: "Animated walkthrough of a full industrial shutter install.",
      },
      {
        youtubeId: "F5838BpTbHQ",
        title: "Electric shutters with a tube motor",
        duration: "5:31",
        channel: "Security Direct Products Ltd",
        summary: "How a tubular motor sits inside the barrel and drives the curtain.",
      },
      {
        youtubeId: "TUXpPrqbnyg",
        title: "Fitting a motor to a roller door",
        duration: "5:35",
        channel: "Grove Roller Doors",
        summary: "Retrofitting a motor to an existing manual door.",
      },
      {
        youtubeId: "kdREasBuKOI",
        title: "Single-phase tubular motor shutter",
        duration: "7:08",
        channel: "AllianceDoors",
        summary: "Complete install of a powered shutter from guides to test run.",
      },
    ],
  },
];

/* Course facts shown in the hero strip and pricing card */
export const gateCourseFacts = [
  { label: "Duration", value: "6 weeks" },
  { label: "Format", value: "Online + 2 practical Saturdays" },
  { label: "Video lessons", value: "36" },
  { label: "Certificate", value: "Zana Hub Certified Installer" },
];

export const gateCourseIncludes = [
  "36 video lessons across swing, sliding, and roller shutter systems",
  "Two practical Saturdays on live rigs at our Industrial Area training yard",
  "Knowledge checks after every lesson, with XP and badges",
  "Wiring diagrams, site survey forms, and a commissioning checklist",
  "WhatsApp support group with your instructor for the whole course",
  "Zana Hub Certified Installer certificate on completion",
];

export const gateCourseFaqs = [
  {
    question: "Do I need experience before joining?",
    answer:
      "No. You should be comfortable with basic electrical work such as wiring a socket safely. The first week covers the electrical basics every gate installer needs.",
  },
  {
    question: "When and where are the practical Saturdays?",
    answer:
      "In weeks 3 and 6, from 8:00 am to 4:00 pm at our training yard on Enterprise Road, Industrial Area, Nairobi. You work on a full-size swing gate, sliding gate, and roller shutter rig. Lunch and PPE are provided.",
  },
  {
    question: "Can I pay in instalments?",
    answer:
      "Yes. Pay Ksh 45,000 in full, or Ksh 25,000 to start and Ksh 20,000 before the first practical Saturday. M-Pesa and bank transfer are accepted, and the online lessons unlock as soon as your first payment is confirmed.",
  },
  {
    question: "Which motor brands do you train on?",
    answer:
      "The brands you will actually meet on Kenyan sites, including Centurion, Nice, BFT, and FAAC, plus common tubular shutter motors. The skills carry across any brand.",
  },
  {
    question: "Will this help me get installation jobs?",
    answer:
      "Graduates can join our installer network, which passes on surveys and installations across Nairobi, Kiambu, and Mombasa to certified installers.",
  },
];
