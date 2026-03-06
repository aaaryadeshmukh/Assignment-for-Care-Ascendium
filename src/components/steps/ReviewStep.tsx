"use client";

import React from "react";
import {
  Typography,
  Box,
  Divider,
  Chip,
  IconButton,
  Paper,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import { useFormContext } from "@/context/FormContext";

interface SectionProps {
  title: string;
  stepIndex: number;
  children: React.ReactNode;
}

function Section({ title, stepIndex, children }: SectionProps) {
  const { setStep } = useFormContext();

  return (
    <Paper variant="outlined" sx={{ p: 2.5, mb: 2 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1.5,
        }}
      >
        <Typography variant="h6" sx={{ fontSize: "1.05rem" }}>
          {title}
        </Typography>
        <IconButton
          size="small"
          color="primary"
          onClick={() => setStep(stepIndex)}
          aria-label={`Edit ${title}`}
        >
          <EditIcon fontSize="small" />
        </IconButton>
      </Box>
      <Divider sx={{ mb: 1.5 }} />
      {children}
    </Paper>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <ListItem disablePadding sx={{ py: 0.3 }}>
      <ListItemText
        primary={label}
        secondary={value || "—"}
        slotProps={{
          primary: {
            variant: "body2",
            color: "text.secondary",
            fontWeight: 500,
          },
          secondary: {
            variant: "body1",
          },
        }}
      />
    </ListItem>
  );
}

export default function ReviewStep() {
  const { state } = useFormContext();
  const d = state.formData;

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ mb: 1 }}>
        Review Your Information
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Please verify all details before submitting.
      </Typography>

      {/* Personal Info */}
      <Section title="Personal Information" stepIndex={0}>
        <List dense disablePadding>
          <InfoRow label="First Name" value={d.firstName ?? ""} />
          <InfoRow label="Last Name" value={d.lastName ?? ""} />
          <InfoRow label="Email" value={d.email ?? ""} />
          <InfoRow label="Phone" value={d.phone ?? ""} />
        </List>
      </Section>

      {/* Address */}
      <Section title="Address Details" stepIndex={1}>
        <List dense disablePadding>
          <InfoRow label="Street" value={d.street ?? ""} />
          <InfoRow label="City" value={d.city ?? ""} />
          <InfoRow label="State" value={d.state ?? ""} />
          <InfoRow label="ZIP Code" value={d.zipCode ?? ""} />
        </List>
      </Section>

      {/* Preferences */}
      <Section title="Preferences" stepIndex={2}>
        <List dense disablePadding>
          <ListItem disablePadding sx={{ py: 0.3 }}>
            <ListItemText
              primary="Newsletter"
              slotProps={{
                primary: {
                  variant: "body2",
                  color: "text.secondary",
                  fontWeight: 500,
                },
              }}
            />
            {d.newsletter ? (
              <Chip
                icon={<CheckCircleOutlineIcon />}
                label="Subscribed"
                color="success"
                size="small"
                variant="outlined"
              />
            ) : (
              <Chip
                icon={<CancelOutlinedIcon />}
                label="Not subscribed"
                size="small"
                variant="outlined"
              />
            )}
          </ListItem>

          <ListItem disablePadding sx={{ py: 0.5 }}>
            <ListItemText
              primary="Interests"
              slotProps={{
                primary: {
                  variant: "body2",
                  color: "text.secondary",
                  fontWeight: 500,
                  sx: { mb: 0.5 },
                },
              }}
            />
          </ListItem>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, pl: 0 }}>
            {(d.interests ?? []).length > 0 ? (
              (d.interests ?? []).map((interest) => (
                <Chip
                  key={interest}
                  label={interest}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              ))
            ) : (
              <Typography variant="body2" color="text.secondary">
                None selected
              </Typography>
            )}
          </Box>

          {d.bio && (
            <Box sx={{ mt: 1.5 }}>
              <InfoRow label="Bio" value={d.bio} />
            </Box>
          )}
        </List>
      </Section>
    </Box>
  );
}
