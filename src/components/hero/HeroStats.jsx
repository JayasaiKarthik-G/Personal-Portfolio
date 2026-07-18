import { Grid, Paper, Typography } from "@mui/material";

const stats = [
  {
    number: "2+",
    title: "Years Experience"
  },
  {
    number: "25+",
    title: "Projects"
  },
  {
    number: "15+",
    title: "Technologies"
  }
];

function HeroStats() {
  return (
    <Grid container spacing={2} mt={{ xs: 3, md: 4 }}>
      {stats.map((item) => (
        <Grid
          key={item.title}
          size={{ xs: 4 }}
        >
          <Paper
            sx={{
              py: 2,
              textAlign: "center"
            }}
          >
            <Typography
              variant="h4"
              color="primary.main"
              fontWeight={700}
            >
              {item.number}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {item.title}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}

export default HeroStats;