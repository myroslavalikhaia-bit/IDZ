const { MongoClient } = require("mongodb");

const MONGO_URL = "mongodb://127.0.1.15:27017";
const DB_NAME = "car_rental_laba2";

function toUnix(date) {
    return Math.floor(new Date(date).getTime() / 1000);
}

async function seedDatabase() {
    const client = new MongoClient(MONGO_URL);

    try {
        await client.connect();

        const db = client.db(DB_NAME);

        const carsCollection = db.collection("cars");
        const rentalsCollection = db.collection("rentals");

        await carsCollection.deleteMany({});
        await rentalsCollection.deleteMany({});

        await carsCollection.insertMany([
            {
                brand: "Toyota Camry",
                year: 2018,
                mileage: 85000,
                condition: "хороший"
            },
            {
                brand: "BMW X5",
                year: 2020,
                mileage: 62000,
                condition: "відмінний"
            },
            {
                brand: "Renault Logan",
                year: 2016,
                mileage: 145000,
                condition: "задовільний"
            },
            {
                brand: "Hyundai Tucson",
                year: 2019,
                mileage: 97000,
                condition: "хороший"
            },
            {
                brand: "Volkswagen Golf",
                year: 2017,
                mileage: 120000,
                condition: "хороший"
            },
            {
                brand: "Ford Focus",
                year: 2015,
                mileage: 180000,
                condition: "задовільний"
            }
        ]);

        await rentalsCollection.insertMany([
            {
                brand: "Toyota Camry",
                start_date: toUnix("2025-01-10"),
                end_date: toUnix("2025-01-15"),
                price: 7500
            },
            {
                brand: "BMW X5",
                start_date: toUnix("2025-02-01"),
                end_date: toUnix("2025-02-07"),
                price: 18000
            },
            {
                brand: "Renault Logan",
                start_date: toUnix("2025-02-20"),
                end_date: toUnix("2025-02-25"),
                price: 5000
            },
            {
                brand: "Hyundai Tucson",
                start_date: toUnix("2025-03-05"),
                end_date: toUnix("2025-03-12"),
                price: 14000
            },
            {
                brand: "Volkswagen Golf",
                start_date: toUnix("2025-04-01"),
                end_date: toUnix("2025-04-04"),
                price: 4200
            }
        ]);

        console.log("Базу даних успішно заповнено");
    } catch (error) {
        console.error("Помилка заповнення БД:", error);
    } finally {
        await client.close();
    }
}

seedDatabase();