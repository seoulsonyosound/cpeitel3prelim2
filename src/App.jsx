import { useState } from "react";
import { skillsList } from "./data";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import CssBaseline from "@mui/material/CssBaseline";
import GlobalStyles from "@mui/material/GlobalStyles";

export default function App() {
  const [index, setIndex] = useState(0);
  const total = skillsList.length;
  const hasNext = index < total - 1;
  const skill = skillsList[index];

  function handleNextClick() {
    setIndex(hasNext ? index + 1 : 0);
  }

  function handleBackClick() {
    setIndex(index === 0 ? total - 1 : index - 1);
  }

  return (
    <>
      <CssBaseline />
      <GlobalStyles
        styles={{
          "html, body, #root": {
            height: "100%",
            width: "100%",
            margin: 0,
            padding: 0
          }
        }}
      />

      <Box
        sx={{
          minHeight: "100vh",
          width: "100vw",
          display: "grid",
          placeItems: "center",
          p: 2,
          bgcolor: "#f5f5f5e8",
          boxSizing: "border-box"
        }}
      >
        <Card variant="outlined" sx={{ maxWidth: 650, width: "100%" }}>
          <CardHeader
            title="10 Things that Require Zero Talent"
            subheader="by Theeanna Jether Alejos"
            slotProps={{
              title: { sx: { fontSize: 27, fontWeight: 500, textAlign: "left" } },
              subheader: { sx: { textAlign: "left" } }
            }}
            sx={{ textAlign: "left" }}
          />

          <CardMedia
            component="img"
            height="300"
            sx={{ px: 2, pt: 1, objectFit: "contain" }}
            image={skill.url}
            alt={skill.alt}
          />

          <CardContent sx={{ px: 2, textAlign: "left" }}>
            <Typography
              variant="h4"
              gutterBottom
              sx={{ fontSize: 27, fontWeight: 500, textAlign: "left" }}
            >
              {skill.thing}
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ fontSize: 16, lineHeight: 1.6, textAlign: "left" }}
            >
              {skill.detail}
            </Typography>
          </CardContent>

          <Stack
            direction="row"
            spacing={2}
            sx={{
              px: 2,
              pb: 2,
              justifyContent: "flex-start" // <-- left align buttons
            }}
          >
            <Button variant="contained" onClick={handleBackClick} sx={{ px: 2, py: 1 }}>
              Back
            </Button>
            <Button variant="contained" onClick={handleNextClick} sx={{ px: 2, py: 1 }}>
              Next
            </Button>
          </Stack>
        </Card>
      </Box>
    </>
  );
}