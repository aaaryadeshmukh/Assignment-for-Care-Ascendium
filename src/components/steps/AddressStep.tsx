"use client";

import React from "react";
import { TextField, Typography, Box } from "@mui/material";
import { useFormContext } from "@/context/FormContext";
import type { FormData } from "@/lib/types";

const fields: { name: keyof FormData; label: string }[] = [
  { name: "street", label: "Street Address" },
  { name: "city", label: "City" },
  { name: "state", label: "State / Province" },
  { name: "zipCode", label: "ZIP / Postal Code" },
];

export default function AddressStep() {
  const { state, setField } = useFormContext();

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ mb: 1 }}>
        Address Details
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Enter your current residential address.
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
        {fields.map(({ name, label }) => (
          <TextField
            key={name}
            id={`field-${name}`}
            label={label}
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
