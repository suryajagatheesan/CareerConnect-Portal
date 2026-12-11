
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "internship.db");

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("Database connection failed:", err.message);
    } else {
        console.log("SQLite database connected!");
    }
});

db.serialize(() => {

    db.run(`
        CREATE TABLE IF NOT EXISTS internships (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            company TEXT NOT NULL,
            location TEXT NOT NULL,
            stipend TEXT NOT NULL
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS applications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            internshipId INTEGER NOT NULL,
            resumeUrl TEXT NOT NULL,
            FOREIGN KEY (internshipId) REFERENCES internships(id)
        )
    `);

    db.get(
        "SELECT COUNT(*) AS count FROM internships",
        (err, row) => {
            if (err) {
                console.error(err.message);
                return;
            }

            if (row.count === 0) {
                const stmt = db.prepare(`
                    INSERT INTO internships
                    (title, company, location, stipend)
                    VALUES (?, ?, ?, ?)
                `);

                stmt.run("Web Developer", "Google", "Bangalore", "15000");
                stmt.run("Java Developer", "Infosys", "Chennai", "12000");
                stmt.run("Python Developer", "TCS", "Hyderabad", "10000");
                stmt.run("UI/UX Designer", "Wipro", "Bangalore", "12000");
                stmt.run("Software Tester", "Accenture", "Chennai", "10000");

                stmt.finalize();
                console.log("Sample internships added!");
            }
        }
    );
});

module.exports = db;
