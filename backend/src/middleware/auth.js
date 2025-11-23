// backend/src/middleware/auth.js
const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Adjuntar datos clave del usuario al request para usar en el controlador
            req.usuario = { 
                ID_Usuario: decoded.id, 
                Rol: decoded.rol 
            };
            next();
        } catch (error) {
            return res.status(401).json({ mensaje: 'No autorizado, token inválido o expirado.' });
        }
    }

    if (!token) {
        return res.status(401).json({ mensaje: 'No autorizado, no se encontró token.' });
    }
};

// Middleware para restringir el acceso solo a Coordinadores
const isCoordinador = (req, res, next) => {
    if (req.usuario && req.usuario.Rol === 'Coordinador') {
        next();
    } else {
        return res.status(403).json({ mensaje: 'Acceso denegado, requiere rol de Coordinador.' });
    }
};

module.exports = { protect, isCoordinador };