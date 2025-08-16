const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config(); // Laddar miljövariabler från .env-filen

const generateToken = (user) => { // Genererar en JWT-token för användaren
    return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { // Signerar token med min superhemliga nyckel.
        expiresIn: '1h', // Token är giltig i exakt 1 timme.
    });
};

const verifyToken = (token) => { // Verifierar JWT-token och sen returnerar den med innehållet.
    return jwt.verify(token, process.env.JWT_SECRET); // Verifierar token med min superhemliga nyckel.
};

module.exports = { // Exporterar funktionerna så att de kan användas i andra filer.
    generateToken, // Exporterar generateToken-funktionen.
    verifyToken, // Exporterar verifyToken-funktionen.
};