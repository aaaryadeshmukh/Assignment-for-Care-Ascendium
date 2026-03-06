"use client";

import React from "react";
import {
  TextField,
  Typography,
  Box,
  FormControlLabel,
  Checkbox,
  Autocomplete,
  Chip,
} from "@mui/material";
import { useFormContext } from "@/context/FormContext";
import { INTEREST_OPTIONS } from "@/lib/schemas";

export default function PreferencesStep() {
  const { state, setField } = useFormContext();

  const interests = (state.formData.interests as string[]) ?? [];
  const newsletter = (state.formData.newsletter as boolean) ?? false;
  const bio = (state.formData.bio as string) ?? "";

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ mb: 1 }}>
        Preferences
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Tell us about your interests and preferences.
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
        {/* Newsletter opt-in */}
        <FormControlLabel
          control={
            <Checkbox
              id="field-newsletter"
              checked={newsletter}
              onChange={(e) => setField("newsletter", e.target.checked)}
              color="primary"
            />
          }
          label="Subscribe to our newsletter"
        />

        {/* Interests multi-select */}
        <Autocomplete
          multiple
          id="field-interests"
          options={[...INTEREST_OPTIONS]}
          value={interests}
          onChange={(_, newValue) => setField("interests", newValue)}
          renderTags={(value, getTagProps) =>
            value.map((option, index) => {
              const { key, ...rest } = getTagProps({ index });
              return (
                <Chip
                  key={key}
                  label={option}
                  size="small"
                  color="primary"
                  variant="outlined"
                  {...rest}
                />
              );
            })
          }
          renderInput={(params) => (
            <TextField
              {...params}
              label="Interests"
              placeholder="Select your interests"
              error={!!state.errors.interests}
              helperText={state.errors.interests ?? " "}
            />
          )}
        />

        {/* Bio */}
        <TextField
          id="field-bio"
          label="Short Bio (optional)"
          multiline
          rows={4}
          value={bio}
          onChange={(e) => setField("bio", e.target.value)}
          error={!!state.errors.bio}
          helperText={
            state.errors.bio ?? `${bio.length}/500 characters`
          }
          slotProps={{
            formHelperText: {
              sx: { minHeight: "1.25em" },
            },
          }}
        />
      </Box>
    </Box>
  );
}
