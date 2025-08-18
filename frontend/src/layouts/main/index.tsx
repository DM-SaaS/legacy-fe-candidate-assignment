import { useState, type MouseEvent } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Divider,
  Box,
  useTheme,
  useMediaQuery,
  Container,
  Avatar,
  Link,
} from "@mui/material";

import { Logo } from "@/components/logo";
import { Outlet, useNavigate } from "react-router";
import { useDynamicContext, useIsLoggedIn } from "@dynamic-labs/sdk-react-core";

export const MainLayout = () => {
  const isLoggedIn = useIsLoggedIn();
  const { user, primaryWallet, handleLogOut } = useDynamicContext();

  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleMenuOpen = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const initials = (user?.firstName ?? "")[0] + (user?.lastName ?? "")[0];

  if (!isLoggedIn) {
    navigate("/login");
    return;
  }

  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      <AppBar position="sticky">
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Link href="/">
            <Box display="flex" alignItems="center" gap={2}>
              <Logo />
              {!isMobile && (
                <Typography variant="h6" color="textPrimary">
                  Web3 Message Signer & Verifier
                </Typography>
              )}
            </Box>
          </Link>
          <Box display="flex" alignItems="center" gap={2}>
            <Box
              display="flex"
              flexDirection="column"
              alignItems="flex-end"
              gap={1}
            >
              <Typography variant="body2">{user?.email}</Typography>
              <Typography variant="body2">{primaryWallet?.address}</Typography>
            </Box>
            <IconButton onClick={handleMenuOpen} size="large" color="inherit">
              <Avatar sx={{ bgcolor: "#84CC16" }}>{initials}</Avatar>
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
            >
              <MenuItem
                onClick={() => {
                  navigate("/settings");
                  handleMenuClose();
                }}
              >
                Settings
              </MenuItem>
              <Divider />
              <MenuItem onClick={handleLogOut}>Log out</MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>
      <Container component="main" sx={{ flex: 1, py: 3 }}>
        <Outlet />
      </Container>
      <Box
        component="footer"
        sx={{
          py: 2,
          px: 2,
          mt: "auto",
          backgroundColor: (theme) =>
            theme.palette.mode === "light"
              ? theme.palette.grey[200]
              : theme.palette.grey[800],
          textAlign: "center",
        }}
      >
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} Decentralized Masters - Web3 Message
          Signer & Verifier
        </Typography>
      </Box>
    </Box>
  );
};
