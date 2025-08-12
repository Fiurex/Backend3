import { Router } from "express";
import { generateUsers, saveGeneratedPets } from "../utils/mocking.js";
import UserModel from "../dao/models/User.js";

const router = Router();

router.get("/mockingusers", (req, res) => {
    const users = generateUsers(50);
    res.json(users);
});

router.post("/generateData", async (req, res) => {
    try {
        const { users = 0, pets = 0 } = req.body;

        let insertedUsersCount = 0;
        if (users > 0) {
            const mockUsers = generateUsers(users);
            await UserModel.insertMany(mockUsers);
            insertedUsersCount = mockUsers.length;
        }

        let insertedPetsCount = 0;
        if (pets > 0) {
            const mockPets = await saveGeneratedPets(pets);
            insertedPetsCount = mockPets.length;
        }

        res.json({
            status: "success",
            insertedUsers: insertedUsersCount,
            insertedPets: insertedPetsCount
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", error: error.message });
    }
});


router.get("/mockingpets", (req, res) => {
    const { generatePets } = require("../utils/mocking.js");
    const pets = generatePets(10); 
    res.json(pets);
});

export default router;