"use client";

import { Button, Stack, useMediaQuery, useTheme } from "@mui/material";
import { styled } from "@mui/system";

const StyledButton = styled(Button)(({ theme }) => ({
  width: "160px",
  height: "50px",
  borderRadius: "8px",
  fontWeight: 600,
  fontSize: "16px",
  lineHeight: "22px",
  textAlign: "center",
  fontFamily: '"Noto Sans", sans-serif',
  textTransform: "none",
  color: "#fff",
  background: "linear-gradient(145deg, #274c77, #3b6ba5)",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.15), 0 4px 12px rgba(0,0,0,0.2)",
  transition: "all 0.3s ease",
  position: "relative",
  overflow: "hidden",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%",
    width: "100%",
    background:
      "linear-gradient(120deg, rgba(255,255,255,0.1), rgba(255,255,255,0))",
    opacity: 0.5,
    pointerEvents: "none",
  },

  "&:hover": {
    background: "linear-gradient(145deg, #1e3a5f, #335d8e)",
    boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
    transform: "translateY(-2px)",
  },

  "&:active": {
    transform: "scale(0.98)",
    boxShadow: "inset 0 2px 6px rgba(0,0,0,0.3)",
  },
}));

const EditIndexSectionButtons = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const sections = [
    "Parties",
    "Representatives",
    "Properties",
    "Link Documents"
  ];

  return (
    <Stack
      direction={isMobile ? 'column' : 'row'}
      spacing={isMobile ? 1 : 1.5}
      justifyContent="flex-end"
      alignItems={isMobile ? 'flex-start' : 'center'}
      sx={{ width: '100%', flexWrap: 'wrap' }}
    >
      {sections.map((section) => (
        <a
          key={section}
          href={`#${section}`}
          style={{
            textDecoration: 'none',
            width: isMobile ? '100%' : 'auto',
            display: 'flex',
            justifyContent: isMobile ? 'flex-start' : 'flex-end',
          }}
        >
          <StyledButton fullWidth={isMobile}>
            {section.charAt(0).toUpperCase() + section.slice(1)}
          </StyledButton>
        </a>
      ))}
    </Stack>
  );
};

export default EditIndexSectionButtons;
