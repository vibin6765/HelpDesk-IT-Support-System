
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error("Admin environment variables are missing.");
        }

        if (ADMIN_PASSWORD.length < 6) {
            throw new Error("Admin password must contain at least 6 characters.");
        }

        const email = ADMIN_EMAIL.trim().toLowerCase();

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            existingUser.role = "admin";
            await existingUser.save();

            console.log("Existing account promoted to admin.");
        } else {
            const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

            await User.create({
                name: ADMIN_NAME,
                email,
                password: hashedPassword,
                role: "admin"
            });

            console.log("Admin account created successfully.");
        }

    } catch (error) {
        console.error("Admin setup failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
