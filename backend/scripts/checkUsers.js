
require("dotenv").config();

const mongoose = require("mongoose");
const User = require("../models/User");

const checkUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const users = await User.find({})
            .select("name email role");

        console.log("\nUsers found in MongoDB:");

console.table(
    users.map(user => ({
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
    }))
);

        console.log(`Total users: ${users.length}`);

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

checkUsers();
