// authentication.js

const { verifyToken } = require("../services/authentication");

function checkforAuthentication(cookieName) {
    return (req, res, next) => {
        const token = req.cookies[cookieName];
        if (!token) {
            req.user = null; // Set to null explicitly
            return next();
        }
        try {
            const userPayload = verifyToken(token);
            if (userPayload) {
                req.user = userPayload;
            } else {
                req.user = null;
                res.clearCookie(cookieName);
            }
        } catch (err) {
            console.error('Token verification error:', err);
            req.user = null;
            // Clear invalid token
            res.clearCookie(cookieName);
        }
        return next();
    }
}

module.exports = {
    checkforAuthentication
};