import 'dotenv/config';
import express from 'express'; 
import { sequelize, connectDB } from './src/config/database.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const startServer = async () => {
    try {
        await connectDB();
        await sequelize.sync();
        app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));
    } catch (error) {
        console.error('Error al iniciar el servidor:', error.message);
    process.exit(1);
    }
};

startServer();