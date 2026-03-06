import type { FormData } from "./types";

const STORAGE_KEY = "multistep-form-draft";

/**
 * Save form data to localStorage as a draft.
 */
export function saveDraft(data: Partial<FormData>): void {
  try {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  } catch (error) {
    console.warn("Failed to save draft:", error);
  }
}

/**
 * Load a previously saved draft from localStorage.
 * Returns null if no draft exists or it's corrupted.
 */
export function loadDraft(): Partial<FormData> | null {
  try {
    if (typeof window !== "undefined") {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as Partial<FormData>;
      }
    }
  } catch (error) {
    console.warn("Failed to load draft:", error);
  }
  return null;
}

/**
 * Clear the saved draft from localStorage.
 */
export function clearDraft(): void {
  try {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch (error) {
    console.warn("Failed to clear draft:", error);
  }
}
