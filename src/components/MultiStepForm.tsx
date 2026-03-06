"use client";

import React, { useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Typography,
  Snackbar,
  Alert,
  Fade,
  Chip,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import PersonalInfoStep from "@/components/steps/PersonalInfoStep";
import AddressStep from "@/components/steps/AddressStep";
import PreferencesStep from "@/components/steps/PreferencesStep";
import ReviewStep from "@/components/steps/ReviewStep";
import FormNavigation from "@/components/FormNavigation";
import { useFormContext } from "@/context/FormContext";
import { stepSchemas } from "@/lib/schemas";
import { clearDraft } from "@/lib/draft";
import { submitForm } from "@/actions/submitForm";
import { STEPS } from "@/lib/types";
import type { FormErrors } from "@/lib/types";

const stepComponents = [
  PersonalInfoStep,
  AddressStep,
  PreferencesStep,
  ReviewStep,
];

export default function MultiStepForm() {
  const router = useRouter();
  const { state, setStep, setErrors, setSubmitting, clearErrors, resetForm } =
    useFormContext();

  const [snackbar, setSnackbar] = React.useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  // Validate the current step and return true if valid
  const validateCurrentStep = useCallback((): boolean => {
    const schema = stepSchemas[state.currentStep];
    if (!schema) return true; // Review step has no schema

    const result = schema.safeParse(state.formData);
    if (result.success) {
      clearErrors();
      return true;
    }

    const fieldErrors: FormErrors = {};
    for (const issue of result.error.issues) {
      const fieldName = issue.path[0] as keyof FormErrors;
      if (!fieldErrors[fieldName]) {
        fieldErrors[fieldName] = issue.message;
      }
    }
    setErrors(fieldErrors);
    return false;
  }, [state.currentStep, state.formData, setErrors, clearErrors]);

  const handleNext = useCallback(() => {
    if (validateCurrentStep()) {
      setStep(state.currentStep + 1);
    }
  }, [validateCurrentStep, setStep, state.currentStep]);

  const handleBack = useCallback(() => {
    setStep(state.currentStep - 1);
  }, [setStep, state.currentStep]);

  const handleSubmit = useCallback(async () => {
    setSubmitting(true);
    try {
      const response = await submitForm(
        state.formData as Record<string, unknown>
      );

      if (response.success) {
        clearDraft();
        resetForm();
        router.push("/success");
      } else {
        setSnackbar({
          open: true,
          message: response.message,
          severity: "error",
        });
      }
    } catch {
      setSnackbar({
        open: true,
        message: "An unexpected error occurred. Please try again.",
        severity: "error",
      });
    } finally {
      setSubmitting(false);
    }
  }, [state.formData, setSubmitting, resetForm, router]);

  const CurrentStepComponent = stepComponents[state.currentStep];

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 720,
        mx: "auto",
        mt: { xs: 2, md: 5 },
        px: { xs: 2, md: 0 },
        pb: 6,
      }}
    >
      {/* Header */}
      <Box sx={{ mb: 4, textAlign: "center" }}>
        <Typography
          variant="h4"
          component="h1"
          sx={{
            background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            mb: 1,
          }}
        >
          Registration Form
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Please complete all steps to submit your application
        </Typography>
      </Box>

      {/* Stepper */}
      <Stepper
        activeStep={state.currentStep}
        alternativeLabel
        sx={{
          mb: 4,
          "& .MuiStepConnector-line": {
            borderTopWidth: 3,
            borderRadius: 1,
          },
        }}
      >
        {STEPS.map((step, idx) => (
          <Step key={step.label} completed={idx < state.currentStep}>
            <StepLabel>{step.label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {/* Draft indicator */}
      {state.draftLoaded && (
        <Fade in>
          <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
            <Chip
              icon={<SaveIcon />}
              label="Draft auto-saved"
              size="small"
              variant="outlined"
              color="primary"
              sx={{ fontSize: "0.75rem" }}
            />
          </Box>
        </Fade>
      )}

      {/* Step Content */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 4 },
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <CurrentStepComponent />

        <FormNavigation
          currentStep={state.currentStep}
          totalSteps={STEPS.length}
          isSubmitting={state.isSubmitting}
          onBack={handleBack}
          onNext={handleNext}
          onSubmit={handleSubmit}
        />
      </Paper>

      {/* Snackbar for errors */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
