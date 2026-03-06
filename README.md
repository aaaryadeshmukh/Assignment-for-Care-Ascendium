# Multi-Step Registration Form

A modern, multi-step registration form built with **Next.js (App Router)**, **React 19**, **TypeScript**, **Material UI**, and **Zod** validation. This project demonstrates best practices for multi-step form handling, state management, draft persistence, and server-side submission.

> **GitHub Repo**: [https://github.com/aaaryadeshmukh/Assignment-for-Care-Ascendium](https://github.com/aaaryadeshmukh/Assignment-for-Care-Ascendium)
>
> **Live Demo**: [https://assignment-for-care-ascendium.vercel.app/](https://assignment-for-care-ascendium.vercel.app/)

---

## Features

- **Multi-Step Navigation** — 4-step wizard with a Material UI `Stepper` and Back/Next buttons.
- **Per-Step Validation** — Each step is validated individually using Zod schemas before the user can proceed.
- **Draft Auto-Save** — Form data is automatically saved to `localStorage` on every change and restored on page reload.
- **Review & Submit** — Final review step displays a read-only summary with "Edit" buttons to jump back to any step.
- **Server Action Submission** — The form is submitted via a Next.js Server Action with full server-side Zod re-validation and a simulated 2-second network delay.
- **Clean Architecture** — Modular, small components with strict TypeScript types and a `useReducer`-based React Context for state management.
- **Modern UI** — Material UI v7 with a custom indigo/pink theme, Inter font, gradient header, and responsive layout.

---

## Tech Stack

| Layer            | Technology                             |
| ---------------- | -------------------------------------- |
| Framework        | Next.js 16 (App Router)                |
| UI Library       | React 19                               |
| Language         | TypeScript 5                           |
| Component Library| Material UI (MUI) v7                   |
| Validation       | Zod v4                                 |
| State Management | React Context API + `useReducer`       |
| Styling          | Emotion (via MUI) + CSS-in-JS          |
| Draft Storage    | `localStorage`                         |

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18.17
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd <project-folder>

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Script          | Description                                |
| --------------- | ------------------------------------------ |
| `npm run dev`   | Start the development server               |
| `npm run build` | Create an optimized production build        |
| `npm run start` | Serve the production build                 |
| `npm run lint`  | Run ESLint checks                          |

---

## Architecture

```
src/
├── actions/            # Next.js Server Actions
│   └── submitForm.ts   # Validates & handles final submission
├── app/                # App Router pages
│   ├── layout.tsx      # Root layout (ThemeRegistry + fonts)
│   ├── page.tsx        # Home page → renders MultiStepForm
│   └── success/
│       └── page.tsx    # Post-submission success page
├── components/
│   ├── ThemeRegistry.tsx    # MUI + Emotion SSR setup
│   ├── MultiStepForm.tsx    # Main orchestrator (Stepper + navigation logic)
│   ├── FormNavigation.tsx   # Back / Next / Submit buttons
│   ├── steps/
│   │   ├── PersonalInfoStep.tsx
│   │   ├── AddressStep.tsx
│   │   ├── PreferencesStep.tsx
│   │   └── ReviewStep.tsx
│   └── ui/
│       └── FieldError.tsx   # Reusable error message component
├── context/
│   └── FormContext.tsx      # React Context + useReducer for form state
└── lib/
    ├── schemas.ts           # Zod schemas (per-step + full)
    ├── types.ts             # TypeScript types & step config
    └── draft.ts             # localStorage save/load/clear helpers
```

### State Management Flow

```
FormProvider (Context + useReducer)
  ├── State: { currentStep, formData, errors, isSubmitting, draftLoaded }
  ├── Auto-saves to localStorage on every formData change
  ├── Loads draft from localStorage on mount
  └── Exposes: setField, setStep, setErrors, clearErrors, setSubmitting, resetForm
```

### Validation Strategy

1. **Client-Side (per step)**: When the user clicks "Next", the current step's Zod schema validates only the fields for that step. Errors are displayed inline on the relevant fields.
2. **Server-Side (full form)**: The Server Action re-validates the entire form data using the merged `fullFormSchema` before processing.

### Draft Persistence

- **Auto-save**: A `useEffect` in `FormProvider` saves `state.formData` to `localStorage` every time it changes (debounced by React's batching).
- **Auto-restore**: On mount, `loadDraft()` checks for existing data and hydrates the form.
- **Clear on submit**: After a successful submission, `clearDraft()` removes the stored data.

---

## Design Decisions

| Decision | Rationale |
| --- | --- |
| `useReducer` over `useState` | Centralized, predictable state transitions for complex form state |
| Per-step Zod schemas | Validates only visible fields, better UX than validating everything at once |
| Server Action over API Route | Colocated, type-safe, and leverages Next.js built-in capabilities |
| Emotion SSR cache | Required for MUI + App Router to avoid FOUC (Flash of Unstyled Content) |
| Auto-save draft | Prevents data loss on accidental navigation or page refresh |

---

## License

MIT
