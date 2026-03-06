import { z } from "zod";
import {
  personalInfoSchema,
  addressSchema,
  preferencesSchema,
  fullFormSchema,
} from "./schemas";

export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type Address = z.infer<typeof addressSchema>;
export type Preferences = z.infer<typeof preferencesSchema>;
export type FormData = z.infer<typeof fullFormSchema>;

// Form field errors keyed by field name
export type FormErrors = Partial<Record<keyof FormData, string>>;

// Server Action response
export interface SubmitResponse {
  success: boolean;
  message: string;
}

// Step metadata
export interface StepConfig {
  label: string;
  description: string;
}

export const STEPS: StepConfig[] = [
  { label: "Personal Info", description: "Your basic details" },
  { label: "Address", description: "Where you live" },
  { label: "Preferences", description: "Your interests" },
  { label: "Review", description: "Review & submit" },
];
