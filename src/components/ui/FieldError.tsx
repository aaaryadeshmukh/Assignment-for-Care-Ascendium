"use client";

import React from "react";
import { Typography } from "@mui/material";

interface FieldErrorProps {
  message?: string;
}

export default function FieldError({ message }: FieldErrorProps) {
  if (!message) return null;
  return (
    <Typography
      variant="caption"
      color="error"
      sx={{ mt: 0.5, display: "block" }}
    >
      {message}
    </Typography>
  );
}
