const User = require("../../models/userSchema");

const editProfile = async (req, res) => {
    try {
        const user = req.user;
        const { username, lastname, mobile, birthdate } = req.body;
        const updatedUser = await User.findByIdAndUpdate(
            { _id: user._id },
            { $set: { username, lastname, mobile, birthdate } },
            { new: true,runValidators:true }
        )
        return res.status(200).json({ data: updatedUser })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

module.exports = editProfile;