/**
 * Each URL is a real photograph chosen to show the subject of that section.
 * Pinterest CDN for gate hardware; Wikimedia and Unsplash for the rest.
 */

const pin = (id: string) => `https://i.pinimg.com/736x/${id}.jpg`;

const wiki = (path: string) =>
  `https://upload.wikimedia.org/wikipedia/commons/${path}`;

const unsplash = (photoId: string) =>
  `https://images.unsplash.com/photo-${photoId}?w=1200&q=80`;

const slidingGateMotor = pin("b3/d3/43/b3d3431a1ba360fa7cce7400ebb0648b");
const slidingMotorOnSite = pin("14/75/ab/1475ab9942474894d2bccac5c5f3c567");
const telescopicSlidingGate = pin("08/c6/c5/08c6c573488080b8d68fe3801598c4c4");
const swingArmOnGate = pin("86/4d/3d/864d3d74f85c5086da83846da57e030a");
const swingMotorPair = pin("c0/1d/fa/c01dfa99a518db6e63dd36a4262c2f17");
const gateRemote = pin("fd/bd/75/fdbd75fb4dbdf2187e19665d973d62ef");

const plcCabinet = wiki("e/e0/Electrical-engineer-control-plc.jpg");
const fingerprintReader = wiki(
  "8/8b/Physical_security_access_control_with_a_fingerprint_scanner.jpg",
);
const boomBarrier = wiki(
  "thumb/8/8b/A_boom_barrier_in_Arinsal.jpg/1280px-A_boom_barrier_in_Arinsal.jpg",
);
const hotelRevolvingDoor = wiki(
  "thumb/4/49/Sarajevo_Hotel-Bristol_Revolving-Door_2011-10-25.jpg/1280px-Sarajevo_Hotel-Bristol_Revolving-Door_2011-10-25.jpg",
);
const officeSlidingDoors = wiki("1/1a/Front_Doors_of_the_WIPO_New_Building.jpg");
const photocell = wiki(
  "thumb/9/92/SICK_WL12G-3B2531_Photoelectric_reflex_switch_angled1.png/1280px-SICK_WL12G-3B2531_Photoelectric_reflex_switch_angled1.png",
);
const multimeter = wiki("9/9a/Digital_Multimeter.jpg");
const rollerShutter = wiki(
  "4/4d/%E9%98%B2%E7%81%BD%E5%80%89%E5%BA%AB%E3%81%AE%E3%82%B7%E3%83%A3%E3%83%83%E3%82%BF%E3%83%BC.jpg",
);
const circuitBoard = wiki("c/cc/Printed_Circuit_Board_9990.jpg");
const factoryGate = wiki(
  "d/d3/Gate_to_Monckton_Road_Industrial_Estate_-_geograph.org.uk_-_7418902.jpg",
);
const nairobiCbd = wiki("thumb/2/28/Nairobi_CBD.jpg/960px-Nairobi_CBD.jpg");

const electricianAtWork = unsplash("1621905251189-08b45d6a269e");
const phoneUnlockingDoor = unsplash("1558002038-1055907df827");
const trainingTeam = unsplash("1531482615713-2afd69097998");

export const courseImages: Record<string, string> = {
  "introduction-to-gate-automation": slidingGateMotor,
  "plc-basics-access-control": plcCabinet,
  "electrical-safety-installers": electricianAtWork,
  "iot-smart-access-systems": phoneUnlockingDoor,
};

export const trainingImages: Record<string, string> = {
  "gate-installation-workshop": slidingMotorOnSite,
  "door-automation-certification": officeSlidingDoors,
  "access-control-bootcamp": fingerprintReader,
};

export const projectImages: Record<string, string> = {
  "residential-sliding-gate": slidingGateMotor,
  "warehouse-access-system": rollerShutter,
  "hotel-revolving-door": hotelRevolvingDoor,
  "office-building-entrance": officeSlidingDoors,
  "estate-community-gates": boomBarrier,
  "factory-security-gates": factoryGate,
};

export const productImages: Record<string, { image: string; images: string[] }> =
  {
    "sliding-gate-motor-600kg": {
      image: slidingGateMotor,
      images: [slidingGateMotor, telescopicSlidingGate],
    },
    "photocell-safety-beam": {
      image: photocell,
      images: [photocell],
    },
    "4-channel-remote": {
      image: gateRemote,
      images: [gateRemote],
    },
    "control-board-universal": {
      image: circuitBoard,
      images: [circuitBoard],
    },
    "installer-toolkit-pro": {
      image: multimeter,
      images: [multimeter],
    },
    "swing-gate-motor-pair": {
      image: swingMotorPair,
      images: [swingMotorPair, swingArmOnGate],
    },
  };

export const siteImages = {
  hero: electricianAtWork,
  consultancyHero: slidingMotorOnSite,
  contactLocation: nairobiCbd,
  aboutTeam: trainingTeam,
} as const;
