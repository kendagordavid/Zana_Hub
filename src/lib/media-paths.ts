/**
 * Each URL is a real photograph chosen to show the subject of that section.
 * People and learning photos are Kenyan (RVTTI Eldoret, iHub and KNLS Nairobi)
 * and served from /public so they load fast and never hit a rate limit.
 * Pinterest CDN for gate hardware; Wikimedia for other equipment and sites.
 * Credit for every Kenyan photo lives in `photoCredits` and on /credits.
 */

const pin = (id: string) => `https://i.pinimg.com/736x/${id}.jpg`;

const wiki = (path: string) =>
  `https://upload.wikimedia.org/wikipedia/commons/${path}`;

const slidingGateMotor = pin("b3/d3/43/b3d3431a1ba360fa7cce7400ebb0648b");
const telescopicSlidingGate = pin("08/c6/c5/08c6c573488080b8d68fe3801598c4c4");
const swingArmOnGate = pin("86/4d/3d/864d3d74f85c5086da83846da57e030a");
const swingMotorPair = pin("c0/1d/fa/c01dfa99a518db6e63dd36a4262c2f17");
const gateRemote = pin("fd/bd/75/fdbd75fb4dbdf2187e19665d973d62ef");

const hotelRevolvingDoor = wiki(
  "thumb/4/49/Sarajevo_Hotel-Bristol_Revolving-Door_2011-10-25.jpg/1280px-Sarajevo_Hotel-Bristol_Revolving-Door_2011-10-25.jpg",
);
const officeSlidingDoors = wiki("1/1a/Front_Doors_of_the_WIPO_New_Building.jpg");
const photocell = wiki(
  "thumb/9/92/SICK_WL12G-3B2531_Photoelectric_reflex_switch_angled1.png/1280px-SICK_WL12G-3B2531_Photoelectric_reflex_switch_angled1.png",
);
const multimeter = wiki("9/9a/Digital_Multimeter.jpg");
const fingerprintReader = wiki(
  "8/8b/Physical_security_access_control_with_a_fingerprint_scanner.jpg",
);
const magneticLock = wiki("thumb/2/2c/Magnetic_Lock.jpg/1280px-Magnetic_Lock.jpg");
const plcCabinet = wiki("e/e0/Electrical-engineer-control-plc.jpg");
const circuitBoard = wiki("c/cc/Printed_Circuit_Board_9990.jpg");
const nairobiCbd = wiki("thumb/2/28/Nairobi_CBD.jpg/960px-Nairobi_CBD.jpg");

const kenya = (file: string) => `/images/kenya/${file}.jpg`;

const traineesInWorkshop = kenya("trainees-building-lab-rvtti");
const technicianAtLathe = kenya("technician-cnc-lathe-rvtti");
const facilitatorTraining = kenya("facilitator-training-nairobi");
const graduandsCeremony = kenya("graduands-rvtti");
const studentOnLaptop = kenya("student-learning-laptop");
const learnerAtIhub = kenya("learner-laptop-ihub-nairobi");
const codersAtIhub = kenya("coders-ihub-nairobi");
const technicianInHardHat = kenya("technician-hard-hat-network");
const fieldInstallationTeam = kenya("field-installation-team");

export const courseImages: Record<string, string> = {
  "gate-automation": "/images/gates/sliding-gate.jpg",
  "plc-basics-access-control": technicianAtLathe,
  "electrical-safety-installers": technicianInHardHat,
  "iot-smart-access-systems": learnerAtIhub,
};

export const trainingImages: Record<string, string> = {
  "door-automation-certification": graduandsCeremony,
  "access-control-bootcamp": codersAtIhub,
};

export const projectImages: Record<string, string> = {
  "warehouse-access-system": fingerprintReader,
  "hotel-revolving-door": hotelRevolvingDoor,
  "office-building-entrance": officeSlidingDoors,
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
    "automatic-sliding-door-operator": {
      image: officeSlidingDoors,
      images: [officeSlidingDoors],
    },
    "fingerprint-access-terminal": {
      image: fingerprintReader,
      images: [fingerprintReader],
    },
    "magnetic-door-lock-280kg": {
      image: magneticLock,
      images: [magneticLock],
    },
    "plc-trainer-kit": {
      image: plcCabinet,
      images: [plcCabinet],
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
  hero: traineesInWorkshop,
  consultancyHero: fieldInstallationTeam,
  gateOnlineLearning: studentOnLaptop,
  gatePracticalDay: traineesInWorkshop,
  contactLocation: nairobiCbd,
  aboutTeam: facilitatorTraining,
} as const;

/** Attribution for the Creative Commons photos (required by their licences). */
export const photoCredits = [
  { image: traineesInWorkshop, title: "Trainees in the building lab at RVTTI, Eldoret", author: "Shadychiri", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Bce_lab.jpg" },
  { image: technicianAtLathe, title: "Technician at a CNC lathe, RVTTI mechanical lab", author: "Shadychiri", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Lathe_machinist.jpg" },
  { image: facilitatorTraining, title: "Facilitator-led training at KNLS Buruburu, Nairobi", author: "Yganyana", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Ann_facilitating_the_Wikimedia_Commons_mobile_photography_training_for_Cohort_8_at_KNLS,_Buruburu_June_2026.jpg" },
  { image: graduandsCeremony, title: "Graduands at the RVTTI 9th graduation", author: "Tapkei Kimutai", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Graduands_during_RVTTI_9th_Graduation.jpg" },
  { image: studentOnLaptop, title: "A student learning on a laptop", author: "Jaokov", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:A_student_reading_from_a_laptop.jpg" },
  { image: learnerAtIhub, title: "Learner at the iHub, Nairobi", author: "Erik (HASH) Hersman", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:RHoK_Nairobi,_Kenya_-_4671462026.jpg" },
  { image: codersAtIhub, title: "Hackathon participants at the iHub, Nairobi", author: "Erik (HASH) Hersman", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:RHoK_Nairobi,_Kenya_-_4670834519.jpg" },
  { image: fieldInstallationTeam, title: "Technicians on a field installation in Kenya", author: "Synjagu", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Dam_Liner_Fixing_Activity_12.jpg" },
  { image: technicianInHardHat, title: "Technicians installing network equipment", author: "DavidMakai 254", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:InformationTechnologyWork_01.jpg" },
  { image: "/images/gates/roller-shutter.jpg", title: "Roller shutter doors on a shopfront", author: "Downtowngal", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Roll_shutters.jpg" },
] as const;
