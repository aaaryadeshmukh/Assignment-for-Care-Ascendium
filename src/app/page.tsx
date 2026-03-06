"use client";

import { FormProvider } from "@/context/FormContext";
import MultiStepForm from "@/components/MultiStepForm";

export default function HomePage() {
  return (
    <FormProvider>
      <MultiStepForm />
    </FormProvider>
  );
}
