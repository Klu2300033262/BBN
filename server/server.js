
const express = require("express");
require("dotenv").config({ path: __dirname + "/.env" });
console.log("JWT_SECRET:", process.env.JWT_SECRET);

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const bodyParser = require("body-parser");
const multer = require("multer");
const mysql = require("mysql2");
const path = require("path");
const cors = require("cors");
const nodemailer = require("nodemailer");
const fs = require("fs");

const app = express();
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "uploads")));
app.use(cors());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Lasya@02387229",
    database: "bbn",
});

db.connect((err) => {
    if (err) throw err;
    console.log("Connected to MySQL");
});

// Nodemailer
const transporter = nodemailer.createTransport({
    host: "smtp.office365.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});


// Multer for File Uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

/* -------------------- EVENTS -------------------- */
const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Access denied. Token missing." });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // store user info
        next();
    } catch (err) {
        return res.status(403).json({ message: "Invalid or expired token." });
    }
};


// Add Event
app.post("/api/events", verifyToken, upload.single("image"), (req, res) => {
    const { event_name, description, event_date, event_time, venue } = req.body;
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;
    const sql = "INSERT INTO events (event_name, description, event_date, event_time, venue, image_url) VALUES (?, ?, ?, ?, ?, ?)";
    db.query(sql, [event_name, description, event_date, event_time, venue, image_url], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Event added", eventId: result.insertId });
    });
});

// Get All Events
app.get("/api/events", (req, res) => {
    const sql = "SELECT * FROM events";
    db.query(sql, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        const updated = result.map(event => {
            if (event.image_url) {
                const img = event.image_url.replace("/uploads", "");
                event.image_url = `http://localhost:5000/${img}`;
            }
            return event;
        });
        res.status(200).json({ events: updated });
    });
});

// Update Event
app.put("/api/events/:id", verifyToken, (req, res) => {
    const id = req.params.id;
    const { event_name, description, event_date, event_time, venue, image_url } = req.body;
    const sql = "UPDATE events SET event_name=?, description=?, event_date=?, event_time=?, venue=?, image_url=? WHERE id=?";
    db.query(sql, [event_name, description, event_date, event_time, venue, image_url, id], (err) => {
        if (err) return res.status(500).json({ error: "Failed to update event." });
        res.status(200).json({ message: "Event updated" });
    });
});

// Delete Event
app.delete("/api/events/:id", verifyToken, (req, res) => {
    const id = req.params.id;

    // Step 1: Get image path from DB
    db.query("SELECT image_url FROM events WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ error: "DB error" });

        const imagePath = result[0]?.image_url;

        // Step 2: Delete DB row
        db.query("DELETE FROM events WHERE id = ?", [id], (err) => {
            if (err) return res.status(500).json({ error: "Failed to delete event" });

            // Step 3: Delete file from uploads
            if (imagePath) {
                const filePath = path.join(__dirname, imagePath);
                fs.unlink(filePath, (err) => {
                    if (err) console.log("File delete error:", err);
                });
            }

            res.status(200).json({ message: "Event & image deleted successfully" });
        });
    });
});


/* -------------------- TEAM -------------------- */

// Add Team Member
app.post("/api/addteam", verifyToken, upload.single("photo"), (req, res) => {

    const { batch, fullName, designation, about, linkedin, github, outlook } = req.body;
    const photo = req.file ? `/uploads/${req.file.filename}` : null;
    const sql = "INSERT INTO team (photo, batch, full_name, designation, about, linkedin_link, github_link, outlook_email) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    db.query(sql, [photo, batch, fullName, designation, about, linkedin, github, outlook], (err, result) => {
        if (err) return res.status(500).json({ error: "Server error" });
        res.status(201).json({ message: "Team member added", teamId: result.insertId });
    });
});

