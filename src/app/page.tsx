import { Box, Button, Container, Typography } from "@mui/material";
import Hero from "@/components/Hero";
import { mapStoreToLite } from "@/lib/api/woo";
import { getFeaturedWorks, getProducts } from "@/lib/catalog";
import { InstagramFeed } from "@/components/instagram";
import ProductGrid from "@/components/ProductGrid";
import FeaturedWorks from "@/components/FeaturedWorks";
import AboutSection from "@/components/sections/AboutSection";
import ProcessSection from "@/components/sections/ProcessSection";
import CareSection from "@/components/sections/CareSection";
import FollowSection from "@/components/sections/FollowSection";
import ContactSection from "@/components/sections/ContactSection";
import { PATHS } from "@/config/paths";
import { SHOP_ENABLED } from "@/config/features";
import { CONTACT } from "@/config/contact";

const HomePage = () => {
  const products = SHOP_ENABLED ? getProducts({ perPage: 8 }).map(mapStoreToLite) : [];
  const featured = getFeaturedWorks(6);

  return (
    <>
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Hero />
        <Box
          id="prace"
          sx={{
            scrollMarginTop: 96,
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            mb: 3,
          }}
        >
          <Typography variant="h2">
            {SHOP_ENABLED ? "Polecane" : "Wybrane prace"}
          </Typography>
          {SHOP_ENABLED && (
            <Button variant="text" color="primary" href={PATHS.shop}>
              Zobacz wszystkie
            </Button>
          )}
        </Box>
        {SHOP_ENABLED ? <ProductGrid products={products} /> : <FeaturedWorks works={featured} />}
        {!SHOP_ENABLED && (
          <Box sx={{ mt: { xs: 5, md: 6 }, textAlign: "center" }}>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Więcej prac na Instagramie
            </Button>
          </Box>
        )}
      </Container>
      <AboutSection />
      <ProcessSection />
      <CareSection />
      <FollowSection />
      <Container maxWidth="lg">
        <InstagramFeed title="Na Instagramie" />
      </Container>
      <ContactSection />
    </>
  );
};
export default HomePage;
