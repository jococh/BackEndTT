import "dotenv/config";
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import authRoutes from "./src/routes/auth.routes.js";
import productsRoutes from "./src/routes/products.routes.js";


const app = express();

app.use(cors());
app.use(bodyParser.json());


app.get("/", (req, res) => {
    res.json({ message: "API funcionando" });
});

app.use("/auth", authRoutes);
app.use("/api/products", productsRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: "Ruta no encontrada"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});