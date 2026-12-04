"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Box, Dialog, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import PhotoLibraryOutlinedIcon from "@mui/icons-material/PhotoLibraryOutlined";
import Image from "next/image";
import type { FeaturedWork } from "@/lib/catalog";

const WorkTile = ({
  work,
  onOpen,
}: {
  work: FeaturedWork;
  onOpen: () => void;
}) => {
  const [first, second] = work.images;
  const count = work.images.length;

  return (
    <Box
      component="button"
      type="button"
      onClick={onOpen}
      aria-label={`${work.name} – otwórz zdjęcia`}
      sx={{
        all: "unset",
        boxSizing: "border-box",
        display: "block",
        width: "100%",
        position: "relative",
        aspectRatio: "4 / 5",
        borderRadius: 3,
        overflow: "hidden",
        cursor: "zoom-in",
        bgcolor: "background.paper",
        boxShadow: "0 1px 2px rgba(0,0,0,.06)",
        transition: "transform .35s ease, box-shadow .35s ease",
        WebkitTapHighlightColor: "transparent",
        "& .tile-img": { transition: "transform .8s cubic-bezier(.2,.7,.2,1), opacity .5s ease" },
        "& .tile-info": { transition: "transform .4s ease, opacity .4s ease" },
        "@media (hover: hover)": {
          "& .tile-info": { transform: "translateY(12px)", opacity: 0.9 },
          "&:hover, &:focus-visible": {
            transform: "translateY(-4px)",
            boxShadow: "0 18px 40px -18px rgba(60,30,20,.45)",
          },
          "&:hover .tile-img, &:focus-visible .tile-img": { transform: "scale(1.06)" },
          "&:hover .tile-img-2, &:focus-visible .tile-img-2": { opacity: 1 },
          "&:hover .tile-info, &:focus-visible .tile-info": { transform: "none", opacity: 1 },
          "&:hover .tile-hint, &:focus-visible .tile-hint": { opacity: 1 },
        },
        "&:focus-visible": { outline: "3px solid", outlineColor: "primary.main", outlineOffset: 3 },
      }}
    >
      {first && (
        <Image
          className="tile-img"
          src={first}
          alt={work.name}
          fill
          sizes="(min-width: 900px) 33vw, 50vw"
          style={{ objectFit: "cover" }}
        />
      )}
      {second && (
        <Image
          className="tile-img tile-img-2"
          src={second}
          alt=""
          fill
          sizes="(min-width: 900px) 33vw, 50vw"
          style={{ objectFit: "cover", opacity: 0 }}
        />
      )}

      {count > 1 && (
        <Box
          sx={{
            position: "absolute",
            top: 12,
            right: 12,
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            px: 1,
            py: 0.25,
            borderRadius: 99,
            bgcolor: "rgba(255,255,255,.85)",
            color: "text.primary",
            fontSize: 12,
            fontWeight: 600,
            backdropFilter: "blur(4px)",
          }}
        >
          <PhotoLibraryOutlinedIcon sx={{ fontSize: 14 }} />
          {count}
        </Box>
      )}

      <Box
        className="tile-info"
        sx={{
          position: "absolute",
          insetInline: 0,
          bottom: 0,
          p: { xs: 1.5, md: 2.5 },
          pt: 6,
          color: "#fff",
          background: "linear-gradient(to top, rgba(30,15,10,.72), rgba(30,15,10,0))",
        }}
      >
        {work.category && (
          <Typography
            variant="caption"
            sx={{ display: "block", textTransform: "uppercase", letterSpacing: 1.5, opacity: 0.85 }}
          >
            {work.category}
          </Typography>
        )}
        <Typography sx={{ fontWeight: 700, fontSize: { xs: 16, md: 20 }, lineHeight: 1.2 }}>
          {work.name}
        </Typography>
        <Typography
          className="tile-hint"
          variant="body2"
          sx={{
            mt: 0.5,
            opacity: { xs: 0.85, md: 0 },
            transition: "opacity .4s ease .05s",
            display: { xs: "none", sm: "block" },
          }}
        >
          Zobacz z bliska →
        </Typography>
      </Box>
    </Box>
  );
};

