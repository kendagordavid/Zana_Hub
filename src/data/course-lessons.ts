import type { QuizQuestion } from "@/data/lesson-quizzes";
import type { TutorContent } from "@/types/tutor-content";

/**
 * Published lessons for the catalog courses, owned by the Zana Hub teaching
 * team rather than a single tutor's workspace. Each course opens with a free
 * preview; the rest unlock after payment.
 */
const TEAM_OWNER_ID = "zana-hub-instructors";

const sarahOkello = { name: "Eng. Sarah Okello", initials: "SO", role: "Tutor" };
const peterKamau = { name: "Eng. Peter Kamau", initials: "PK", role: "Tutor" };
const jamesMwangi = { name: "Eng. James Mwangi", initials: "JM", role: "Lead Tutor" };

type LessonInput = Pick<
  TutorContent,
  "id" | "title" | "description" | "destinationId" | "destinationTitle" | "moduleTitle" | "duration" | "visibility" | "tutor"
>;

const lesson = (input: LessonInput): TutorContent => ({
  ...input,
  type: "lms-lesson",
  status: "published",
  fileName: `${input.id.replace(/^lesson-/, "")}.mp4`,
  createdAt: "2026-12-13",
  updatedAt: "2026-12-13",
  views: 0,
  ownerId: TEAM_OWNER_ID,
});

const smartHome = {
  destinationId: "smart-home-automation",
  destinationTitle: "Smart Home Automation: Lighting, Security and Energy",
  tutor: sarahOkello,
};
const hvac = {
  destinationId: "hvac-installation-servicing",
  destinationTitle: "HVAC: Air Conditioning Installation and Servicing",
  tutor: peterKamau,
};
const refrigeration = {
  destinationId: "refrigeration-systems",
  destinationTitle: "Commercial and Domestic Refrigeration",
  tutor: peterKamau,
};
const cctv = {
  destinationId: "cctv-installation",
  destinationTitle: "CCTV Installation: Analogue HD and IP Camera Systems",
  tutor: jamesMwangi,
};
const solar = {
  destinationId: "solar-pv-installation",
  destinationTitle: "Solar PV Installation: Off-Grid, Grid-Tied and Hybrid",
  tutor: peterKamau,
};
const wind = {
  destinationId: "wind-energy-systems",
  destinationTitle: "Small Wind Energy Systems",
  tutor: peterKamau,
};
const accessControl = {
  destinationId: "access-control-systems",
  destinationTitle: "Access Control Systems: RFID, NFC, Biometrics and Facial Recognition",
  tutor: sarahOkello,
};

