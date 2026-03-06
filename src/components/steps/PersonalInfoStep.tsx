"use client";

import React from "react";
import { TextField, Typography, Box } from "@mui/material";
import { useFormContext } from "@/context/FormContext";
import type { FormData } from "@/lib/types";

const fields: { name: keyof FormData; label: string; type?: string }[] = [
  { name: "firstName", label: "First Name" },
  { name: "lastName", label: "Last Name" },
  { name: "email", label: "Email Address", type: "email" },
  { name: "phone", label: "Phone Number", type: "tel" },
];

export default function PersonalInfoStep() {
  const { state, setField } = useFormContext();

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ mb: 1 }}>
        Personal Information
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Please provide your basic contact details.
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
        {fields.map(({ name, label, type }) => (
          <TextField
            key={name}
            id={`field-${name}`}
            label={label}
            type={type ?? "text"}
            value={(state.formData[name] as string) ?? ""}
            onChange={(e) => setField(name, e.target.value)}
            error={!!state.errors[name]}
            helperText={state.errors[name] ?? " "}
            slotProps={{
              formHelperText: {
                sx: { minHeight: "1.25em" },
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
