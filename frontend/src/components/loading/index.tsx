import { Box, CircularProgress } from "@mui/material";
import { Logo } from "@/components/logo";

export const Loading = () => {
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
      <CircularProgress />
    </Box>
  );
};
