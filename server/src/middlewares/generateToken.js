const jwt = require("jsonwebtoken");

const generateToken = async (req, res) => {
    try {
        const user = req.user;
        const SECRET_KEY = process.env.SECRET_KEY;
        const payload = {
            id:user._id,
            email: user.email,
            membershipType: user.membershipType
        }
        const token = jwt.sign(payload, SECRET_KEY)
        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: 'Strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        })
        return res.status(200).json({ message: "user signin successfully" })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

module.exports = generateToken;