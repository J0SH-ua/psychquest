import { describe, expect, it } from "vitest";
import {
  createUserFlashcardSchema,
  reviewFlashcardSchema,
  startAttemptSchema,
} from "./schemas";

const cardId = "e4000000-0000-4000-8000-000000000001";
const challengeId = "e4000000-0000-4000-8000-000000000002";

describe("challenge timer selection", () => {
  it("accepts valid per-attempt timer overrides while leaving the default optional", () => {
    expect(startAttemptSchema.parse({ mode: "challenge", challengeId })).toMatchObject({
      mode: "challenge",
      challengeId,
    });
    expect(
      startAttemptSchema.safeParse({ mode: "challenge", challengeId, timeLimitSeconds: 60 }).success,
    ).toBe(true);
    expect(
      startAttemptSchema.safeParse({ mode: "challenge", challengeId, timeLimitSeconds: 3600 }).success,
    ).toBe(true);
  });

  it("rejects timers outside 60–3600 whole seconds", () => {
    for (const timeLimitSeconds of [59, 3601, 120.5]) {
      expect(
        startAttemptSchema.safeParse({ mode: "challenge", challengeId, timeLimitSeconds }).success,
      ).toBe(false);
    }
  });
});

describe("private flashcard validation", () => {
  it("accepts basic cards and normalizes their optional deck fields", () => {
    expect(
      createUserFlashcardSchema.parse({
        cardType: "basic",
        front: "  Prompt  ",
        back: "  Answer  ",
      }),
    ).toMatchObject({
      moduleId: null,
      cardType: "basic",
      front: "Prompt",
      back: "Answer",
      choices: [],
    });
  });

  it("requires a unique multiple-choice list containing the correct answer", () => {
    const valid = createUserFlashcardSchema.safeParse({
      cardType: "multiple_choice",
      front: "Which is the best example?",
      back: "Retrieval",
      choices: ["Encoding", "Retrieval"],
    });
    expect(valid.success).toBe(true);

    const duplicate = createUserFlashcardSchema.safeParse({
      cardType: "multiple_choice",
      front: "Choose one",
      back: "A",
      choices: ["A", "a"],
    });
    expect(duplicate.success).toBe(false);
  });

  it("accepts either supported fill-in-the-blank marker and rejects an unmarked prompt", () => {
    for (const front of ["Memory stores [blank]", "Memory stores ___"]) {
      expect(
        createUserFlashcardSchema.safeParse({
          cardType: "fill_blank",
          front,
          back: "information",
        }).success,
      ).toBe(true);
    }

    expect(
      createUserFlashcardSchema.safeParse({
        cardType: "fill_blank",
        front: "Memory stores information",
        back: "information",
      }).success,
    ).toBe(false);
  });

  it("requires exactly one review-card identifier", () => {
    expect(
      reviewFlashcardSchema.safeParse({ personalFlashcardId: cardId, result: "know" }).success,
    ).toBe(true);
    expect(reviewFlashcardSchema.safeParse({ result: "know" }).success).toBe(false);
    expect(
      reviewFlashcardSchema.safeParse({
        keyTermId: cardId,
        manualFlashcardId: cardId,
        result: "know",
      }).success,
    ).toBe(false);
  });
});
