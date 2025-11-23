// backend/src/config/db.js
const dotenv = require('dotenv');
dotenv.config();

const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER, 
    database: process.env.DB_DATABASE,
    options: {
        encrypt: false, // Cambiar a true si se usa Azure o SQL Server en la nube
        trustServerCertificate: true // Necesario para contenedores SQL Server sin certificado SSL
    }
};

module.exports = dbConfig;