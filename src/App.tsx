import React from "react";
import { motion } from "framer-motion";
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Card,
  CardContent,
  Avatar,
  Stack,
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import VisibilityIcon from "@mui/icons-material/Visibility";
import SecurityIcon from "@mui/icons-material/Security";
import ChatIcon from "@mui/icons-material/Chat";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";

// Novo design: moderno, visualmente atraente e responsivo.
// Utilize imagens reais de investigação digital e tecnologia.

const WA_PHONE = "5511999999999"; // Substitua pelo número real

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.6, ease: "easeOut" },
  }),
};

export default function LandingPageDetetiveVirtual() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const openWhatsAppLink = () => {
    const text = encodeURIComponent(
      "Olá, quero saber mais sobre o serviço de investigação."
    );
    window.open(`https://wa.me/${WA_PHONE}?text=${text}`, "_blank");
  };

  return (
    <Box sx={{ bgcolor: "#0a0b0f", color: "#fff", overflowX: "hidden" }}>
      {/* HERO SECTION */}
      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.65)",
            backdropFilter: "blur(3px)",
          }}
        />

        <Container sx={{ position: "relative", zIndex: 2 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={7}>
              <motion.div initial="hidden" animate="visible">
                <Typography
                  variant="h3"
                  sx={{ fontWeight: 800, mb: 2, lineHeight: 1.2, color: "#e6eefc" }}
                >
                  Descubra a Verdade nas Conversas dos seus conjugês com discrição
                </Typography>

                <Typography variant="subtitle1" sx={{ mb: 4, color: "#b9c6e6" }}>
                  Nosso sistema de detetive virtual analisa mensagens, redes sociais e
                  interações para revelar traições, segredos e informações ocultas — tudo com
                  sigilo absoluto.
                </Typography>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Button
                      startIcon={<WhatsAppIcon />}
                      onClick={openWhatsAppLink}
                      size="large"
                      variant="contained"
                      sx={{
                        fontWeight: 700,
                        px: 4,
                        py: 1.6,
                        background: "linear-gradient(90deg,#00c853,#00bcd4)",
                        boxShadow: "0 8px 24px rgba(0,188,212,0.25)",
                      }}
                    >
                      Falar no WhatsApp
                    </Button>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Button
                      onClick={() =>
                        window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
                      }
                      size="large"
                      variant="outlined"
                      sx={{ color: "#fff", borderColor: "rgba(255,255,255,0.3)", px: 4, py: 1.6 }}
                    >
                      Descubra Agora
                    </Button>
                  </motion.div>
                </Stack>
              </motion.div>
            </Grid>

            <Grid item xs={12} md={5}>
              <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
                <Box
                  sx={{
                    position: "relative",
                    borderRadius: 3,
                    overflow: "hidden",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1611078489935-0cb964de46d3?auto=format&fit=crop&w=800&q=80"
                    alt="Investigação Digital"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      width: "100%",
                      bgcolor: "rgba(0,0,0,0.5)",
                      p: 2,
                      textAlign: "center",
                    }}
                  >
                    <Typography variant="caption" sx={{ color: "#a7b9d9" }}>
                      Tecnologia de investigação digital e análise comportamental.
                    </Typography>
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* FEATURES */}
      <Container sx={{ py: 10 }}>
        <Grid container spacing={4}>
          {[
            {
              icon: <VisibilityIcon sx={{ color: "#9fcfff", fontSize: 30 }} />,
              title: "Análise de Mensagens",
              text: "Identificamos padrões suspeitos e comportamentos ocultos em conversas.",
            },
            {
              icon: <SecurityIcon sx={{ color: "#8fe3c7", fontSize: 30 }} />,
              title: "Sigilo Total",
              text: "Seu caso é tratado com 100% de confidencialidade e segurança digital.",
            },
            {
              icon: <ChatIcon sx={{ color: "#b085ff", fontSize: 30 }} />,
              title: "Investigação em Redes",
              text: "Monitoramos atividades públicas e interações suspeitas em redes sociais.",
            },
            {
              icon: <VerifiedUserIcon sx={{ color: "#ffd166", fontSize: 30 }} />,
              title: "Relatórios Seguros",
              text: "Você recebe provas organizadas e confiáveis para decisões assertivas.",
            },
          ].map((item, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <motion.div initial="hidden" whileInView="visible" >
                <Card
                  sx={{
                    bgcolor: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    p: 3,
                    textAlign: "center",
                    borderRadius: 4,
                    height: "100%",
                    backdropFilter: "blur(5px)",
                    transition: "0.3s",
                    '&:hover': { boxShadow: "0 0 20px rgba(0,188,212,0.2)", transform: "translateY(-4px)" },
                  }}
                >
                  <Avatar sx={{ bgcolor: "rgba(255,255,255,0.05)", mx: "auto", mb: 2 }}>
                    {item.icon}
                  </Avatar>
                  <Typography variant="h6" sx={{ mb: 1, color: "#e6eefc" }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#9fb3d6" }}>
                    {item.text}
                  </Typography>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA SECTION */}
      <Box
        sx={{
          py: 10,
          textAlign: "center",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        <Box sx={{ position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,0.7)" }} />
        <Container sx={{ position: "relative", zIndex: 2 }}>
          <Typography variant="h4" sx={{ mb: 3, fontWeight: 800, color: "#e6eefc" }}>
            Pronto para descobrir a verdade?
          </Typography>

          <Typography variant="subtitle1" sx={{ mb: 4, color: "#b9c6e6" }}>
            Converse agora com nosso detetive virtual e tenha respostas rápidas, sigilosas e seguras.
          </Typography>

          <Button
            startIcon={<WhatsAppIcon />}
            onClick={openWhatsAppLink}
            size="large"
            variant="contained"
            sx={{
              px: 6,
              py: 2,
              fontWeight: 700,
              background: "linear-gradient(90deg,#00c853,#00bcd4)",
              boxShadow: "0 8px 30px rgba(0,188,212,0.25)",
            }}
          >
            Falar no WhatsApp
          </Button>
        </Container>
      </Box>

      {/* Floating WhatsApp Button */}
      <IconButton
        onClick={openWhatsAppLink}
        sx={{
          position: "fixed",
          right: 18,
          bottom: 18,
          bgcolor: "#25D366",
          color: "#fff",
          p: 1.6,
          boxShadow: "0 10px 30px rgba(37,211,102,0.2)",
          '&:hover': { bgcolor: "#20c95a" },
        }}
      >
        <WhatsAppIcon />
      </IconButton>
    </Box>
  );
}