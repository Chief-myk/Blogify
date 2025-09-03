// User.js

const { createHmac, randomBytes } = require("crypto");
const mongoose = require("mongoose")
const { generateToken } = require("../services/authentication");

const UserSchema = new mongoose.Schema({
    fullName: {
        required: true,
        type: String,
    },
    email: {
        required: true,
        unique: true,
        type: String,
    },
    salt: {
        type: String,
    },
    password: {
        type: String,
        required: true,
    },
    profileImageUrl: {
        type: String,
        default: "/images/user.png"
    },
    role: {
        type: String,
        enum: ["USER", "ADMIN"],
        default: "USER"
    }
}, { timestamps: true })

UserSchema.pre("save", function (next) {
    const user = this;
    if (!user.isModified("password")) {
        return next();
    }
    const salt = randomBytes(16).toString("hex");
    const hashPassword = createHmac("sha512", salt)
        .update(user.password)
        .digest("hex");
    user.salt = salt;
    user.password = hashPassword;
    next();
});

UserSchema.static("MatchPassWordAndGenerateToken", async function (email, password) {
    const user = await this.findOne({ email }); // Use 'this' instead of 'Users'
    if (!user) {
        return false;
    }
    const hashPassword = createHmac("sha512", user.salt)
        .update(password)
        .digest("hex");
    if (hashPassword !== user.password) {
        return false;
    }

    const token = generateToken(user);
    return token;
});
const Users = mongoose.model("Blogs-User", UserSchema)
module.exports = Users