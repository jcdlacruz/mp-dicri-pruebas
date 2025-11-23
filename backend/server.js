// backend/server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config({ path: './.env' }); // Cargar .env

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware Globales
app.use(cors()); 
app.use(express.json());

// Importar y usar rutas
const authRoutes = require('./src/routes/authRoutes');
const expedienteRoutes = require('./src/routes/expedienteRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/expedientes', expedienteRoutes);

// Manejo básico de ruta no encontrada
app.use((req, res, next) => {
    res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
    console.log(`Server corriendo en puerto ${PORT}`);
});