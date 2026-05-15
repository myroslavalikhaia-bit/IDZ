const express = require("express");
const path = require("path");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 3005;

const MONGO_URL = "mongodb://127.0.1.15:27017";
const DB_NAME = "car_rental_laba2";

app.use(express.static(path.join(__dirname, "public")));

async function startServer() {
    const client = new MongoClient(MONGO_URL);

    await client.connect();
    console.log("Підключення до MongoDB успішне");

    const db = client.db(DB_NAME);

    const carsCollection = db.collection("cars");
    const rentalsCollection = db.collection("rentals");

    app.get("/api/income", async (req, res) => {
        try {
            const incomeDate = req.query.date;

            if (!incomeDate) {
                return res.status(400).json({
                    error: "Дата не була обрана"
                });
            }

            const selectedTimestamp = Math.floor(
                new Date(incomeDate + "T23:59:59").getTime() / 1000
            );

            const result = await rentalsCollection.aggregate([
                {
                    $match: {
                        end_date: {
                            $lte: selectedTimestamp
                        }
                    }
                },
                {
                    $group: {
                        _id: null,
                        totalIncome: {
                            $sum: "$price"
                        }
                    }
                }
            ]).toArray();

            const totalIncome = result.length > 0 ? result[0].totalIncome : 0;

            res.json({
                date: incomeDate,
                totalIncome: totalIncome
            });
        } catch (error) {
            res.status(500).json({
                error: "Помилка отримання доходу"
            });
        }
    });

    app.get("/api/cars/mileage", async (req, res) => {
        try {
            const mileage = Number(req.query.mileage);

            if (!mileage) {
                return res.status(400).json({
                    error: "Пробіг не був введений"
                });
            }

            const cars = await carsCollection.find({
                mileage: {
                    $lt: mileage
                }
            }).project({
                _id: 0
            }).toArray();

            res.json({
                mileage: mileage,
                cars: cars
            });
        } catch (error) {
            res.status(500).json({
                error: "Помилка отримання автомобілів"
            });
        }
    });

    app.get("/api/brands", async (req, res) => {
        try {
            const brands = await carsCollection.distinct("brand");

            res.json({
                brands: brands
            });
        } catch (error) {
            res.status(500).json({
                error: "Помилка отримання марок автомобілів"
            });
        }
    });

    app.listen(PORT, () => {
        console.log(`Сервер запущено: http://localhost:${PORT}`);
    });
}

startServer().catch(error => {
    console.error("Помилка запуску сервера:", error);
});