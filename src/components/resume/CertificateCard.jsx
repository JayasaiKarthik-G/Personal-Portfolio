import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography
} from "@mui/material";

import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremiumRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import reactCertificate from "../../assets/certificates/react-certificate.pdf";
import GitHubCertificate from "../../assets/certificates/github-certificate.pdf";
import javaCertificate from "../../assets/certificates/java-certificate.pdf";
import frontendCertificate from "../../assets/certificates/frontend-certificate.pdf";

const certificates = [
  {
    id: 1,
    title: "React Developer",
    organization: "Codegnan IT Solutions",
    year: "2026",
    pdf: reactCertificate,
    skills: [
      "React",
      "Hooks",
      "React Router",
      "Redux & Reducer",
      "Material UI"
    ]
  },
  {
    id: 2,
    title: "Git & GitHub",
    organization: "Codegnan IT Solutions",
    year: "2026",
    pdf: GitHubCertificate,
    skills: [
      "Git",
      "GitHub",
      "Collaboration",
      "Deployment Tools"
    ]
  },
  {
    id: 3,
    title: "Full Stack Developer",
    organization: "Codegnan IT Solutions",
    year: "2026",
    pdf: javaCertificate,
    skills: [
      "Java",
      "Spring Boot",
      "Hibernate",
      "REST API",
      "MySQL"
    ]
  },
  {
    id: 4,
    title: "Frontend Developer",
    organization: "Codegnan IT Solutions",
    year: "2026",
    pdf: frontendCertificate,
    skills: [
      "React.js",
      "JavaScript",
      "Bootstrap",
      "HTML5",
      "CSS3"
    ]
  }
];

function CertificateCard() {
  return (
    <Box sx={{mt: 6}}>
      <Typography
        variant="h5"
        fontWeight={700}
        align="center"
        sx={{mb: 4}}
      >
        Certifications
      </Typography>

      <Grid
        container
        spacing={3}
      >
        {certificates.map((certificate) => (
          <Grid
            key={certificate.id}
            size={{
              xs: 12,
              sm: 6,
              lg: 3
            }}
          >
            <Card
              elevation={0}
              sx={{
                height: "100%",
                display: "flex",
                borderRadius: 4,
                border: "1px solid",
                borderColor: "divider",
                transition: ".35s",

                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow:
                    "0 20px 45px rgba(0,0,0,.12)"
                }
              }}
            >
              <CardContent
                sx={{
                  p: 3,
                  display: "flex",
                  flexDirection: "column",
                  flexGrow: 1
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={{ mb: 2 }}
                >
                  <Box
                    sx={{
                      width: 55,
                      height: 55,
                      borderRadius: "50%",
                      bgcolor: "primary.main",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <WorkspacePremiumRoundedIcon />
                  </Box>

                  <Chip
                    label={certificate.year}
                    color="primary"
                    size="small"
                    sx={{
                      fontWeight: 700,
                      borderRadius: 2,
                      alignSelf: "flex-start",
                      ml: "auto",
                      mt: 1
                    }}
                  />
                </Stack>
                
                <Box>
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    gutterBottom
                  >
                    {certificate.title}
                  </Typography>

                  <Typography
                    color="text.secondary"
                    sx={{mb: 1}}
                  >
                    {certificate.organization}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                    mb: 1,
                    flexGrow: 1,
                    alignContent: "flex-start"
                  }}
                >
                  {certificate.skills.map((skill) => (
                    <Chip
                      key={skill}
                      label={skill}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  ))}
                </Box>

                <Button
                  component="a"
                  href={certificate.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="contained"
                  size="large"
                  endIcon={<OpenInNewRoundedIcon />}
                  sx={{
                    py: 1,
                    borderRadius: 2
                  }}
                >
                  View Certificate
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default CertificateCard;