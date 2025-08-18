import React from "react";
import { Paper, Typography } from "@mui/material";

interface JSONViewerProps {
  data: unknown;
}

export const JSONViewer: React.FC<JSONViewerProps> = ({ data }) => {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        bgcolor: "background.default",
        fontFamily: "monospace",
        fontSize: 14,
        whiteSpace: "pre-wrap",
        overflowX: "auto",
        maxHeight: 300,
      }}
    >
      <Typography
        component="pre"
        sx={{
          m: 0,
          fontFamily: "inherit",
          fontSize: "inherit",
          whiteSpace: "pre-wrap",
        }}
      >
        {JSON.stringify(data, null, 2)}
      </Typography>
    </Paper>
  );
};
