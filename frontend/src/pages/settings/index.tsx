import { MfaView } from "@/components/mfa-view";
import { useDynamicClient } from "@dynamic-labs/sdk-react-core";
import { Box, Paper, Typography } from "@mui/material";

export const Settings = () => {
  const { user } = useDynamicClient();

  return (
    <Box display="flex" flexDirection="column" gap={3}>
      <Paper sx={{ p: 2, display: "flex", flexDirection: "column", gap: 2 }}>
        <Typography variant="h6">User Information</Typography>
        <Typography>
          <b>Name:</b> {user?.firstName} {user?.lastName}
        </Typography>
        <Typography>
          <b>Email:</b> {user?.email}
        </Typography>
        <Typography>
          <b>Phone Number: </b> {user?.phoneNumber}
        </Typography>
        <Typography>
          <b>Job Title: </b> {user?.jobTitle}
        </Typography>
      </Paper>
      <Paper sx={{ p: 2, display: "flex", flexDirection: "column", gap: 2 }}>
        <Typography variant="h6">MFA Settings</Typography>
        <MfaView />
      </Paper>
    </Box>
  );
};