const Lightbox = ({
  work,
  onClose,
}: {
  work: FeaturedWork | null;
  onClose: () => void;
}) => {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const total = work?.images.length ?? 0;

  useEffect(() => setIndex(0), [work]);

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (total ? (i + dir + total) % total : 0)),
    [total],
  );

  useEffect(() => {
    if (!work) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [work, go]);

  const navBtn = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#fff",
    bgcolor: "rgba(255,255,255,.12)",
    "&:hover": { bgcolor: "rgba(255,255,255,.25)" },
    zIndex: 2,
  } as const;

  return (
    <Dialog
      open={!!work}
      onClose={onClose}
      fullScreen
      sx={{ "& .MuiDialog-paper": { bgcolor: "#1a100d", backgroundImage: "none" } }}
    >
      {work && (
        <Box
          sx={{ position: "relative", height: "100%", display: "flex", flexDirection: "column" }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current == null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: { xs: 2, md: 4 },
              py: 2,
              color: "#fff",
            }}
          >
            <Box>
              <Typography sx={{ fontWeight: 700, fontSize: { xs: 18, md: 22 } }}>{work.name}</Typography>
              {total > 1 && (
                <Typography variant="body2" sx={{ opacity: 0.7 }}>
                  {index + 1} / {total}
                </Typography>
              )}
            </Box>
            <IconButton onClick={onClose} aria-label="Zamknij" sx={{ color: "#fff" }}>
              <CloseIcon />
            </IconButton>
          </Box>

          <Box sx={{ position: "relative", flex: 1, mx: { xs: 0, md: 8 } }}>
            {work.images.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt={`${work.name} – zdjęcie ${i + 1}`}
                fill
                sizes="100vw"
                priority={i === 0}
                style={{
                  objectFit: "contain",
                  opacity: i === index ? 1 : 0,
                  transform: i === index ? "scale(1)" : "scale(.98)",
                  transition: "opacity .35s ease, transform .35s ease",
                }}
              />
            ))}
            {total > 1 && (
              <>
                <IconButton onClick={() => go(-1)} aria-label="Poprzednie zdjęcie" sx={{ ...navBtn, left: { xs: 8, md: -56 } }}>
                  <ChevronLeftIcon />
                </IconButton>
                <IconButton onClick={() => go(1)} aria-label="Następne zdjęcie" sx={{ ...navBtn, right: { xs: 8, md: -56 } }}>
                  <ChevronRightIcon />
                </IconButton>
              </>
            )}
          </Box>

          {total > 1 && (
            <Box sx={{ display: "flex", justifyContent: "center", gap: 1, py: 2.5 }}>
              {work.images.map((src, i) => (
                <Box
                  key={src}
                  component="button"
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Zdjęcie ${i + 1}`}
                  sx={{
                    all: "unset",
                    cursor: "pointer",
                    position: "relative",
                    width: 52,
                    height: 52,
                    borderRadius: 1.5,
                    overflow: "hidden",
                    opacity: i === index ? 1 : 0.45,
                    outline: i === index ? "2px solid #fff" : "none",
                    outlineOffset: 2,
                    transition: "opacity .2s",
                  }}
                >
                  <Image src={src} alt="" fill sizes="52px" style={{ objectFit: "cover" }} />
                </Box>
              ))}
            </Box>
          )}
        </Box>
      )}
    </Dialog>
  );
};

const FeaturedWorks = ({ works }: { works: FeaturedWork[] }) => {
  const [open, setOpen] = useState<FeaturedWork | null>(null);

  return (
    <>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
          gap: { xs: 1.5, md: 3 },
        }}
      >
        {works.map((w) => (
          <WorkTile key={w.id} work={w} onOpen={() => setOpen(w)} />
        ))}
      </Box>
      <Lightbox work={open} onClose={() => setOpen(null)} />
    </>
  );
};

export default FeaturedWorks;
