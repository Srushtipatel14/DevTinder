const User = require("../../models/userSchema");
const constant = require("../../constants/constant");
const signup = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: constant.Invalid_credentials })
        }
        const isUserExists = await User.findOne({ email: email })

        if (isUserExists) {
            return res.status(400).json({ message: constant.User_Exist })
        }
        const newUser = new User({ email, password })

        await newUser.save();
        req.user = newUser;
        next();

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

module.exports = signup;