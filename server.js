const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',           // Ganti jika ada username lain
    password: '',           // Ganti jika ada password
    database: 'eportfolio_db' // Nama database anda
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error('Database connection failed:', err);
        return;
    }
    console.log('✅ Connected to MySQL database');
    
    // Create table if not exists
    const createTableQuery = `
        CREATE TABLE IF NOT EXISTS cv_data (
            id INT PRIMARY KEY AUTO_INCREMENT,
            personal_info TEXT,
            professional_objective TEXT,
            education TEXT,
            work_experience TEXT,
            awards TEXT,
            skills TEXT,
            references_json TEXT,
            last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
    `;
    
    db.query(createTableQuery, (err) => {
        if (err) {
            console.error('Error creating table:', err);
        } else {
            console.log('✅ CV data table ready');
            
            // Insert sample data if table is empty
            checkAndInsertSampleData();
        }
    });
});

// Check and insert sample data
function checkAndInsertSampleData() {
    const checkQuery = 'SELECT COUNT(*) as count FROM cv_data';
    db.query(checkQuery, (err, results) => {
        if (err) {
            console.error('Error checking data:', err);
            return;
        }
        
        if (results[0].count === 0) {
            console.log('📝 Inserting sample CV data...');
            
            const sampleData = {
                personalInfo: JSON.stringify({
                    name: 'NURUL INSYIRAH BINTI IZWAN ARAFFAD',
                    email: 'nurulinsyirahuniversiti@gmail.com',
                    phone: '017-2442436',
                    address: 'No 12 Jalan Ecohill 3/3D, Setia Ecohill, 43500 Semenyih, Selangor',
                    linkedin: 'linkedin.com/in/nurulinsyirah',
                    github: 'github.com/insyirah',
                    portfolio: 'https://nurulinsyirah.github.io/portfolio/'
                }),
                professionalObjective: 'Motivated Diploma in Computer Science student seeking an internship to gain hands-on experience in a real-world work environment. Eager to learn new skills, enhance communication abilities, and contribute positively to an organization.',
                education: JSON.stringify([
                    {
                        institution: 'SULTAN IDRIS EDUCATION UNIVERSITY (UPSI)',
                        degree: 'Diploma in Computer Science',
                        year: '2024 – Present',
                        courses: 'Web Development, Database Design, Data Structures & Algorithms, Computer Networks, Operating Systems, Object-Oriented Programming'
                    },
                    {
                        institution: 'SMK ENGKU HUSAIN, SEMENYIH',
                        degree: 'Sijil Pelajaran Malaysia (SPM) – Excellent Results',
                        year: '2021'
                    }
                ]),
                workExperience: JSON.stringify([
                    {
                        title: 'Head of Alumni, Academic & Public Relations',
                        organization: 'Computer Science Society, UPSI',
                        period: '2025/2026',
                        description: 'Leading committee for alumni relations, academic programs, and public relations activities.'
                    },
                    {
                        title: 'Executive Committee Member',
                        organization: 'Computer Science Society, UPSI',
                        period: '2024/2025',
                        description: 'Active member in organizing society events and activities.'
                    },
                    {
                        title: 'International Representative',
                        organization: 'GLOSA: Global Storytelling Arena',
                        period: '2024',
                        description: 'Represented university at international storytelling competition.'
                    }
                ]),
                awards: JSON.stringify([
                    {
                        title: "Dean's List",
                        year: '2024',
                        description: 'Academic excellence award'
                    },
                    {
                        title: 'AI Bootcamp: Building Smarter Solutions',
                        year: '2024',
                        description: 'Completed intensive AI training program'
                    },
                    {
                        title: 'Excellent SPM Results',
                        year: '2021',
                        description: 'Outstanding performance in national examination'
                    }
                ]),
                skills: JSON.stringify([
                    {
                        category: 'Programming Languages',
                        items: ['Python', 'PHP', 'HTML', 'CSS']
                    },
                    {
                        category: 'Databases',
                        items: ['MySQL']
                    },
                    {
                        category: 'Tools & Software',
                        items: ['Visual Studio Code', 'Microsoft Word (Advanced)', 'Canva (Advanced)']
                    },
                    {
                        category: 'Languages',
                        items: ['Malay (Fluent)', 'English (Intermediate)']
                    }
                ]),
                references: JSON.stringify([
                    {
                        name: 'Dr. Nor Masharah Binti Husain',
                        position: 'Lecturer',
                        organization: 'Universiti Pendidikan Sultan Idris (UPSI)',
                        email: 'masharah@meta.upsi.edu.my',
                        phone: '+60 5-450 6000'
                    },
                    {
                        name: 'Available upon request',
                        position: '-',
                        organization: '-',
                        email: '-',
                        phone: '-'
                    }
                ])
            };
            
            const insertQuery = `
                INSERT INTO cv_data 
                (personal_info, professional_objective, education, work_experience, awards, skills, references_json) 
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `;
            
            db.query(insertQuery, [
                sampleData.personalInfo,
                sampleData.professionalObjective,
                sampleData.education,
                sampleData.workExperience,
                sampleData.awards,
                sampleData.skills,
                sampleData.references
            ], (err) => {
                if (err) {
                    console.error('Error inserting sample data:', err);
                } else {
                    console.log('✅ Sample CV data inserted successfully');
                }
            });
        }
    });
}