export const courseLessons: TutorContent[] = [
  lesson({
    ...smartHome,
    id: "lesson-smart-home-protocols",
    title: "Wi-Fi, Zigbee, Z-Wave, Thread, and Matter compared",
    description:
      "How each smart home protocol works, where it fits, and how to pick devices that keep working when the internet drops.",
    moduleTitle: "Module 1: Smart home foundations",
    duration: "13:20",
    visibility: "free-preview",
  }),
  lesson({
    ...smartHome,
    id: "lesson-smart-switch-neutral",
    title: "Smart switches, dimmers, and the neutral wire",
    description:
      "Wiring smart switches safely, working in switch boxes without a neutral, and stopping LED flicker.",
    moduleTitle: "Module 2: Lighting and power",
    duration: "16:05",
    visibility: "enrolled-only",
  }),

  lesson({
    ...hvac,
    id: "lesson-refrigeration-cycle",
    title: "The vapour-compression refrigeration cycle",
    description:
      "Follow the refrigerant through the compressor, condenser, expansion device, and evaporator, and see where heat is absorbed and rejected.",
    moduleTitle: "Module 1: HVAC fundamentals",
    duration: "15:40",
    visibility: "free-preview",
  }),
  lesson({
    ...hvac,
    id: "lesson-split-ac-evacuation",
    title: "Pressure testing, evacuation, and leak checks",
    description:
      "Nitrogen pressure testing, pulling a deep vacuum with a micron gauge, and proving a split system is tight before releasing refrigerant.",
    moduleTitle: "Module 3: Installation",
    duration: "19:10",
    visibility: "enrolled-only",
  }),

  lesson({
    ...refrigeration,
    id: "lesson-hydrocarbon-safety",
    title: "Working safely with hydrocarbon refrigerants",
    description:
      "R-600a and R-290 are efficient but highly flammable. Learn ventilation, ignition control, and safe brazing on hydrocarbon systems.",
    moduleTitle: "Module 1: Refrigeration principles",
    duration: "11:45",
    visibility: "free-preview",
  }),
  lesson({
    ...refrigeration,
    id: "lesson-fridge-fault-finding",
    title: "Fault finding: no cooling, icing, and short cycling",
    description:
      "A step-by-step method for diagnosing fridges, freezers, and chillers, from supply checks to defrost circuits and sealed-system faults.",
    moduleTitle: "Module 4: Controls, maintenance, and fault finding",
    duration: "17:30",
    visibility: "enrolled-only",
  }),

  lesson({
    ...cctv,
    id: "lesson-cctv-lenses",
    title: "Lenses, field of view, and resolution",
    description:
      "Choose the right lens for each view so cameras capture faces and number plates, not just movement.",
    moduleTitle: "Module 1: CCTV system design",
    duration: "12:15",
    visibility: "free-preview",
  }),
  lesson({
    ...cctv,
    id: "lesson-cctv-storage",
    title: "Storage calculation and H.265 compression",
    description:
      "Work out how many days of footage a recorder will hold, and how bitrate, frame rate, and motion recording change it.",
    moduleTitle: "Module 3: Recorders and storage",
    duration: "14:50",
    visibility: "enrolled-only",
  }),

  lesson({
    ...solar,
    id: "lesson-solar-peak-sun-hours",
    title: "Solar resource and peak sun hours in Kenya",
    description:
      "What peak sun hours mean, how much energy a panel really produces, and how to tilt panels near the equator.",
    moduleTitle: "Module 1: Solar fundamentals",
    duration: "12:40",
    visibility: "free-preview",
  }),
  lesson({
    ...solar,
    id: "lesson-solar-string-design",
    title: "DC cabling, string design, and fusing",
    description:
      "Series and parallel strings, cold-temperature voltage checks against inverter limits, cable sizing, and DC isolation.",
    moduleTitle: "Module 3: Installation",
    duration: "21:05",
    visibility: "enrolled-only",
  }),

  lesson({
    ...wind,
    id: "lesson-wind-cube-law",
    title: "Wind speed, the cube law, and the Betz limit",
    description:
      "Why small changes in wind speed make a big difference to output, and how much power a turbine can really capture.",
    moduleTitle: "Module 1: Wind energy basics",
    duration: "13:55",
    visibility: "free-preview",
  }),
  lesson({
    ...wind,
    id: "lesson-wind-dump-loads",
    title: "Rectifiers, charge controllers, and dump loads",
    description:
      "How a battery-charging turbine is wired, and why the dump load keeps the rotor under control when the batteries are full.",
    moduleTitle: "Module 3: Installation",
    duration: "18:20",
    visibility: "enrolled-only",
  }),

  lesson({
    ...accessControl,
    id: "lesson-fail-safe-locking",
    title: "Fail-safe vs fail-secure locking",
    description:
      "Choosing maglocks and electric strikes for each door, fire alarm release on escape routes, and protecting controllers from lock coil spikes.",
    moduleTitle: "Module 1: Access control foundations",
    duration: "14:30",
    visibility: "free-preview",
  }),
  lesson({
    ...accessControl,
    id: "lesson-rfid-nfc-credentials",
    title: "RFID cards, NFC, and phone credentials",
    description:
      "125 kHz proximity vs 13.56 MHz smart cards, NFC phone credentials, and wiring readers with Wiegand or OSDP.",
    moduleTitle: "Module 2: RFID and NFC credentials",
    duration: "17:45",
    visibility: "enrolled-only",
  }),
  lesson({
    ...accessControl,
    id: "lesson-biometrics-facial-recognition",
    title: "Fingerprint and facial recognition terminals",
    description:
      "How fingerprint and face terminals match users, liveness detection, tuning accuracy, and handling biometric data under Kenyan law.",
    moduleTitle: "Module 3: Biometrics and facial recognition",
    duration: "20:15",
    visibility: "enrolled-only",
  }),
];