// Update Team Member
app.put("/api/team/:id", verifyToken, (req, res) => {
    const teamMemberId = req.params.id;
    const { full_name, designation, about, linkedin_link, github_link, outlook_email } = req.body;

    const sql = `
        UPDATE team 
        SET full_name = ?, designation = ?, about = ?, linkedin_link = ?, github_link = ?, outlook_email = ?
        WHERE id = ?
    `;
    db.query(sql, [full_name, designation, about, linkedin_link, github_link, outlook_email, teamMemberId], (err, result) => {
        if (err) return res.status(500).json({ error: "Failed to update team member." });
        res.status(200).json({ message: "Team member updated successfully." });
    });
});
//get team
app.get("/api/team", (req, res) => {
    db.query("SELECT * FROM team", (err, result) => {
        if (err) return res.status(500).json({ error: err.message });

        const updated = result.map(member => {
            if (member.photo) {
                const path = member.photo.replace("/uploads", "");
                member.photo = `http://localhost:5000/${path}`;
            }
            return member;
        });

        // ✅ Sorting Logic by Designation
        const order = [
            "President",
            "Vice President",
            "Technical Lead",
            "Non Technical Lead",
            "Member"
        ];
        updated.sort((a, b) => {
            const posA = order.findIndex(role => a.designation.toLowerCase().includes(role.toLowerCase()));
            const posB = order.findIndex(role => b.designation.toLowerCase().includes(role.toLowerCase()));
            return (posA === -1 ? order.length : posA) - (posB === -1 ? order.length : posB);
        });

        res.status(200).json({ team: updated });
    });
});


// Delete Team Member
app.delete("/api/team/:id", verifyToken, (req, res) => {
    const id = req.params.id;

    db.query("SELECT photo FROM team WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ error: "DB error" });

        const photoPath = result[0]?.photo;

        db.query("DELETE FROM team WHERE id = ?", [id], (err) => {
            if (err) return res.status(500).json({ error: "Failed to delete team member" });

            if (photoPath) {
                const filePath = path.join(__dirname, photoPath);
                fs.unlink(filePath, (err) => {
                    if (err) console.log("File delete error:", err);
                });
            }

            res.status(200).json({ message: "Team member & photo deleted" });
        });
    });
});

/* -------------------- PROJECTS -------------------- */

// Add Project
app.post("/api/addprojects", verifyToken, (req, res) => {
    const { title, description, status, team, deadline } = req.body;
    const sql = "INSERT INTO projects (title, description, status, deadline) VALUES (?, ?, ?, ?)";
    db.query(sql, [title, description, status, deadline], (err, result) => {
        if (err) return res.status(500).json({ error: "Failed to add project." });

        const projectId = result.insertId;
        const teamMembers = team.map(member => [projectId, member.name, member.regNo]);

        const teamSql = "INSERT INTO team_members (project_id, name, reg_no) VALUES ?";
        db.query(teamSql, [teamMembers], (err) => {
            if (err) return res.status(500).json({ error: "Failed to add team members." });
            res.status(201).json({ message: "Project added", projectId });
        });
    });
});

// Get All Projects
app.get("/api/projects", (req, res) => {
    db.query("SELECT * FROM projects", async (err, result) => {
        if (err) return res.status(500).json({ error: err.message });

        const projectsWithTeam = result.map(async (project) => {
            const [teamMembers] = await db.promise().query("SELECT * FROM team_members WHERE project_id = ?", [project.id]);
            project.teamMembers = teamMembers;
            return project;
        });

        Promise.all(projectsWithTeam)
            .then(projects => res.status(200).json({ projects }))
            .catch(() => res.status(500).json({ error: "Failed to fetch projects." }));
    });
});

// Update Project
app.put("/api/projects/:id", verifyToken, (req, res) => {
    const projectId = req.params.id;
    const { title, description, status, deadline, team } = req.body;

    if (!title || !description || !status || !deadline) {
        return res.status(400).json({ error: "Missing project fields" });
    }

    const updateProjectSql = `
        UPDATE projects SET title = ?, description = ?, status = ?, deadline = ? WHERE id = ?
    `;

    db.query(updateProjectSql, [title, description, status, deadline, projectId], (err) => {
        if (err) {
            console.error("Error updating project:", err);
            return res.status(500).json({ error: "Failed to update project." });
        }

        // Delete existing team members
        db.query("DELETE FROM team_members WHERE project_id = ?", [projectId], (err) => {
            if (err) {
                console.error("Error deleting team members:", err);
                return res.status(500).json({ error: "Failed to update team members." });
            }

            // ✅ Map new team members to DB format
            const teamValues = team
                .filter(member => member.name && member.regNo)
                .map(member => [projectId, member.name, member.regNo]);

            if (teamValues.length === 0) {
                // If no valid members, just return success for project update
                return res.status(200).json({ message: "Project updated. No team members added." });
            }

            // Insert new team members
            const insertTeamSql = `
                INSERT INTO team_members (project_id, name, reg_no) VALUES ?
            `;

            db.query(insertTeamSql, [teamValues], (err) => {
                if (err) {
                    console.error("Error inserting team members:", err);
                    return res.status(500).json({ error: "Failed to insert team members." });
                }

                res.status(200).json({ message: "Project and team members updated successfully." });
            });
        });
    });
});


