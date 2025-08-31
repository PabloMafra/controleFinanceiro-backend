import express from "express";
import dotenv from 'dotenv';
import publicRoutes from './routes/public';

dotenv.config();

const app = express();

app.use(express.json());
app.use(publicRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log("Servidor rodando"));
