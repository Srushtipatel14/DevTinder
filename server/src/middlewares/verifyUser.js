const jwt = require("jsonwebtoken");
const User = require("../models/userSchema");
const constant = require("../constants/constant");

const verifyUser = async (req, res, next) => {
    const SECRET_KEY = process.env.SECRET_KEY;
    const { token } = req.cookies;
    try {
        if (!token) {
            return res.status(400).json({ message: constant.Token_Not_present });
        }
        const userdata = jwt.verify(token, SECRET_KEY);
        if (userdata) {
            const findUser = await User.findById({ _id: userdata.id });
            if (!findUser) {
                return res.status(404).json({ message: constant.User_not_Found });
            }
            req.user = findUser;
            next();
        }
        else {
            return res.status(400).json({ message: constant.Invalid_Token });
        }
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

module.exports = verifyUser;