const express = require("express");
const path = require("path");
const db = require("./db");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

// список издательств для select
app.get("/api/publishers", async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT DISTINCT PUBLISHER
            FROM literature
            WHERE LITERATE = 'Book'
            ORDER BY PUBLISHER
        `);

        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: "Помилка отримання видавництв" });
    }
});

// список авторов для select
app.get("/api/authors", async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT DISTINCT a.NAME
            FROM author a
            JOIN book_authrs ba ON a.id = ba.FID_AUTH
            JOIN literature l ON l.id = ba.FID_BOOK
            WHERE l.LITERATE = 'Book'
            ORDER BY a.NAME
        `);

        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: "Помилка отримання авторів" });
    }
});

// книги указанного издательства
app.get("/api/publisher", async (req, res) => {
    const publisher = req.query.publisher;

    try {
        const [rows] = await db.execute(`
            SELECT NAME, ISBN, YEAR, QUANTITY
            FROM literature
            WHERE PUBLISHER = ?
            AND LITERATE = 'Book'
        `, [publisher]);

        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: "Помилка запиту за видавництвом" });
    }
});

// книги, журналы, газеты за период
app.post("/api/period", async (req, res) => {
    const yearFrom = Number(req.body.year_from);
    const yearTo = Number(req.body.year_to);

    try {
        const [rows] = await db.execute(`
            SELECT NAME, LITERATE, PUBLISHER, YEAR, QUANTITY
            FROM literature
            WHERE YEAR BETWEEN ? AND ?
            AND LITERATE IN ('Book', 'Journal', 'Newspaper')
        `, [yearFrom, yearTo]);

        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: "Помилка запиту за періодом" });
    }
});

// книги указанного автора
app.get("/api/author", async (req, res) => {
    const author = req.query.author;

    try {
        const [rows] = await db.execute(`
            SELECT l.NAME, l.YEAR, l.PUBLISHER
            FROM literature l
            JOIN book_authrs ba ON l.id = ba.FID_BOOK
            JOIN author a ON ba.FID_AUTH = a.id
            WHERE a.NAME = ?
            AND l.LITERATE = 'Book'
        `, [author]);

        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: "Помилка запиту за автором" });
    }
});

app.listen(PORT, () => {
    console.log(`Сервер запущено: http://localhost:${PORT}`);
});