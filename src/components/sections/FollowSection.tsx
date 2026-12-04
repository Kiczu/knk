"use client";
import { Box, Button, Container, Typography } from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import { CONTACT } from "@/config/contact";
import { useEmail } from "@/lib/useEmail";

const FollowSection = () => {
  const mail = useEmail();
  return (
    <Box
      sx={{
        py: { xs: 8, md: 10 },
        bgcolor: "primary.main",
        color: "primary.contrastText",
        textAlign: "center",
      }}
    >
      <Container maxWidth="md">
        <Typography variant="overline" sx={{ opacity: 0.8 }}>
          Pracownia na bieżąco
        </Typography>
        <Typography variant="h2" sx={{ mt: 1, mb: 2 }}>
          Zajrzyj do pracowni
        </Typography>
        <Typography sx={{ opacity: 0.9, mb: 4, maxWidth: 560, mx: "auto" }}>
          Nowe prace, kulisy pracowni i efekty wypałów pokazuję na bieżąco na
          Instagramie.
        </Typography>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Button
            variant="outlined"
            size="large"
            startIcon={<InstagramIcon />}
            href={CONTACT.instagram}
            target="_blank"
            rel="noopener"
            sx={{
              width: { xs: "100%", sm: 220 },
              color: "#FFF",
              borderColor: "#FFF",
              "&:hover": {
                borderColor: "#FFF",
                bgcolor: "#FFF",
                color: "primary.main",
              },
            }}
          >
            Obserwuj
          </Button>
          <Button
            variant="outlined"
            size="large"
            startIcon={<MailOutlineIcon />}
            href={mail.href}
            sx={{
              width: { xs: "100%", sm: 220 },
              color: "#FFF",
              borderColor: "#FFF",
              "&:hover": {
                borderColor: "#FFF",
                bgcolor: "#FFF",
                color: "primary.main",
              },
            }}
          >
            Napisz do mnie
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
export default FollowSection;
