const authService = require('./auth.service');

const login = async (req, res) => {
    try {
        const { officerId, password, faceEmbedding } = req.body;
        const authResult = await authService.login(officerId, password, faceEmbedding);
        res.json(authResult);
    } catch (err) {
        res.status(401).json({ message: err.message });
    }
};

const register = async (req, res) => {
    try {
        const { officerId, password, faceEmbedding, role, clearance } = req.body;
        const user = await authService.register(officerId, password, faceEmbedding, role, clearance);
        res.status(201).json({ message: 'Officer registered successfullly', officer_id: user.officer_id });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports = { login, register };
