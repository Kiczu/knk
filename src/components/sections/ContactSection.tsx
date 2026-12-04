"use client";
import { Box, Container, Grid, Link, Typography } from "@mui/material";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import { CONTACT } from "@/config/contact";
import { useEmail } from "@/lib/useEmail";

const ContactSection = () => {
  const mail = useEmail();
  const ITEMS = [
    {
      icon: <MailOutlineIcon color="primary" />,
      label: "E-mail",
      value: mail.label,
      href: mail.href,
    },
    {
      icon: <InstagramIcon color="primary" />,
      label: "Instagram",
      value: CONTACT.instagramHandle,
      href: CONTACT.instagram,
    },
    {
      icon: <FacebookIcon color="primary" />,
      label: "Facebook",
      value: "Kobieta na kole",
      href: CONTACT.facebook,
    },
  ];

  return (
    <Box
      id="kontakt"
      sx={{ pt: "20px", pb: { xs: 8, md: 12 }, scrollMarginTop: 96 }}
    >
      <Container maxWidth="lg">
        <Typography variant="overline" color="secondary.main">
          Kontakt
        </Typography>
        <Typography variant="h2" sx={{ mt: 1, mb: 1 }}>
          Porozmawiajmy
        </Typography>
        <Typography
          variant="body1"
          sx={{ color: "text.secondary", mb: 5, maxWidth: 640 }}
        >
          Masz pytanie o ceramikę albo którąś z prac? Napisz maila lub wiadomość
          na Instagramie.
        </Typography>
        <Grid container spacing={4}>
          {ITEMS.map((item) => (
            <Grid key={item.label} size={{ xs: 12, sm: 4 }}>
              <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
                {item.icon}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                    {item.label}
                  </Typography>
                  <Link href={item.href} underline="hover">
                    {item.value}
                  </Link>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
export default ContactSection;
