const mongoose = require("mongoose");
const validator = require('validator');
const bcrypt = require("bcrypt")

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'Email is required'],
        trim: true,
        validate: [validator.isEmail, "Invalid email"],
        lowercase: true,
        unique: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minLength: 6,
        trim: true
    },
    username: {
        type: String,
        trim: true
    },
    lastname: {
        type: String,
        trim: true
    },
    mobile: {
        type: Number,
        validate: {
            validator: function (v) {
                return /^[0-9]{10}$/.test(v);
            }
        },
        message: "Mobile number must be 10 digits"
    },
    birthdate: {
        type: Date
    },
    membershipType: {
        type: String,
        enum: ["Gold", "Platinum", "Normal"],
        default: "Normal"
    },
}, {
    timestamps: true
});


userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
});

module.exports = mongoose.model("user", userSchema)