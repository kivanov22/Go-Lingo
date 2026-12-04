import type { LanguageCode, Unit } from "@/types/learning";

import { topics } from "./lesson-topics";

/** The two greeting lessons followed by the topic lessons (see lessons.ts) */
function createLessonIds(code: LanguageCode): string[] {
  return [
    `${code}-greetings-audio`,
    `${code}-greetings-vocab`,
    ...topics.map((topic) => `${code}-${topic.key}`),
  ];
}

function createUnit(code: LanguageCode): Unit {
  return {
    id: `${code}-unit-1`,
    languageCode: code,
    order: 1,
    title: "Everyday Basics",
    description: "Greetings, cafés, travel and the people around you.",
    lessonIds: createLessonIds(code),
  };
}

export const units: Unit[] = [
  createUnit("es"),
  createUnit("fr"),
  createUnit("de"),
  createUnit("ja"),
  createUnit("bg"),
];

export function getUnitsByLanguage(code: LanguageCode): Unit[] {
  return units
    .filter((unit) => unit.languageCode === code)
    .sort((a, b) => a.order - b.order);
}
