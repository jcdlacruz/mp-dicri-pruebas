// backend/src/controllers/authController.js
const { executeSP, sql } = require('../utils/query');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Función auxiliar para generar el token JWT
const generateToken = (id, rol) => {
    return jwt.sign({ id, rol }, process.env.JWT_SECRET, {
        expiresIn: '1d', // Token expira en 1 día
    });
};

// 

// POST /api/auth/register (Para crear usuarios iniciales)
const registerUser = async (req, res) => {
    const { nombre, email, password, rol } = req.body;
    
    try {
        // 1. Hashear la contraseña (seguridad)
        const salt = await bcrypt.genSalt(10);
        const ContrasenaHash = await bcrypt.hash(password, salt);

        // 2. Ejecutar SP_RegisterUser (Debe crear este SP en la DB)
        const params = {
            Nombre: { type: sql.VarChar(100), value: nombre },
            Email: { type: sql.VarChar(100), value: email },
            ContrasenaHash: { type: sql.VarChar(255), value: ContrasenaHash },
            Rol: { type: sql.VarChar(50), value: rol }
        };
        const result = await executeSP('SP_RegisterUser', params);
        const ID_Usuario = result[0].NuevoID_Usuario; // Asumiendo que el SP devuelve el ID

        res.status(201).json({
            id: ID_Usuario,
            nombre,
            rol,
            token: generateToken(ID_Usuario, rol),
        });
    } catch (error) {
        res.status(400).json({ mensaje: 'Error en el registro.', error: error.message });
    }
};

// POST /api/auth/login
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    
    try {
        // 1. Ejecutar SP_GetUserByEmail (Debe obtener hash, id y rol)
        const params = { Email: { type: sql.VarChar(100), value: email } };
        const users = await executeSP('SP_GetUserByEmail', params); 

        if (users.length === 0) {
             return res.status(401).json({ mensaje: 'Credenciales inválidas.' });
        }
        
        const user = users[0];
        
        // 2. Comparar la contraseña con el hash almacenado
        if (await bcrypt.compare(password, user.ContrasenaHash)) {
            res.json({
                id: user.ID_Usuario,
                nombre: user.Nombre,
                rol: user.Rol,
                token: generateToken(user.ID_Usuario, user.Rol),
            });
        } else {
            res.status(401).json({ mensaje: 'Credenciales inválidas.' });
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor.', error: error.message });
    }
};

module.exports = { registerUser, loginUser };