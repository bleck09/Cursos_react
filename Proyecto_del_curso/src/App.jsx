import { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  CircularProgress,
  Backdrop,
  Box,
} from "@mui/material";

function App() {
  const [dogImage, setDogImage] = useState("");
  const [loadingImage, setLoadingImage] = useState(true);
  const [loadingPage, setLoadingPage] = useState(true);
  const [error, setError] = useState(false);

  const fetchDogImage = async () => {
    try {
      setLoadingImage(true);
      setError(false);
      const { data } = await axios.get("https://dog.ceo/api/breeds/image/random");
      setDogImage(data.message);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoadingImage(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadingPage(false);
    }, 1500); // simulamos carga inicial
    fetchDogImage();
    return () => clearTimeout(timer);
  }, []);

  if (loadingPage) {
    return (
      <Backdrop open={true} sx={{ color: "#fff", flexDirection: "column" }}>
        <CircularProgress color="inherit" size={80} thickness={5} />
        <Typography variant="h5" sx={{ mt: 3 }}>
          Cargando página...
        </Typography>
      </Backdrop>
    );
  }

  if (!dogImage && !loadingImage && !error) {
    return (
      <Container
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          textAlign: "center",
        }}
      >
        <Typography variant="h4" gutterBottom color="text.secondary">
          Esperando la imagen...
        </Typography>
        <CircularProgress sx={{ mt: 2 }} size={60} color="primary" />
        <Typography variant="body1" sx={{ mt: 2, color: "#555" }}>
          Pronto verás un perro adorable 🐶
        </Typography>
      </Container>
    );
  }

  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        mt: 5,
      }}
    >
      <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: "bold" }}>
        🐕 Dog Gallery
      </Typography>
      <Typography variant="subtitle1" gutterBottom color="text.secondary">
        Disfruta de una imagen aleatoria de perros cada vez que quieras
      </Typography>

      {error && (
        <Typography variant="body1" color="error" sx={{ mt: 2 }}>
          ❌ Error al cargar la imagen
        </Typography>
      )}

      <Card
        sx={{
          maxWidth: 450,
          mt: 3,
          borderRadius: 4,
          boxShadow: 6,
          overflow: "hidden",
          position: "relative",
          transition: "transform 0.3s",
          "&:hover": { transform: "scale(1.03)" },
        }}
      >
        {loadingImage ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 5 }}>
            <CircularProgress size={60} color="primary" />
          </Box>
        ) : (
          <CardMedia
            component="img"
            image={dogImage}
            alt="Imagen aleatoria de perro"
            sx={{ height: 350, objectFit: "cover" }}
          />
        )}

        <CardContent sx={{ textAlign: "center" }}>
          <Typography variant="h6">Tu perro del día 🐶</Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={fetchDogImage}
            sx={{ mt: 2 }}
            disabled={loadingImage}
          >
            Cambiar Imagen
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
}

export default App;
