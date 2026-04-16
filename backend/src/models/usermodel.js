const moongose = require("mongoose");
const bcrypt = require("bcryptjs");
const userSchema = new moongose.Schema({
    email: {
        type: String,
    },
    password: {
        type: String,
    }
});

// Hash password before saving
userSchema.pre('save', async function () {
    // 1. Only hash if password is new or modified
    if (!this.isModified('password')) {
        return; 
    }

    try {
        // 2. Generate salt and hash
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    } catch (error) {
        throw error; 
    }
});

const User = moongose.model("User", userSchema);

module.exports = User;