// Delete Project
app.delete("/api/projects/:id", verifyToken, (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM team_members WHERE project_id = ?", [id], (err) => {
        if (err) return res.status(500).json({ error: "Failed to delete team members." });

        db.query("DELETE FROM projects WHERE id = ?", [id], (err) => {
            if (err) return res.status(500).json({ error: "Failed to delete project." });
            res.status(200).json({ message: "Project deleted" });
        });
    });
});

/* -------------------- OTHER -------------------- */

// Login
app.post("/api/login", (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM users WHERE username = ?";
    db.query(sql, [username], (err, result) => {
        if (err) return res.status(500).json({ error: "Server error" });

        if (result.length === 0) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        const user = result[0];

        // ⚠️ If passwords are plain text currently
        if (user.password !== password) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        // 🔑 CREATE JWT TOKEN
        const token = jwt.sign(
            { id: user.id, role: "admin" },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        res.status(200).json({
            message: "Login successful",
            token
        });
    });
});


// Subscribe + Send Welcome Email
app.post("/api/subscribe", (req, res) => {
    const { fullName, email } = req.body;
    const checkQuery = "SELECT email FROM subscribers WHERE email = ?";
    const insertQuery = "INSERT INTO subscribers (full_name, email) VALUES (?, ?)";

    db.query(checkQuery, [email], (err, result) => {
        if (err) return res.status(500).json({ error: "Server error" });

        if (result.length > 0) {
            return res.json({ message: "Already subscribed." });
        }

        db.query(insertQuery, [fullName, email], (err) => {
            if (err) return res.status(500).json({ error: "Subscription failed." });

            // Send Welcome Email
            const mailOptions = {
                from: process.env.SMTP_USER, // Use your email from .env
                to: email,
                subject: "Welcome to Broadband Networks Tech Club!",
                html: `
                    <h3>Hello ${fullName},</h3>
                    <p>Thank you for subscribing to our newsletter!</p>
                    <p>You’ll now receive updates on events, projects, and all things tech!</p>
                    <p>– Team BNC</p>
                `
            };

            transporter.sendMail(mailOptions, (err, info) => {
                if (err) {
                    console.error("Welcome Email Error:", err);
                    return res.json({ message: "Subscribed, but welcome email failed." });
                }

                console.log("Welcome Email sent:", info.response);
                res.json({ message: "Subscribed successfully! Welcome email sent." });
            });
        });
    });
});

// Send Emails to All Subscribers (Bulk Email)
app.post("/api/send-email", verifyToken, (req, res) => {
    const { subject, body } = req.body;
    if (!subject || !body) return res.status(400).json({ message: "Subject and body required" });

    db.query("SELECT email FROM subscribers", (err, results) => {
        if (err) return res.status(500).json({ message: "Database error" });

        const emails = results.map(row => row.email);
        if (emails.length === 0) return res.status(400).json({ message: "No subscribers found" });

        // Use BCC for multiple recipients to avoid exposing emails
        const mailOptions = {
            from: process.env.SMTP_USER,
            bcc: emails, 
            subject,
            text: body
        };

        transporter.sendMail(mailOptions, (err, info) => {
            if (err) {
                console.error("Bulk Email Error:", err);
                return res.status(500).json({ message: "Failed to send emails." });
            }

            console.log("Bulk Emails sent:", info.response);
            res.json({ message: "Emails sent successfully." });
        });
    });
});


const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
