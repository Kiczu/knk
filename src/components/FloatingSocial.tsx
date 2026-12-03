"use client";
import { Box, IconButton, Tooltip } from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import { CONTACT } from "@/config/contact";

const LINKS = [
  { label: "Instagram", href: CONTACT.instagram, icon: <InstagramIcon /> },
  { label: "Facebook", href: CONTACT.facebook, icon: <FacebookIcon /> },
];

/** Przyklejone ikonki social mediów: z boku na komputerze, w rogu na telefonie. */
const FloatingSocial = () => (
  <Box
    component="nav"
    aria-label="Media społecznościowe"
    sx={{
      position: "fixed",
      zIndex: 1100,
      display: "flex",
      gap: 1,
      p: 0.75,
      borderRadius: 999,
      bgcolor: "rgba(255,255,255,0.9)",
      backdropFilter: "blur(6px)",
      boxShadow: "0 6px 20px rgba(60,30,20,.15)",
      right: { xs: 12, md: 16 },
      bottom: { xs: 12, md: "auto" },
      top: { md: "50%" },
      transform: { md: "translateY(-50%)" },
      flexDirection: { xs: "row", md: "column" },
    }}
  >
    {LINKS.map((l) => (
      <Tooltip key={l.label} title={l.label} placement="left">
        <IconButton
          component="a"
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={l.label}
          size="small"
          sx={{
            color: "primary.main",
            transition: "transform .2s ease",
            "&:hover": { transform: "scale(1.12)", bgcolor: "rgba(0,0,0,0.04)" },
          }}
        >
          {l.icon}
        </IconButton>
      </Tooltip>
    ))}
  </Box>
);

export default FloatingSocial;
