import { z } from "zod";

// Step 1: Personal Information
export const personalInfoSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .max(50, "First name must be 50 characters or less"),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .max(50, "Last name must be 50 characters or less"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(
      /^\+?[\d\s\-()]{7,15}$/,
      "Please enter a valid phone number (7-15 digits)"
    ),
});

// Step 2: Address Details
export const addressSchema = z.object({
  street: z
    .string()
    .min(1, "Street address is required")
    .max(100, "Street address must be 100 characters or less"),
  city: z
    .string()
    .min(1, "City is required")
    .max(50, "City must be 50 characters or less"),
  state: z
    .string()
    .min(1, "State is required")
    .max(50, "State must be 50 characters or less"),
  zipCode: z
    .string()
    .min(1, "ZIP code is required")
    .regex(/^\d{5,6}$/, "Please enter a valid ZIP code (5-6 digits)"),
});

// Step 3: Preferences
export const preferencesSchema = z.object({
  newsletter: z.boolean().default(false),
  interests: z
    .array(z.string())
    .min(1, "Please select at least one interest"),
  bio: z
    .string()
    .max(500, "Bio must be 500 characters or less")
    .optional()
    .default(""),
});

// Combined schema for full form validation (used by the Server Action)
export const fullFormSchema = personalInfoSchema
  .merge(addressSchema)
  .merge(preferencesSchema);

// Per-step schema lookup
export const stepSchemas = [
  personalInfoSchema,
  addressSchema,
  preferencesSchema,
] as const;

// Available interest options
export const INTEREST_OPTIONS = [
  "Technology",
  "Design",
  "Business",
  "Science",
  "Health & Fitness",
  "Music",
  "Travel",
  "Photography",
  "Gaming",
  "Cooking",
  "Reading",
  "Sports",
] as const;
