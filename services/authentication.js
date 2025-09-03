const jwt = require('jsonwebtoken');

const secret = "@BloggingWebsiteSecret";

function generateToken(user) {
    const payload = {
        _id : user._id,
        fullName : user.fullName,
        email : user.email,
        profileImageUrl : user.profileImageUrl,
        role : user.role
    }
    return jwt.sign(payload, secret, { expiresIn: '1h' });
}

function verifyToken(token) {
    try {
        return jwt.verify(token, secret);
    } catch (error) {
        return null;
    }
}

module.exports = {
    generateToken,
    verifyToken
};