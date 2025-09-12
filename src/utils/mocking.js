import { faker } from "@faker-js/faker";
import bcrypt from "bcrypt";

export const generateUsers = (num) => {
    const users = [];
    const hashedPassword = bcrypt.hashSync("coder123", 10);

    for (let i = 0; i < num; i++) {
        users.push({
            first_name: faker.person.firstName(),
            last_name: faker.person.lastName(),
            email: faker.internet.email(),
            password: hashedPassword,
            role: faker.helpers.arrayElement(["user", "admin"]),
            pets: [],
            _id: faker.database.mongodbObjectId()
        });
    }
    return users;
};

export const generatePets = (num) => {
    const pets = [];
    for (let i = 0; i < num; i++) {
        pets.push({
            name: faker.animal.dog(), 
            specie: faker.helpers.arrayElement(["Dog", "Cat", "Bird", "Fish"]),
            birthDate: faker.date.past(5), 
            adopted: faker.datatype.boolean(),
            owner: null, 
            image: faker.image.urlLoremFlickr({ category: "animals" })
        });
    }
    return pets;
};

export const saveGeneratedPets = async (num) => {
    const pets = generatePets(num);
    const insertedPets = await PetModel.insertMany(pets);
    return insertedPets;
};