// JWT Secret Key (simple for demo)
const JWT_SECRET = 'your-secret-key-123';

// Middleware to verify token
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }
    
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Invalid token' });
    }
};

// ========== API ROUTES ==========

// 1. Get CV data (PUBLIC)
app.get('/api/cv', (req, res) => {
    const query = 'SELECT * FROM cv_data WHERE id = 1';
    
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching CV:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        
        if (results.length === 0) {
            return res.status(404).json({ error: 'CV data not found' });
        }
        
        // Parse JSON strings
        const cvData = results[0];
        try {
            cvData.personalInfo = JSON.parse(cvData.personalInfo || '{}');
            cvData.education = JSON.parse(cvData.education || '[]');
            cvData.workExperience = JSON.parse(cvData.workExperience || '[]');
            cvData.awards = JSON.parse(cvData.awards || '[]');
            cvData.skills = JSON.parse(cvData.skills || '[]');
            cvData.references = JSON.parse(cvData.references || '[]');
        } catch (parseError) {
            console.error('Error parsing JSON:', parseError);
        }
        
        res.json(cvData);
    });
});

// 2. Update CV data (PROTECTED - requires login)
app.put('/api/cv', verifyToken, (req, res) => {
    const {
        personalInfo,
        professionalObjective,
        education,
        workExperience,
        awards,
        skills,
        references
    } = req.body;
    
    // Convert objects to JSON strings
    const personalInfoJson = typeof personalInfo === 'string' 
        ? personalInfo 
        : JSON.stringify(personalInfo || {});
    
    const educationJson = typeof education === 'string'
        ? education
        : JSON.stringify(education || []);
    
    const workExperienceJson = typeof workExperience === 'string'
        ? workExperience
        : JSON.stringify(workExperience || []);
    
    const awardsJson = typeof awards === 'string'
        ? awards
        : JSON.stringify(awards || []);
    
    const skillsJson = typeof skills === 'string'
        ? skills
        : JSON.stringify(skills || []);
    
    const referencesJson = typeof references === 'string'
        ? references
        : JSON.stringify(references || []);
    
    const query = `
        UPDATE cv_data SET 
            personal_info = ?,
            professional_objective = ?,
            education = ?,
            work_experience = ?,
            awards = ?,
            skills = ?,
            references_json = ?,
            last_updated = CURRENT_TIMESTAMP
        WHERE id = 1
    `;
    
    db.query(query, [
        personalInfoJson,
        professionalObjective || '',
        educationJson,
        workExperienceJson,
        awardsJson,
        skillsJson,
        referencesJson
    ], (err, results) => {
        if (err) {
            console.error('Error updating CV:', err);
            return res.status(500).json({ error: 'Failed to update CV' });
        }
        
        if (results.affectedRows === 0) {
            // If no row exists, insert new one
            const insertQuery = `
                INSERT INTO cv_data 
                (personal_info, professional_objective, education, work_experience, awards, skills, references_json) 
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `;
            
            db.query(insertQuery, [
                personalInfoJson,
                professionalObjective || '',
                educationJson,
                workExperienceJson,
                awardsJson,
                skillsJson,
                referencesJson
            ], (insertErr) => {
                if (insertErr) {
                    console.error('Error inserting CV:', insertErr);
                    return res.status(500).json({ error: 'Failed to insert CV' });
                }
                
                res.json({ message: 'CV created successfully', success: true });
            });
        } else {
            res.json({ message: 'CV updated successfully', success: true });
        }
    });
});

// 3. Login API (Simple - for demo)
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    // Simple authentication (for demo)
    if (username === 'admin' && password === '12345') {
        const token = jwt.sign({ username: 'admin' }, JWT_SECRET, { expiresIn: '24h' });
        return res.json({ 
            success: true, 
            message: 'Login successful', 
            token 
        });
    }
    
    res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
    });
});

// 4. Check database connection
app.get('/api/health', (req, res) => {
    db.query('SELECT 1', (err) => {
        if (err) {
            return res.status(500).json({ 
                status: 'error', 
                message: 'Database connection failed' 
            });
        }
        res.json({ 
            status: 'ok', 
            message: 'Server and database are running',
            timestamp: new Date().toISOString()
        });
    });
});

// 5. Get all data (for debugging)
app.get('/api/debug', (req, res) => {
    const query = 'SELECT * FROM cv_data';
    db.query(query, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 Database: ${db.config.database}`);
    console.log(`🔑 Login: admin / 12345`);
    console.log(`📄 API Endpoints:`);
    console.log(`   GET  /api/cv - Get CV data`);
    console.log(`   PUT  /api/cv - Update CV data (requires token)`);
    console.log(`   POST /api/login - Login`);
    console.log(`   GET  /api/health - Check server health`);
});