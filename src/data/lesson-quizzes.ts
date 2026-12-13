import { courseLessonQuizzes } from "@/data/course-lessons";

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

/** Knowledge checks shown under a lesson, keyed by tutor content id. */
export const lessonQuizzes: Record<string, QuizQuestion[]> = {
  "lesson-control-board-wiring": [
    {
      question:
        "Before touching the terminals on a gate control board, what should you do first?",
      options: [
        "Run the gate once to check direction",
        "Isolate mains power and confirm it is dead with a tester",
        "Disconnect the batteries only",
        "Set the board to manual mode",
      ],
      answer: 1,
      explanation:
        "Always isolate and prove dead. Backup batteries can still be live, so disconnect those too before working.",
    },
    {
      question:
        "The gate opens when it should close. What is the quickest correct fix?",
      options: [
        "Swap the motor direction wires (or use the board's direction setting)",
        "Swap the live and neutral on the supply",
        "Re-learn the remote transmitters",
        "Reverse the photocell wiring",
      ],
      answer: 0,
      explanation:
        "Motor direction is set by the motor leads or a direction setting on the board. Never swap the supply polarity.",
    },
    {
      question: "Why do installers keep low-voltage control cables apart from mains cables?",
      options: [
        "It makes the trench narrower",
        "Mains cables need more sunlight",
        "To avoid induced interference and false triggers on safety inputs",
        "Control cables are heavier",
      ],
      answer: 2,
      explanation:
        "Mains cables running alongside signal cables can induce noise, causing photocells or push-buttons to misfire.",
    },
  ],
  "lesson-limit-switches": [
    {
      question: "What is the main job of a limit switch on a sliding gate?",
      options: [
        "Detect cars in the gate path",
        "Tell the controller the gate has reached fully open or fully closed",
        "Measure motor temperature",
        "Count how many times the gate opens",
      ],
      answer: 1,
      explanation:
        "Limit switches mark the travel end-points so the motor stops in the right place.",
    },
    {
      question:
        "A car is in the gateway while the gate is closing. What should the photocells make the gate do?",
      options: [
        "Speed up to finish closing",
        "Stop and stay stopped forever",
        "Stop and reverse to open",
        "Sound an alarm only",
      ],
      answer: 2,
      explanation:
        "Safety beams interrupt the closing cycle and reverse the gate so it cannot crush a vehicle or person.",
    },
    {
      question: "Photocells keep false-triggering in the late afternoon. What is a likely cause?",
      options: [
        "Direct sunlight hitting the receiver",
        "The remote battery is low",
        "The rack is misaligned",
        "The gate is too light",
      ],
      answer: 0,
      explanation:
        "Low sun can blind a receiver. Swap transmitter and receiver sides or fit a hood so the receiver faces away from the sun.",
    },
  ],
  ...courseLessonQuizzes,
};
