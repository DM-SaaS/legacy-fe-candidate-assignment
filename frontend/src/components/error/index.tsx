import { Box, Button, Typography } from "@mui/material";
import { useErrorBoundary } from "react-error-boundary";
import { Logo } from "../logo";

export const Error = () => {
  const { resetBoundary } = useErrorBoundary();

  return (
    <Box
      width="100vw"
      height="100vh"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      gap={2}
    >
      <Logo />
      <Typography variant="h6">Woops! Something went wrong.</Typography>
      <Button onClick={resetBoundary}>Try Again</Button>
    </Box>
  );
};
