"use server";

import { fullFormSchema } from "@/lib/schemas";
import type { SubmitResponse } from "@/lib/types";

export async function submitForm(
  data: Record<string, unknown>
): Promise<SubmitResponse> {
  // 1. Validate on the server side
  const result = fullFormSchema.safeParse(data);

  if (!result.success) {
    const firstError = result.error.issues[0];
    return {
      success: false,
      message: `Validation failed: ${firstError.path.join(".")} — ${firstError.message}`,
    };
  }

  // 2. Simulate network delay (2 seconds)
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // 3. In a real app you would persist to a database here.
  //    We log the validated data for demonstration purposes.
  console.log("✅ Form submitted successfully:", result.data);

  return {
    success: true,
    message: "Your application has been submitted successfully!",
  };
}
