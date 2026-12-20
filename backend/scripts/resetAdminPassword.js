
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const ask = (question) =>
    new Promise((resolve) => rl.question(question, resolve));

const resetAdminPassword = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const email = (await ask("Enter admin email: "))
            .trim()
            .toLowerCase();

        const password = await ask("Enter new admin password: ");

        if (password.length < 6) {
            throw new Error("Password must contain at least 6 characters.");
        }

        const admin = await User.findOne({
            email,
            role: "admin"
        });

        if (!admin) {
            throw new Error("Admin account not found.");
        }

        admin.password = await bcrypt.hash(password, 12);
        await admin.save();

        console.log("Admin password reset successfully!");

    } catch (error) {
        console.error("Password reset failed:", error.message);
    } finally {
        rl.close();
        await mongoose.disconnect();
    }
};

resetAdminPassword();
