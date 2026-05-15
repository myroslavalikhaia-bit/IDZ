const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: "MySQL-8.0",
    user: "root",
    password: "",
    database: "lb_pdo_library",
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = pool;