export const courseLessonQuizzes: Record<string, QuizQuestion[]> = {
  "lesson-smart-home-protocols": [
    {
      question:
        "Which standard lets smart devices from different brands work together over Wi-Fi, Ethernet, or Thread?",
      options: ["Zigbee", "Matter", "X10", "Bluetooth Classic"],
      answer: 1,
      explanation:
        "Matter is an interoperability standard backed by the major brands. Matter devices run over Wi-Fi, Ethernet, or Thread, so one app or hub can control them all.",
    },
    {
      question: "Why does a Zigbee network usually get stronger as you add mains-powered devices?",
      options: [
        "They switch the network to 5 GHz Wi-Fi",
        "Mains-powered devices act as routers in the mesh and relay messages",
        "Each device boosts the home router's power",
        "Zigbee allows only one device per room",
      ],
      answer: 1,
      explanation:
        "Zigbee is a mesh. Mains-powered plugs and switches relay messages and extend range. Battery sensors usually don't route.",
    },
    {
      question:
        "A client wants lights and sensors to keep working when the internet is down. What should you recommend?",
      options: [
        "Cloud-only Wi-Fi devices",
        "A hub with local control, such as Home Assistant or a Zigbee hub",
        "A second cloud account",
        "A faster internet package",
      ],
      answer: 1,
      explanation:
        "A local hub runs automations on site. Cloud-only devices often stop responding to automations when the internet drops.",
    },
  ],
  "lesson-smart-switch-neutral": [
    {
      question: "Why do most smart switches need a neutral wire in the switch box?",
      options: [
        "To make the light brighter",
        "To power the switch's own electronics while the light is off",
        "To earth the faceplate",
        "To connect to Wi-Fi",
      ],
      answer: 1,
      explanation:
        "The switch's radio needs constant power. No-neutral designs leak a small current through the lamp instead, which can make LEDs flicker or glow.",
    },
    {
      question: "An LED lamp flickers on a no-neutral smart dimmer. What is a common fix?",
      options: [
        "Swap live and neutral",
        "Fit the bypass capacitor the manufacturer recommends across the lamp",
        "Fit a higher-rated fuse",
        "Turn off the Wi-Fi",
      ],
      answer: 1,
      explanation:
        "A bypass capacitor gives the dimmer's standby current a path that doesn't run through the LED driver, which stops the flicker.",
    },
    {
      question: "Before replacing a wall switch with a smart switch, what must you do first?",
      options: [
        "Pair the new switch with the app",
        "Isolate the circuit at the distribution board and prove it dead",
        "Remove the bulb",
        "Restart the router",
      ],
      answer: 1,
      explanation:
        "Turning the switch off doesn't make the box safe, because the live feed is still there. Isolate at the board and test before touching conductors.",
    },
  ],
  "lesson-refrigeration-cycle": [
    {
      question: "Where does the refrigerant absorb heat from the room?",
      options: ["Compressor", "Condenser", "Evaporator (indoor coil)", "Expansion valve"],
      answer: 2,
      explanation:
        "Low-pressure refrigerant boils in the evaporator and absorbs heat from the room air. The outdoor condenser rejects that heat.",
    },
    {
      question: "What does the compressor do?",
      options: [
        "Cools the refrigerant",
        "Raises the pressure and temperature of the refrigerant vapour",
        "Removes moisture from the system",
        "Lowers the pressure before the evaporator",
      ],
      answer: 1,
      explanation:
        "Compressing the vapour makes it hotter than the outdoor air, so the condenser can reject heat even on a hot day.",
    },
    {
      question: "Which refrigerant, common in new split ACs, is mildly flammable (safety class A2L)?",
      options: ["R-22", "R-410A", "R-32", "R-134a"],
      answer: 2,
      explanation:
        "R-32 is A2L. Keep ignition sources away, ventilate, and use tools rated for it. R-410A and R-134a are non-flammable (A1).",
    },
  ],
  "lesson-split-ac-evacuation": [
    {
      question: "Why pressure-test new pipework with dry nitrogen?",
      options: [
        "To cool the pipes",
        "To find leaks without releasing refrigerant or letting in moisture",
        "To charge the system",
        "To clean the indoor filters",
      ],
      answer: 1,
      explanation:
        "Dry nitrogen is inert and moisture-free. If the pressure holds for the test period, the joints are tight before any refrigerant goes in.",
    },
    {
      question: "Why pull a deep vacuum before opening the service valves?",
      options: [
        "To remove air and moisture from the pipework",
        "To add compressor oil",
        "To test the compressor windings",
        "To lower the client's electricity bill",
      ],
      answer: 0,
      explanation:
        "Air and moisture cause high head pressure, acid, and ice blockages. Evacuate to around 500 microns and check that the vacuum holds.",
    },
    {
      question: "Which instrument shows the vacuum level accurately?",
      options: ["The low-side compound gauge", "A micron (vacuum) gauge", "A clamp meter", "A thermometer"],
      answer: 1,
      explanation:
        "Manifold gauges can't read a deep vacuum. A micron gauge shows the real level, and a rise after isolating the pump points to a leak or moisture.",
    },
  ],
  "lesson-hydrocarbon-safety": [
    {
      question: "Which refrigerants are the hydrocarbons common in domestic fridges and small commercial units?",
      options: [
        "R-22 and R-12",
        "R-600a (isobutane) and R-290 (propane)",
        "R-410A and R-32",
        "R-134a and R-404A",
      ],
      answer: 1,
      explanation:
        "R-600a and R-290 are efficient refrigerants with very low global warming potential, but they are highly flammable (class A3).",
    },
    {
      question: "Before brazing on a system that held R-600a, what must you do?",
      options: [
        "Braze quickly while the gas is still inside",
        "Remove the charge safely in a ventilated area away from ignition sources, then purge with nitrogen",
        "Top up the refrigerant",
        "Switch the fridge on to warm the pipes",
      ],
      answer: 1,
      explanation:
        "Any hydrocarbon left near a flame can ignite. Remove the charge safely, purge with oxygen-free nitrogen, and keep the area ventilated.",
    },
    {
      question: "Why must you never pressure-test a refrigeration system with oxygen?",
      options: [
        "It is too expensive",
        "Oxygen and compressor oil under pressure can explode",
        "It leaks out too slowly",
        "It freezes the pipes",
      ],
      answer: 1,
      explanation: "Oxygen reacts violently with oil under pressure. Always use dry, oxygen-free nitrogen.",
    },
  ],
  "lesson-fridge-fault-finding": [
    {
      question:
        "A fridge compressor starts, runs a few seconds, then trips its overload again and again. What is a likely cause?",
      options: [
        "A torn door seal",
        "A faulty start relay or capacitor, or low supply voltage",
        "The thermostat set too warm",
        "Too much food inside",
      ],
      answer: 1,
      explanation:
        "Repeated short starts point to the starting components or low voltage. Check the supply voltage under load, then the relay, PTC, or capacitor.",
    },
    {
      question:
        "A frost-free fridge has its evaporator buried in ice and the fresh food section is warm. What should you check first?",
      options: [
        "The compressor oil",
        "The defrost heater, defrost thermostat, and timer or control board",
        "The condenser fan only",
        "The door light",
      ],
      answer: 1,
      explanation:
        "When the defrost circuit fails, ice blocks airflow over the evaporator, so the cabinet warms up even though the compressor keeps running.",
    },
    {
      question: "Why fit a new filter drier whenever a sealed system is opened?",
      options: [
        "It holds extra refrigerant",
        "It traps the moisture and debris that got in while the system was open",
        "It makes the fridge quieter",
        "The door seal needs it",
      ],
      answer: 1,
      explanation:
        "The old drier is already saturated. A new one protects the capillary tube and compressor from moisture and dirt.",
    },
  ],
  "lesson-cctv-lenses": [
    {
      question:
        "A client wants to identify faces at a gate about 15 m from the camera. Which lens choice fits best?",
      options: [
        "A 2.8 mm wide-angle lens",
        "A longer focal length, such as a varifocal set to 8–12 mm",
        "A fisheye lens",
        "Any lens, as long as the camera is 4K",
      ],
      answer: 1,
      explanation:
        "A longer focal length narrows the view and puts more pixels on a distant face. Wide lenses cover more area but show less detail far away.",
    },
    {
      question: "What happens to the field of view when you change from a 2.8 mm to a 6 mm lens on the same camera?",
      options: [
        "It gets wider",
        "It gets narrower, showing more detail further away",
        "It stays the same",
        "The camera switches to night mode",
      ],
      answer: 1,
      explanation: "Longer focal lengths zoom in: a narrower view with more detail at distance.",
    },
    {
      question: "Why avoid pointing cameras straight into the rising or setting sun?",
      options: [
        "It overheats the cable",
        "Strong backlight turns faces into silhouettes and washes out the image",
        "It fills the hard drive faster",
        "It stops PoE from working",
      ],
      answer: 1,
      explanation:
        "Backlight hides the detail you need. Move the camera, or choose one with good WDR (wide dynamic range).",
    },
  ],
  "lesson-cctv-storage": [
    {
      question: "Which compression standard usually needs the least storage for the same picture quality?",
      options: ["MJPEG", "H.264", "H.265", "Uncompressed video"],
      answer: 2,
      explanation:
        "H.265 (HEVC) can use around half the bitrate of H.264 for similar quality, so the same drive holds more days of footage.",
    },
    {
      question: "A camera records continuously at 4 Mbps. Roughly how much storage does it use per day?",
      options: ["About 4 GB", "About 43 GB", "About 430 GB", "About 4 TB"],
      answer: 1,
      explanation:
        "4 Mbps ÷ 8 = 0.5 MB per second. Multiply by 86,400 seconds and you get 43,200 MB, about 43 GB a day.",
    },
    {
      question: "How can you get more days of recording without buying bigger drives?",
      options: [
        "Record on motion or events, and lower the bitrate on quiet cameras",
        "Turn off night vision",
        "Use longer cables",
        "Increase the frame rate",
      ],
      answer: 0,
      explanation:
        "Event recording, sensible frame rates, and H.265 all cut storage use. Raising the frame rate does the opposite.",
    },
  ],
  "lesson-solar-peak-sun-hours": [
    {
      question: "What does '5 peak sun hours' mean?",
      options: [
        "The sun shines for exactly 5 hours",
        "The day's solar energy equals 5 hours at 1,000 W per square metre",
        "Panels only work for 5 hours a day",
        "The inverter runs for 5 hours",
      ],
      answer: 1,
      explanation:
        "Peak sun hours express a whole day of sunlight as equivalent hours at the standard 1,000 W/m². Much of Kenya gets roughly 4.5 to 6.",
    },
    {
      question:
        "A 400 W panel at a site with 5 peak sun hours produces roughly how much energy per day, before losses?",
      options: ["400 Wh", "2,000 Wh (2 kWh)", "5,000 Wh", "20 kWh"],
      answer: 1,
      explanation:
        "400 W × 5 h = 2,000 Wh. Real output is lower after heat, dust, wiring, and inverter losses, often by 15–25%.",
    },
    {
      question: "Kenya sits on the equator. What tilt is commonly used for fixed panels?",
      options: [
        "Completely flat, for maximum output",
        "A low tilt of about 10–15°, so rain washes dust off",
        "60°, facing west",
        "Vertical, on a wall",
      ],
      answer: 1,
      explanation:
        "Near the equator the ideal angle is low, but a small tilt of around 10–15° lets rain clean the panels and stops water pooling.",
    },
  ],
  "lesson-solar-string-design": [
    {
      question: "Why check panel Voc at the coldest expected temperature when designing a string?",
      options: [
        "Voc drops in the cold",
        "Voc rises as cells get colder, and the string must stay below the inverter's maximum input voltage",
        "Cold panels produce no power",
        "It only matters for the batteries",
      ],
      answer: 1,
      explanation:
        "Panel voltage increases as temperature falls. Add up the cold-corrected Voc of every panel in series and keep it below the inverter or controller limit.",
    },
    {
      question: "Panels connected in series…",
      options: [
        "add their voltages, while the current stays the same",
        "add their currents, while the voltage stays the same",
        "add both voltage and current",
        "reduce the voltage",
      ],
      answer: 0,
      explanation: "Series adds voltage at the same current. Parallel adds current at the same voltage.",
    },
    {
      question: "What is the DC isolator between the array and the inverter for?",
      options: [
        "Boosting the voltage",
        "Disconnecting the array safely for maintenance or in an emergency",
        "Charging the batteries faster",
        "Measuring energy",
      ],
      answer: 1,
      explanation:
        "Panels are live whenever light falls on them. A DC isolator lets you disconnect the array from the inverter safely.",
    },
  ],
  "lesson-wind-cube-law": [
    {
      question: "If the wind speed doubles, how much more power is in the wind?",
      options: ["Twice as much", "Four times as much", "Eight times as much", "The same"],
      answer: 2,
      explanation:
        "Power in the wind rises with the cube of wind speed: 2³ = 8. Small increases in average wind speed make a big difference.",
    },
    {
      question: "What is the Betz limit?",
      options: [
        "The maximum height for a small turbine",
        "The highest share of the wind's power any turbine can capture, about 59%",
        "The minimum wind speed that starts a turbine",
        "The speed at which the brake engages",
      ],
      answer: 1,
      explanation:
        "No turbine can extract more than about 59.3% of the wind's kinetic energy. Real small turbines capture much less.",
    },
    {
      question: "Why mount small turbines on tall towers, well above nearby trees and buildings?",
      options: [
        "So people can see them",
        "Wind higher up is faster and less turbulent",
        "To shorten the cable run",
        "Short towers are not allowed",
      ],
      answer: 1,
      explanation:
        "Obstacles slow the wind and stir up turbulence. A common rule is to put the rotor at least 9 m above anything within about 150 m.",
    },
  ],
  "lesson-wind-dump-loads": [
    {
      question: "Why does a battery-charging wind turbine need a dump (diversion) load?",
      options: [
        "To store extra energy",
        "To keep the turbine loaded when the batteries are full, so it doesn't over-speed",
        "To power the anemometer",
        "To warm the tower",
      ],
      answer: 1,
      explanation:
        "An unloaded turbine can spin dangerously fast. The controller sends surplus power to a resistive dump load, such as a heating element.",
    },
    {
      question: "Most small turbines produce variable three-phase AC. What converts it for battery charging?",
      options: [
        "A step-up transformer",
        "A rectifier in, or before, the charge controller",
        "A DC isolator",
        "A surge arrester",
      ],
      answer: 1,
      explanation: "The rectifier turns the variable-frequency AC into DC that the controller can use to charge the batteries.",
    },
    {
      question: "Before climbing or lowering a turbine for maintenance, what must you do?",
      options: [
        "Wait for a windy day",
        "Stop the rotor with the brake or stop switch and secure it",
        "Disconnect only the dump load",
        "Raise the battery voltage",
      ],
      answer: 1,
      explanation:
        "A spinning rotor is dangerous and can generate high voltage. Brake it, secure it, and isolate the electrical system before starting work.",
    },
  ],
  "lesson-fail-safe-locking": [
    {
      question: "A maglock on an emergency exit route should be…",
      options: [
        "fail-secure, so it stays locked if the power fails",
        "fail-safe, releasing when power is lost or the fire alarm activates",
        "operated by a mechanical key only",
        "powered from the lighting circuit",
      ],
      answer: 1,
      explanation:
        "Maglocks are fail-safe: no power means unlocked. On escape routes they must release on power loss and on the fire alarm signal so people can get out.",
    },
    {
      question: "Which lock usually stays locked when the power is cut?",
      options: ["A magnetic lock", "A fail-secure electric strike", "A fail-safe electric strike", "An exit button"],
      answer: 1,
      explanation:
        "A fail-secure strike needs power to unlock, so the door stays locked in a power cut. It suits store rooms, not escape routes without a mechanical exit.",
    },
    {
      question: "Why fit a diode or suppressor across a lock coil?",
      options: [
        "To make the lock hold harder",
        "To absorb the voltage spike when the coil switches off, protecting the controller's relay",
        "To turn the lock into fail-secure",
        "To power the reader",
      ],
      answer: 1,
      explanation:
        "Switching off a coil causes a back-EMF spike. A diode on DC locks, or a varistor, suppresses it and protects the relay contacts.",
    },
  ],
  "lesson-rfid-nfc-credentials": [
    {
      question: "What is the main security weakness of 125 kHz proximity cards such as EM4100?",
      options: [
        "They are too expensive",
        "They have no encryption, so they are easy to copy",
        "They only work with phones",
        "They need batteries",
      ],
      answer: 1,
      explanation:
        "Basic 125 kHz cards send a fixed ID that cheap copiers can clone. 13.56 MHz cards such as MIFARE DESFire use encryption.",
    },
    {
      question: "NFC on smartphones uses the same frequency as most smart cards. Which frequency is it?",
      options: ["125 kHz", "13.56 MHz", "433 MHz", "2.4 GHz"],
      answer: 1,
      explanation:
        "NFC runs at 13.56 MHz, like ISO 14443 smart cards, so many modern readers accept both cards and phones.",
    },
    {
      question: "Why is OSDP preferred over Wiegand for new reader installations?",
      options: [
        "It needs fewer screws",
        "It is two-way and can be encrypted, so the controller can supervise readers and detect tampering",
        "It runs over mains cable",
        "Wiegand readers are banned",
      ],
      answer: 1,
      explanation:
        "Wiegand sends unencrypted data one way and can be tapped. OSDP Secure Channel encrypts traffic and lets the controller monitor each reader.",
    },
  ],
  "lesson-biometrics-facial-recognition": [
    {
      question: "What does liveness detection on a facial recognition terminal protect against?",
      options: [
        "Poor lighting",
        "Spoofing with a photo, video, or mask",
        "Users forgetting their cards",
        "Network outages",
      ],
      answer: 1,
      explanation:
        "Liveness checks, often using infrared or 3D depth sensing, confirm that a real face is present rather than a printed photo or a screen.",
    },
    {
      question: "If you make a fingerprint reader's matching threshold stricter, what usually happens?",
      options: [
        "False accepts fall, but false rejects rise",
        "False accepts and false rejects both rise",
        "Nothing changes",
        "Users no longer need to enrol",
      ],
      answer: 0,
      explanation:
        "Stricter matching lets fewer impostors in (lower FAR) but turns away more genuine users (higher FRR). Tune it to the risk at each door.",
    },
    {
      question: "How does Kenya's Data Protection Act, 2019 treat fingerprints and face templates?",
      options: [
        "As public information",
        "As sensitive personal data that needs a lawful basis, safeguards, and clear notice to users",
        "They are outside the Act",
        "They can be shared freely with suppliers",
      ],
      answer: 1,
      explanation:
        "Biometric data is sensitive personal data. Collect only what you need, tell users how it is used, store it securely, and honour requests to delete it.",
    },
  ],
};
