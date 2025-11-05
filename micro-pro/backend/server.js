const express = require('express');
const bodyParser = require('body-parser');
const bcrypt = require('bcrypt');
const mysql = require('mysql');
const cors = require('cors'); // Add CORS for cross-origin requests

const app = express();
const PORT = 3000;

// Database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'college_complaints'
});

db.connect(err => {
    if (err) {
        console.error('Error connecting to database:', err);
        throw err;
    }
    console.log('Connected to database');
});

// Middleware
app.use(cors()); // Enable CORS
app.use(bodyParser.json()); // Parse JSON requests

// Route to create a new student
app.post('/students', async (req, res) => {
    const { name, email, password } = req.body;

    console.log("Received student data:", req.body);

    try {
        const checkQuery = 'SELECT * FROM students WHERE email = ?';
        db.query(checkQuery, [email], (err, results) => {
            if (err) {
                console.error("Error checking email:", err);
                return res.status(500).json({ message: 'Database query failed' });
            }

            if (results.length > 0) {
                return res.status(400).json({ message: 'Email already exists' });
            }

            bcrypt.hash(password, 10, (err, hashedPassword) => {
                if (err) {
                    console.error("Error hashing password:", err);
                    return res.status(500).json({ message: 'Error hashing password' });
                }

                const query = 'INSERT INTO students (name, email, password) VALUES (?, ?, ?)';
                db.query(query, [name, email, hashedPassword], (err, results) => {
                    if (err) {
                        console.error("Error inserting student:", err);
                        return res.status(500).json({ message: 'Database insert failed' });
                    }

                    console.log('Student created successfully with ID:', results.insertId);
                    res.status(201).json({ message: 'Student created successfully', studentId: results.insertId });
                });
            });
        });
    } catch (err) {
        console.error("Server error:", err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Route for student login
app.post('/students/login', (req, res) => {
    const { email, password } = req.body;

    const query = 'SELECT * FROM students WHERE email = ?';
    db.query(query, [email], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Database query failed' });
        }
        
        if (results.length === 0) {
            return res.status(400).json({ message: 'Student not found' });
        }

        const student = results[0];
        bcrypt.compare(password, student.password, (err, match) => {
            if (err) {
                return res.status(500).json({ message: 'Error comparing passwords' });
            }

            if (!match) {
                return res.status(400).json({ message: 'Invalid password' });
            }

            res.status(200).json({ success: true, message: 'Login successful' });
        });
    });
});

// Route to add a new complaint
app.post('/complaints', (req, res) => {
    const { student_id, title, description } = req.body;

    if (!student_id || !title || !description) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    const query = 'INSERT INTO complaints (student_id, title, description) VALUES (?, ?, ?)';
    db.query(query, [student_id, title, description], (err, results) => {
        if (err) {
            console.error('Error inserting complaint:', err);
            return res.status(500).json({ message: 'Failed to submit complaint. Please try again.' });
        }

        res.status(200).json({ message: 'Complaint submitted successfully' });
    });
});

// Endpoint to fetch complaints with specific status
app.get('/complaints', (req, res) => {
    const { status } = req.query; // Retrieve status from query params

    let query = 'SELECT * FROM complaints';
    let queryParams = [];

    if (status) {
        query += ' WHERE status = ?';
        queryParams.push(status);
    }

    db.query(query, queryParams, (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Database query failed' });
        }

        res.status(200).json(results); // Return the fetched complaints
    });
});

// Route to update a complaint status
app.put('/complaints/:id', (req, res) => {
    const complaintId = req.params.id;
    const { status } = req.body;

    if (!status) {
        return res.status(400).json({ message: 'Status is required' });
    }

    if (status !== 'Pending' && status !== 'Verified') {
        return res.status(400).json({ message: 'Invalid status, must be "Pending" or "Verified"' });
    }

    const query = 'UPDATE complaints SET status = ? WHERE id = ?';
    db.query(query, [status, complaintId], (err, result) => {
        if (err) {
            console.error('Error updating complaint:', err);
            return res.status(500).json({ message: 'Failed to update complaint' });
        }

        if (result.affectedRows > 0) {
            return res.status(200).json({ message: 'Complaint updated successfully', success: true });
        } else {
            return res.status(404).json({ message: 'Complaint not found' });
        }
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

// Endpoint for fetching complaints for a specific student
app.get('/students/:studentId/complaints', (req, res) => {
    const studentId = req.params.studentId;

    const query = 'SELECT * FROM complaints WHERE student_id = ?';
    db.query(query, [studentId], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Database query failed' });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: 'No complaints found for this student' });
        }

        res.status(200).json({ complaints: results });
    });
});

// Route to update a complaint (using PUT method)
app.put('/complaints/:id', (req, res) => {
    const complaintId = req.params.id;
    const { title, description, status } = req.body;

    // Validate request body
    if (!title || !description || !status) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if the status is valid
    if (status !== 'Pending' && status !== 'Verified') {
        return res.status(400).json({ message: 'Invalid status' });
    }

    // Update the complaint in the database
    const query = 'UPDATE complaints SET title = ?, description = ?, status = ? WHERE id = ?';
    db.query(query, [title, description, status, complaintId], (err, result) => {
        if (err) {
            console.error('Error updating complaint:', err);
            return res.status(500).json({ message: 'Failed to update complaint' });
        }

        if (result.affectedRows > 0) {
            return res.status(200).json({ message: 'Complaint updated successfully' });
        } else {
            return res.status(404).json({ message: 'Complaint not found' });
        }
    });
});

// Route to delete a complaint (using DELETE method)
app.delete('/complaints/:id', (req, res) => {
    const { id } = req.params;

    const query = 'DELETE FROM complaints WHERE id = ?';
    db.query(query, [id], (err, results) => {
        if (err) {
            console.error('Error deleting complaint:', err);
            return res.status(500).json({ message: 'Error deleting complaint' });
        }

        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Complaint not found' });
        }

        res.status(200).json({ message: 'Complaint deleted successfully' });
    });
});
