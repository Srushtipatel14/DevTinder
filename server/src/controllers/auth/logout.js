const logout = async (req, res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({ message: "user logout successfuly" })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

module.exports = logout;