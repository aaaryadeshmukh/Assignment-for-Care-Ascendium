"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useEffect,
  useRef,
} from "react";
import type { FormData, FormErrors } from "@/lib/types";
import { saveDraft, loadDraft } from "@/lib/draft";

// ─── State ───────────────────────────────────────────────────────────
interface FormState {
  currentStep: number;
  formData: Partial<FormData>;
  errors: FormErrors;
  isSubmitting: boolean;
  draftLoaded: boolean;
}

const initialFormData: Partial<FormData> = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  street: "",
  city: "",
  state: "",
  zipCode: "",
  newsletter: false,
  interests: [],
  bio: "",
};

const initialState: FormState = {
  currentStep: 0,
  formData: { ...initialFormData },
  errors: {},
  isSubmitting: false,
  draftLoaded: false,
};

// ─── Actions ─────────────────────────────────────────────────────────
type FormAction =
  | { type: "SET_FIELD"; field: keyof FormData; value: FormData[keyof FormData] }
  | { type: "SET_STEP"; step: number }
  | { type: "SET_ERRORS"; errors: FormErrors }
  | { type: "CLEAR_ERRORS" }
  | { type: "LOAD_DRAFT"; data: Partial<FormData> }
  | { type: "SET_SUBMITTING"; isSubmitting: boolean }
  | { type: "RESET" };

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case "SET_FIELD":
      return {
        ...state,
        formData: { ...state.formData, [action.field]: action.value },
        // Clear the error for this field when user modifies it
        errors: { ...state.errors, [action.field]: undefined },
      };
    case "SET_STEP":
      return { ...state, currentStep: action.step, errors: {} };
    case "SET_ERRORS":
      return { ...state, errors: action.errors };
    case "CLEAR_ERRORS":
      return { ...state, errors: {} };
    case "LOAD_DRAFT":
      return {
        ...state,
        formData: { ...initialFormData, ...action.data },
        draftLoaded: true,
      };
    case "SET_SUBMITTING":
      return { ...state, isSubmitting: action.isSubmitting };
    case "RESET":
      return { ...initialState, draftLoaded: true };
    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────
interface FormContextValue {
  state: FormState;
  setField: (field: keyof FormData, value: FormData[keyof FormData]) => void;
  setStep: (step: number) => void;
  setErrors: (errors: FormErrors) => void;
  clearErrors: () => void;
  setSubmitting: (v: boolean) => void;
  resetForm: () => void;
}

const FormContext = createContext<FormContextValue | null>(null);

export function useFormContext(): FormContextValue {
  const ctx = useContext(FormContext);
  if (!ctx) {
    throw new Error("useFormContext must be used within <FormProvider>");
  }
  return ctx;
}

// ─── Provider ────────────────────────────────────────────────────────
export function FormProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const isInitialMount = useRef(true);

  // Load draft on mount
  useEffect(() => {
    const draft = loadDraft();
    if (draft && Object.keys(draft).length > 0) {
      dispatch({ type: "LOAD_DRAFT", data: draft });
    } else {
      dispatch({ type: "LOAD_DRAFT", data: {} });
    }
  }, []);

  // Auto-save draft whenever formData changes (skip the initial mount)
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    saveDraft(state.formData);
  }, [state.formData]);

  const setField = useCallback(
    (field: keyof FormData, value: FormData[keyof FormData]) => {
      dispatch({ type: "SET_FIELD", field, value });
    },
    []
  );

  const setStep = useCallback((step: number) => {
    dispatch({ type: "SET_STEP", step });
  }, []);

  const setErrors = useCallback((errors: FormErrors) => {
    dispatch({ type: "SET_ERRORS", errors });
  }, []);

  const clearErrors = useCallback(() => {
    dispatch({ type: "CLEAR_ERRORS" });
  }, []);

  const setSubmitting = useCallback((v: boolean) => {
    dispatch({ type: "SET_SUBMITTING", isSubmitting: v });
  }, []);

  const resetForm = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  return (
    <FormContext.Provider
      value={{
        state,
        setField,
        setStep,
        setErrors,
        clearErrors,
        setSubmitting,
        resetForm,
      }}
    >
      {children}
    </FormContext.Provider>
  );
}
