
const jwt = require('jsonwebtoken');

// Middleware to verify JWT token
const jwtAuthMiddleware = (req, res, next) => {

    // Get Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            error: 'Unauthorized. Token required.'
        });
    }

    // Extract token
    const token = authHeader.split(' ')[1];

    try {
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (err) {
        console.error(err.message);

        return res.status(401).json({
            error: 'Invalid Token'
        });
    }
};

// Generate JWT token
const generateToken = (userData) => {

    return jwt.sign(
        userData,
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );
};

// Export both functions
module.exports = {
    jwtAuthMiddleware,
    generateToken
};
