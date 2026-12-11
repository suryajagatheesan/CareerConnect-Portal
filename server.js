
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const path = require("path");
const { z } = require("zod");

const db = require("./database/db");

const app = express();
const PORT = 5000;

// Security
app.use(helmet({
    crossOriginResourcePolicy: false
}));

app.use(cors({
    origin: "http://127.0.0.1:5500"
}));

app.use(express.json({ limit: "10kb" }));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: {
        message: "Too many requests. Try again later."
    }
});

app.use("/api", limiter);

// Frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// Get all internships
app.get("/api/internships", (req, res) => {

    db.all(
        "SELECT * FROM internships ORDER BY id",
        [],
        (err, rows) => {

            if (err) {
                return res.status(500).json({
                    message: "Unable to fetch internships."
                });
            }

            res.json({
                data: rows
            });
        }
    );
});

// Application validation
const applicationSchema = z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(254),
    phone: z.string().trim().regex(/^\+?[0-9\s-]{7,15}$/),
    internshipId: z.coerce.number().int().positive(),
    resumeUrl: z.string().url()
});

// Submit application
app.post("/api/applications", (req, res) => {

    const result = applicationSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            message: "Invalid application details.",
            errors: result.error.issues.map(issue => issue.message)
        });
    }

    const { name, email, phone, internshipId, resumeUrl } = result.data;

    db.get(
        "SELECT id FROM internships WHERE id = ?",
        [internshipId],
        (err, internship) => {

            if (err) {
                return res.status(500).json({
                    message: "Database error."
                });
            }

            if (!internship) {
                return res.status(404).json({
                    message: "Internship not found."
                });
            }

            db.run(
                `INSERT INTO applications
                (name, email, phone, internshipId, resumeUrl)
                VALUES (?, ?, ?, ?, ?)`,
                [name, email, phone, internshipId, resumeUrl],
                function(err) {

                    if (err) {
                        return res.status(500).json({
                            message: "Application submission failed."
                        });
                    }

                    res.status(201).json({
                        message: "Application submitted successfully!",
                        applicationId: this.lastID
                    });
                }
            );
        }
    );
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
