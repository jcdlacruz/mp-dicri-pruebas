// backend/generate_hash.js
const bcrypt = require('bcryptjs');

const password = '123456';
const saltRounds = 10;

bcrypt.hash(password, saltRounds, (err, hash) => {
    if (err) {
        console.error("Error al generar el hash:", err);
    } else {
        console.log("\n🔑 Nuevo Hash bcrypt para '123456':");
        console.log("==========================================");
        console.log(hash);
        console.log("==========================================\n");
    }
});